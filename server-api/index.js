import cors from 'cors'
import express from 'express'
import { readFileSync, writeFileSync } from 'node:fs'

const app = express()
const port = Number(process.env.PORT ?? 3001)
const load = (name) => JSON.parse(readFileSync(new URL(`./data/${name}`, import.meta.url), 'utf8'))
const save = (name, value) => writeFileSync(new URL(`./data/${name}`, import.meta.url), `${JSON.stringify(value, null, 2)}\n`)

const products = load('products.json')
const categories = load('categories.json')
const brands = load('brands.json')
const campaigns = load('campaigns.json')
const banners = load('banners.json')
const announcements = load('announcements.json')
const stores = load('stores.json')
const orders = load('orders.json')
const reviews = load('reviews.json')
let lists = load('lists.json')

app.use(cors())
app.use(express.json())
const ok = (data, pagination) => ({ success: true, data, ...(pagination ? { pagination } : {}) })
const fail = (status, message) => Object.assign(new Error(message), { status })
const effectivePrice = (p) => p.discountPrice ?? p.price

const attributes = (p) => ({
  usage: p.usage ?? 'Günlük',
  wrinkle: p.wrinkle ?? (p.categorySlug.includes('bambu') ? 'Az Kırışır' : 'Kırışmaz'),
  slip: p.slip ?? (p.categorySlug.includes('bambu') ? 'Kaymaz' : 'Orta'),
  season: p.season ?? '4 Mevsim',
  stance: p.stance ?? (p.categorySlug.includes('esarp') ? 'Tok' : 'Akışkan'),
  pattern: p.pattern ?? (p.name.includes('Desen') ? 'Desenli' : 'Düz'),
  patternDensity: p.patternDensity ?? (p.name.includes('Desen') ? 'Yoğun' : 'Minimal'),
  texture: p.texture ?? (p.categorySlug.includes('bambu') ? 'Penye' : 'Yumuşak'),
  fabricContent: p.fabricContent ?? (p.categorySlug.includes('bambu') ? '%100 Bambu' : '%100 Viskon'),
  thickness: p.thickness ?? 'Orta',
  fabricType: p.fabricType ?? (p.categorySlug.includes('esarp') ? 'Eşarp' : 'Şal'),
  fabricStructure: p.fabricStructure ?? 'Dokulu',
  productType: p.productType ?? (p.categorySlug.includes('body') ? 'Body' : 'Şal')
})

const categorySlugs = (slug) => {
  if (slug === 'sal') return categories.filter((c) => c.parentSlug === 'sal').map((c) => c.slug)
  if (slug === 'esarp') return categories.filter((c) => c.parentSlug === 'esarp').map((c) => c.slug)
  if (slug === 'aksesuar') return categories.filter((c) => c.parentSlug === 'aksesuar').map((c) => c.slug)
  if (slug === 'giyim') return categories.filter((c) => c.parentSlug === 'giyim').map((c) => c.slug)
  return [slug]
}

const matchesCategory = (product, category) => {
  if (category === 'yeni') return product.isNew === true
  if (category === 'outlet') return product.discountPrice !== undefined || product.discountPercent !== undefined
  return categorySlugs(category).includes(product.categorySlug)
}

app.get('/api/products', (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  let result = products.filter((p) => {
    if (req.query.q && !`${p.name} ${p.description}`.toLowerCase().includes(String(req.query.q).toLowerCase())) return false
    if (req.query.category && !matchesCategory(p, String(req.query.category))) return false
    if (req.query.brand && p.brandId !== req.query.brand) return false
    if (req.query.color && p.color.toLowerCase() !== String(req.query.color).toLowerCase()) return false
    if (req.query.inStock === 'true' && p.stock <= 0) return false
    if (req.query.minPrice && effectivePrice(p) < Number(req.query.minPrice)) return false
    if (req.query.maxPrice && effectivePrice(p) > Number(req.query.maxPrice)) return false
    const attr = attributes(p)
    for (const key of ['usage', 'wrinkle', 'slip', 'season', 'stance', 'pattern', 'patternDensity', 'texture', 'fabricContent', 'thickness', 'fabricType', 'fabricStructure', 'productType']) {
      if (req.query[key] && attr[key] !== req.query[key]) return false
    }
    return true
  })
  if (req.query.sort === 'price_asc') result.sort((a, b) => effectivePrice(a) - effectivePrice(b))
  if (req.query.sort === 'price_desc') result.sort((a, b) => effectivePrice(b) - effectivePrice(a))
  if (req.query.sort === 'rating') result.sort((a, b) => b.rating - a.rating)
  const total = result.length
  const data = result.slice((page - 1) * limit, page * limit)
  res.json(ok(data, { page, limit, total, totalPages: Math.ceil(total / limit) }))
})

app.get('/api/facets', (req, res) => {
  const keys = ['usage', 'wrinkle', 'slip', 'season', 'stance', 'pattern', 'patternDensity', 'texture', 'fabricContent', 'thickness', 'fabricType', 'fabricStructure', 'productType']
  const result = {}
  for (const key of keys) {
    const counts = {}
    const filtered = products.filter((p) => {
      if (req.query.q && !`${p.name} ${p.description}`.toLowerCase().includes(String(req.query.q).toLowerCase())) return false
      if (req.query.category && !matchesCategory(p, String(req.query.category))) return false
      if (req.query.brand && p.brandId !== req.query.brand) return false
      if (req.query.color && p.color.toLowerCase() !== String(req.query.color).toLowerCase()) return false
      if (req.query.inStock === 'true' && p.stock <= 0) return false
      if (req.query.minPrice && effectivePrice(p) < Number(req.query.minPrice)) return false
      if (req.query.maxPrice && effectivePrice(p) > Number(req.query.maxPrice)) return false
      const attr = attributes(p)
      for (const filterKey of keys) {
        if (filterKey !== key && req.query[filterKey] && attr[filterKey] !== req.query[filterKey]) return false
      }
      return true
    })
    for (const p of filtered) {
      const value = attributes(p)[key]
      counts[value] = (counts[value] ?? 0) + 1
    }
    result[key] = Object.entries(counts).map(([value, count]) => ({ value, count }))
  }
  res.json(ok(result))
})

