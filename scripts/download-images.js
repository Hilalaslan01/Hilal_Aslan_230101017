import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(new URL('..', import.meta.url).pathname.slice(1))
const productFile = resolve(root, 'server-api/data/products.json')
const outputDirectory = resolve(root, 'public/images/products')
const sourceUrl = 'https://www.freshscarfs.com/products.json?limit=250&page='

mkdirSync(outputDirectory, { recursive: true })

const normalize = (value) =>
  value
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ş', 's')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const filenameFor = (name) =>
  normalize(name).replaceAll(' ', '-').replace(/^-|-$/g, '')

const fetchJson = async (url) => {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36',
      accept: 'application/json,text/html;q=0.9,*/*;q=0.8'
    }
  })
  if (!response.ok) throw new Error(`Fresh Scarfs erişilemedi: ${response.status}`)
  return await response.json()
}

const downloadImage = async (url, destination) => {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36',
      referer: 'https://www.freshscarfs.com/'
    }
  })
  if (!response.ok) throw new Error(`Görsel indirme hatası: ${response.status}`)
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.startsWith('image/')) throw new Error(`Görsel değil: ${contentType}`)
  writeFileSync(destination, Buffer.from(await response.arrayBuffer()))
}

const sourcePages = await Promise.all([1, 2, 3].map((page) => fetchJson(`${sourceUrl}${page}`)))
const accessoryPage = await fetchJson('https://www.freshscarfs.com/collections/pamuklu-ic-tulbent/products.json?limit=250')
const sourceProducts = [...sourcePages.flatMap((page) => page.products ?? []), ...(accessoryPage.products ?? [])]
const sourceByName = new Map(sourceProducts.map((product) => [normalize(product.title), product]))
const products = JSON.parse(readFileSync(productFile, 'utf8'))
const missing = []
const assignedSourceIds = new Set()
const usedImageUrls = new Set()
const mapped = []

const familyFor = (product) => {
  const name = normalize(product.name)
  const color = normalize(product.color)
  return name.endsWith(` ${color}`) ? name.slice(0, -(color.length + 1)) : name
}

const sourceCandidates = (product) => {
  const family = familyFor(product)
  const aliases = {
    'desenli rami sal': 'desen rami sal',
    'pamuk ekoseli sal': 'ekoseli',
    'nori ipeksi jakarli sal': 'nori',
    bandana: 'bandana',
    bone: 'bone'
  }
  const alias = aliases[family]
  return sourceProducts.filter((candidate) => {
    const title = normalize(candidate.title)
    if (alias) {
      const colorMatches = alias === 'bandana' || alias === 'bone'
        ? title.includes(normalize(product.color))
        : true
      return title.includes(alias) && colorMatches
    }
    return title.startsWith(family)
  })
}

const getSourceImage = (source) => source.images?.[0]?.src?.replace(/^\/\//, 'https://')

const assign = async (product, source) => {
  if (!source) return false
  const imageUrl = getSourceImage(source)
  if (!imageUrl || assignedSourceIds.has(source.id) || usedImageUrls.has(imageUrl)) return false

  const filename = `${filenameFor(source.title)}.jpg`
  const destination = resolve(outputDirectory, filename)
  try {
    await downloadImage(`${imageUrl}?width=1200&format=pjpg`, destination)
    let oldFamily = familyFor(product)
    const sourceNormalized = normalize(source.title)
    if (sourceNormalized.includes(' bandana')) oldFamily = 'bandana'
    if (sourceNormalized.includes(' bone')) oldFamily = 'bone'
    const sourceTokens = source.title.split(/\s+/)
    const familyTokens = oldFamily.split(' ')
    let remainder = sourceTokens.slice(familyTokens.length)
    if (oldFamily === 'bandana' || oldFamily === 'bone') {
      const keywordIndex = sourceTokens.findIndex((token) => normalize(token) === oldFamily)
      remainder = sourceTokens.slice(keywordIndex + 1)
    }
    if (normalize(remainder[0] ?? '') === 'sal' || normalize(remainder[0] ?? '') === 'esarp') remainder.shift()
    product.name = source.title
    product.slug = source.handle
    product.color = remainder.join(' ') || product.color
    product.images = [`/images/products/${filename}`]
    product.sourceUrl = `https://www.freshscarfs.com/products/${source.handle}`
    product.fabric = deriveFabric(source.title)
    assignedSourceIds.add(source.id)
    usedImageUrls.add(imageUrl)
    mapped.push(product)
    return true
  } catch (error) {
    missing.push(`${product.name} (${error.message})`)
    return false
  }
}

const deriveFabric = (title) => {
  const normalized = normalize(title)
  if (normalized.includes('bambu')) return 'Bambu'
  if (normalized.includes('janjan')) return 'Janjan'
  if (normalized.includes('jakar')) return 'Jakarlı'
  if (normalized.includes('vual')) return 'Vual'
  if (normalized.includes('burumcuk')) return 'Bürümcük'
  if (normalized.includes('modal')) return 'Modal'
  if (normalized.includes('rami')) return 'Rami'
  if (normalized.includes('viskon')) return 'Viskon'
  if (normalized.includes('pamuk')) return 'Pamuk'
  if (normalized.includes('ipek')) return 'İpek'
  return 'Karma'
}

for (const product of products) {
  const exact = sourceByName.get(normalize(product.name))
  if (exact && !assignedSourceIds.has(exact.id) && !usedImageUrls.has(getSourceImage(exact))) {
    await assign(product, exact)
  }
}

const groups = new Map()
for (const product of products) {
  if (mapped.includes(product)) continue
  const family = familyFor(product)
  if (!groups.has(family)) groups.set(family, [])
  groups.get(family).push(product)
}

for (const [family, group] of groups) {
  const candidates = sourceCandidates(group[0]).filter(
    (source) => !assignedSourceIds.has(source.id) && !usedImageUrls.has(getSourceImage(source))
  )
  for (let index = 0; index < Math.min(group.length, candidates.length); index += 1) {
    await assign(group[index], candidates[index])
  }
  if (candidates.length < group.length) {
    for (const product of group.slice(candidates.length)) missing.push(product.name)
  }
}

const finalProducts = products.filter((product) => mapped.includes(product))

writeFileSync(productFile, `${JSON.stringify(finalProducts, null, 2)}\n`)
writeFileSync(resolve(root, 'scripts/missing-images.txt'), `${missing.length ? missing.join('\n') : 'Tüm ürün görselleri indirildi.'}\n`)

const referenced = new Set(finalProducts.flatMap((product) => product.images ?? []).map((image) => image.split('/').pop()))
for (const filename of readdirSync(outputDirectory)) {
  if (!referenced.has(filename)) rmSync(resolve(outputDirectory, filename))
}

console.log(`Gerçek eşleşen ürün: ${finalProducts.length}/${products.length}`)
console.log(`Eksik/temizlenen: ${missing.length}`)
