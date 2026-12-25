import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(new URL('..', import.meta.url).pathname.slice(1))
const output = resolve(root, 'public/images/home')
mkdirSync(output, { recursive: true })

const sources = {
  'premium-rami-viskon-hero': 'https://www.freshscarfs.com/cdn/shop/files/D-SLIDER_0b66bc6f-3a76-49f8-8bd0-ae5c4cdf1124.png?v=1796710350&width=3840',
  'app-indirim-hero': 'https://www.freshscarfs.com/cdn/shop/files/d_cc99c1ac-6d29-4f8f-8f98-1cfb0b7581fc.png?v=1797431894&width=3840',
  'all-day-comfort': 'https://www.freshscarfs.com/cdn/shop/files/ALL_DAY_COMFORT_f725ec04-b953-4d59-a1b8-02ba3d6a1dfd.png?v=1796715108&width=1000',
  'the-abstract-journey': 'https://www.freshscarfs.com/cdn/shop/files/THE_ABSTRACT_JOURNEY.png?v=1796715390&width=1000',
  'highlighted': 'https://www.freshscarfs.com/cdn/shop/files/HIGHLIGHTED_2f90d2d5-504f-41c1-b0af-9e257ed659ab.png?v=1796715273&width=1000',
  'dark-romance': 'https://www.freshscarfs.com/cdn/shop/files/DARK_ROMANCE_7f259e0e-0170-4ab5-b25b-6ab428c7a7d2.png?v=1796715217&width=1000',
  'cashmere-touch': 'https://www.freshscarfs.com/cdn/shop/files/CAHSMERE_TOUCH.png?v=1796715136&width=1000',
  'flos-jakarli': 'https://www.freshscarfs.com/cdn/shop/files/FLOS_JAKARLI_e59fdc07-e650-4994-9cd9-eedf85f8d43a.png?v=1796715227&width=1000'
}

for (const [name, url] of Object.entries(sources)) {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36',
      referer: 'https://www.freshscarfs.com/'
    }
  })
  if (!response.ok) throw new Error(`${name}: ${response.status}`)
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.startsWith('image/')) throw new Error(`${name}: ${contentType}`)
  writeFileSync(resolve(output, `${name}.png`), Buffer.from(await response.arrayBuffer()))
  console.log(`Downloaded ${name}`)
}