app.get('/api/products/featured', (_req, res) => res.json(ok(products.filter((p) => p.isFeatured))))
app.get('/api/products/search', (req, res) => {
  const q = String(req.query.q ?? '').toLowerCase()
  res.json(ok(products.filter((p) => `${p.name} ${p.description} ${p.color}`.toLowerCase().includes(q))))
})
app.get('/api/products/:slug', (req, res) => {
  const p = products.find((item) => item.slug === req.params.slug)
  if (!p) throw fail(404, 'Ürün bulunamadı')
  res.json(ok(p))
})
app.get('/api/categories', (_req, res) => res.json(ok(categories)))
app.get('/api/categories/:slug', (req, res) => {
  const item = categories.find((c) => c.slug === req.params.slug)
  if (!item) throw fail(404, 'Kategori bulunamadı')
  res.json(ok(item))
})
app.get('/api/brands', (_req, res) => res.json(ok(brands)))
app.get('/api/brands/:id', (req, res) => {
  const item = brands.find((b) => b.id === req.params.id)
  if (!item) throw fail(404, 'Marka bulunamadı')
  res.json(ok(item))
})
app.get('/api/campaigns', (_req, res) => res.json(ok(campaigns)))
app.get('/api/campaigns/:slug', (req, res) => {
  const item = campaigns.find((c) => c.slug === req.params.slug)
  if (!item) throw fail(404, 'Kampanya bulunamadı')
  res.json(ok(item))
})
app.get('/api/banners', (_req, res) => res.json(ok(banners)))
app.get('/api/announcements', (_req, res) => res.json(ok(announcements)))
app.get('/api/stores', (req, res) => res.json(ok(stores.filter((s) => !req.query.city || s.city === req.query.city))))
app.get('/api/orders', (req, res) => {
  let result = orders
  if (req.query.status) result = result.filter((o) => o.status === req.query.status)
  if (req.query.q) result = result.filter((o) => o.id === req.query.q)
  res.json(ok(result))
})
app.get('/api/orders/:id', (req, res) => {
  const item = orders.find((o) => o.id === req.params.id)
  if (!item) throw fail(404, 'Sipariş bulunamadı')
  res.json(ok(item))
})
app.get('/api/reviews', (req, res) => {
  const result = reviews.filter((r) => !req.query.productId || r.productId === req.query.productId)
  const page = Number(req.query.page) || 1
  const limit = Number(req.query.limit) || 5
  res.json(ok(result.slice((page - 1) * limit, page * limit), { page, limit, total: result.length, totalPages: Math.ceil(result.length / limit) }))
})
app.get('/api/suggestions', (req, res) => {
  const q = String(req.query.q ?? '').toLowerCase()
  const values = [...products.map((p) => p.name), ...categories.map((c) => c.name), ...brands.map((b) => b.name)]
  res.json(ok([...new Set(values.filter((v) => v.toLowerCase().includes(q)))].slice(0, 10)))
})

app.get('/api/lists', (_req, res) => res.json(ok(lists)))
app.post('/api/lists', (req, res) => {
  const item = { id: `list-${Date.now()}`, name: String(req.body.name ?? '').trim(), productIds: [], createdAt: new Date().toISOString() }
  if (!item.name) throw fail(400, 'Liste adı zorunlu')
  lists.push(item)
  save('lists.json', lists)
  res.status(201).json(ok(item))
})
app.patch('/api/lists/:id', (req, res) => {
  const item = lists.find((l) => l.id === req.params.id)
  if (!item) throw fail(404, 'Liste bulunamadı')
  item.name = String(req.body.name ?? item.name).trim()
  save('lists.json', lists)
  res.json(ok(item))
})
app.delete('/api/lists/:id', (req, res) => {
  const before = lists.length
  lists = lists.filter((l) => l.id !== req.params.id)
  if (before === lists.length) throw fail(404, 'Liste bulunamadı')
  save('lists.json', lists)
  res.json(ok({ id: req.params.id }))
})
app.post('/api/lists/:id/items', (req, res) => {
  const item = lists.find((l) => l.id === req.params.id)
  if (!item) throw fail(404, 'Liste bulunamadı')
  if (!item.productIds.includes(req.body.productId)) item.productIds.push(req.body.productId)
  save('lists.json', lists)
  res.json(ok(item))
})
app.delete('/api/lists/:id/items/:productId', (req, res) => {
  const item = lists.find((l) => l.id === req.params.id)
  if (!item) throw fail(404, 'Liste bulunamadı')
  item.productIds = item.productIds.filter((id) => id !== req.params.productId)
  save('lists.json', lists)
  res.json(ok(item))
})

app.use((_req, res) => res.status(404).json({ success: false, message: 'Endpoint bulunamadı' }))
app.use((error, _req, res, _next) => res.status(error.status ?? 500).json({ success: false, message: error.status ? error.message : 'Sunucu hatası' }))
app.listen(port, () => console.log(`Fresh Scarfs API ${port} portunda çalışıyor`))
