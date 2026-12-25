const decode = (value) =>
  value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&nbsp;', ' ')

const text = (value) =>
  decode(value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())

const fetchText = async (url) => {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36',
      accept: 'text/html,application/json'
    }
  })
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return await response.text()
}

const homepage = await fetchText('https://www.freshscarfs.com')
const navBlocks = [...homepage.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/gi)]
console.log('NAVIGATION')
for (const [, block] of navBlocks) {
  const links = [...block.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map((match) => `${text(match[2])} -> ${match[1]}`)
    .filter((line) => line.trim())
  if (links.length) console.log(links.join('\n'))
}

console.log('\nHOME HEADINGS')
const headings = [...homepage.matchAll(/<(h[1-4])\b[^>]*>([\s\S]*?)<\/\1>/gi)]
for (const match of headings) {
  const value = text(match[2])
  if (value) console.log(`${match[1]}: ${value}`)
}

console.log('\nHOME SECTION TOKENS')
for (const token of ['Koleksiyonlar', 'Fresh Scarfs', 'E-bülten', 'Bülten', 'Hakkımızda', 'Kargo', 'İade', 'Sıkça']) {
  console.log(`${token}: ${homepage.toLocaleLowerCase('tr-TR').includes(token.toLocaleLowerCase('tr-TR'))}`)
}

console.log('\nHOME MAIN TEXT')
const mainMatch = homepage.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
const mainText = mainMatch ? text(mainMatch[1]) : ''
console.log(mainText.slice(0, 20000))

console.log('\nHOME P TAGS')
const paragraphs = [...homepage.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
  .map((match) => text(match[1]))
  .filter((line) => line.length > 20)
console.log(paragraphs.join('\n'))

console.log('\nFOOTER TEXT')
const footerMatch = homepage.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i)
console.log(footerMatch ? text(footerMatch[1]).slice(0, 12000) : '')

console.log('\nFOOTER LINKS')
if (footerMatch) {
  const links = [...footerMatch[1].matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map((match) => `${text(match[2])} -> ${match[1]}`)
  console.log(links.join('\n'))
}

console.log('\nPAGE JSON')
for (const handle of ['hakkimizda', 'iletisim', 'yardim', 'kargo-ve-teslimat-kosullari', 'iade-ve-degisim-kosullari']) {
  const response = await fetch(`https://www.freshscarfs.com/pages/${handle}.json`, {
    headers: { 'user-agent': 'Mozilla/5.0' }
  })
  if (!response.ok) {
    console.log(`${handle}: HTTP ${response.status}`)
    continue
  }
  const json = await response.json()
  console.log(`${handle}: ${json.page.title}`)
  console.log(text(json.page.body_html ?? ''))
  if (handle === 'yardim') {
    const pairs = [...(json.page.body_html ?? '').matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
      .map((match) => `${text(match[1])} | ${text(match[2])}`)
    console.log('FAQ PAIRS')
    console.log(pairs.join('\n'))
  }
}

console.log('\nPAGE HTML MAIN TEXT')
for (const handle of ['hakkimizda', 'iletisim']) {
  const html = await fetchText(`https://www.freshscarfs.com/pages/${handle}`)
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)
  console.log(`${handle}: ${match ? text(match[1]).slice(0, 12000) : 'MAIN NOT FOUND'}`)
  const elements = [...html.matchAll(/<(h[1-4]|p)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((element) => `${element[1]}: ${text(element[2])}`)
    .filter((line) => line.length > 5)
  console.log(elements.join('\n'))
}
