<script setup lang="ts">
interface HomeSlide {
  image: string
  alt: string
}

interface CollectionCard {
  title: string
  image: string
  to: string
}

interface FreshStyleCard {
  image: string
  name: string
  price: string
  to: string
  hotspot: {
    left: string
    top: string
  }
}

interface BlogCard {
  image: string
  title: string
  to: string
}

interface SoftVisconCard {
  name: string
  image: string
  price: string
  to: string
}

const activeSlide = ref(0)
const activeHotspot = ref<string | null>(null)
const freshStyleTrack = ref<HTMLElement | null>(null)
const blogTrack = ref<HTMLElement | null>(null)
const headerTheme = useState<'light' | 'dark'>('home-header-theme', () => 'light')

const slides: HomeSlide[] = [
  {
    image: '/images/home/premium-rami-viskon-hero.png',
    alt: 'Premium Rami Viskon Şal Koleksiyonu'
  },
  {
    image: '/images/home/app-indirim-hero.png',
    alt: "Fresh Scarfs App'e Özel İndirim"
  }
]

const collections: CollectionCard[] = [
  { title: 'ALL DAY COMFORT', image: '/images/home/all-day-comfort.png', to: '/kategori/all-day-comfort-esarp' },
  { title: 'THE ABSTRACT JOURNEY', image: '/images/home/the-abstract-journey.png', to: '/kategori/the-abstract-journey-esarp' },
  { title: 'HIGHLIGHTED', image: '/images/home/highlighted.png', to: '/kategori/highlighted-sal' },
  { title: 'DARK ROMANCE', image: '/images/home/dark-romance.png', to: '/kategori/dark-romance-sal' },
  { title: 'CASHMERE TOUCH', image: '/images/home/cashmere-touch.png', to: '/kategori/bambu-sal' },
  { title: 'FLOŞ JAKARLI', image: '/images/home/flos-jakarli.png', to: '/kategori/pamuk-flos-jakarli-sal' }
]

const freshStyleCards: FreshStyleCard[] = [
  {
    image: '/images/products/rami-viskon-sal-deve-tuyu.jpg',
    name: 'Rami Viskon Şal Orman',
    price: '600,00TL',
    to: '/urun/rami-viskon-sal-deve-tuyu-dzs000000057-526',
    hotspot: { left: '54%', top: '45%' }
  },
  {
    image: '/images/products/premium-rami-viskon-sal-siyah.jpg',
    name: 'Premium Rami Viskon Şal Siyah',
    price: '750,00TL',
    to: '/urun/premium-rami-viskon-sal-siyah-fs26dzs0000003-01',
    hotspot: { left: '48%', top: '42%' }
  },
  {
    image: '/images/products/bambu-penye-sal-deniz-kopugu.jpg',
    name: 'Bambu Penye Şal Deniz Köpüğü',
    price: '850,00TL',
    to: '/urun/bambu-penye-sal-deniz-kopugu-dzs000000058-287',
    hotspot: { left: '58%', top: '48%' }
  },
  {
    image: '/images/products/pamuk-ipek-esarp-duman.jpg',
    name: 'Pamuk İpek Eşarp Duman',
    price: '890,00TL',
    to: '/urun/pamuk-ipek-esarp-duman-se0000000013-157',
    hotspot: { left: '52%', top: '44%' }
  }
]

const blogCards: BlogCard[] = [
  { image: '/images/products/premium-rami-viskon-sal-siyah.jpg', title: "Çok sevilen Rami'ye yeni bir dokunuş: Premium Rami Viskon", to: '/kategori/premium-rami-viskon-sal' },
  { image: '/images/home/all-day-comfort.png', title: 'Zamansız desenlere modern bir yorum: All Day Comfort', to: '/kategori/all-day-comfort-esarp' },
  { image: '/images/home/the-abstract-journey.png', title: 'Her Desende Yeni Bir Hikâyenin İzinde: The Abstract Journey', to: '/kategori/the-abstract-journey-esarp' },
  { image: '/images/home/natural-blend-blog.png', title: 'Mevsimler Arasında: Natural Blend Pamuk Keten Eşarp Koleksiyonu', to: '/kategori/pamuk-keten-esarp' },
  { image: '/images/home/summer-edition-blog.png', title: 'Yazın Trend Hâli: Rami Essentials Summer Edition', to: '/kategori/summer-edition-sal' },
  { image: '/images/home/dubai-premium-blog.png', title: 'Sıcak Günlere Hafif Bir Dokunuş: Dubai Premium Şal Serisi', to: '/kategori/dubai-premium-sal' },
  { image: '/images/home/ethnic-glow-blog.png', title: "Marakeş'in sıcak tonlarından ilham alan koleksiyon", to: '/kategori/ethnic-glow-sal' },
  { image: '/images/products/shadow-dye-desen-rami-sal-siyah.jpg', title: 'Rami Essentials: Sezonun trend desenleriyle, şehir stiline modern yorum', to: '/kategori/rami-essentials-sal' },
  { image: '/images/products/soft-daisy-desen-rami-sal-lacivert.jpg', title: 'Derin tonlar ve dengeli desenlerle zamansız bir stil.', to: '/kategori/dark-romance-sal' },
  { image: '/images/home/dark-romance.png', title: 'Dark Romance: Romantik desenler ve akışkan dokularla modern bir...', to: '/kategori/dark-romance-sal' },
  { image: '/images/home/flos-jakarli.png', title: "Günün akışında ışığı yakalayan bir seri...", to: '/kategori/pamuk-flos-jakarli-sal' },
  { image: '/images/home/cashmere-touch.png', title: 'Country ruhunu modern dokunuşlarla buluşturan...', to: '/kategori/bambu-sal' }
]

const softVisconCards: SoftVisconCard[] = [
  { name: 'Soft Viskon Şal Siyah', image: '/images/products/rami-viskon-sal-siyah.jpg', price: '480,00 TL', to: '/urun/rami-viskon-sal-siyah-dzs000000057-01' },
  { name: 'Soft Viskon Şal Vişne Çürüğü', image: '/images/products/premium-rami-viskon-sal-burgundy-brown.jpg', price: '480,00 TL', to: '/kategori/soft-viskon-sal' },
  { name: 'Soft Viskon Şal İndigo', image: '/images/products/premium-rami-viskon-sal-tozlu-haki.jpg', price: '480,00 TL', to: '/kategori/soft-viskon-sal' },
  { name: 'Soft Viskon Şal Ekru', image: '/images/products/summer-blossoms-desen-rami-viskon-sal-ekru.jpg', price: '480,00 TL', to: '/kategori/soft-viskon-sal' }
]

const goToSlide = (index: number) => {
  activeSlide.value = index
}

const nextSlide = () => {
  activeSlide.value = (activeSlide.value + 1) % slides.length
}

const previousSlide = () => {
  activeSlide.value = (activeSlide.value - 1 + slides.length) % slides.length
}

const scrollTrack = (track: HTMLElement | null, direction: number) => {
  track?.scrollBy({ left: direction * 420, behavior: 'smooth' })
}

const toggleHotspot = (name: string) => {
  activeHotspot.value = activeHotspot.value === name ? null : name
}

watch(activeSlide, (slide) => {
  headerTheme.value = slide === 0 ? 'light' : 'dark'
}, { immediate: true })
</script>

<template>
  <div class="home">
    <section class="home-slider" aria-label="Ana kampanya slider'ı">
      <div
        v-for="(slide, index) in slides"
        :key="slide.image"
        :class="['home-slide', { active: activeSlide === index }]"
        :aria-hidden="activeSlide !== index"
      >
        <img :src="slide.image" :alt="slide.alt">
      </div>

      <button class="home-slider__arrow home-slider__arrow--left" aria-label="Önceki slayt" @click="previousSlide">&lt;</button>
      <button class="home-slider__arrow home-slider__arrow--right" aria-label="Sonraki slayt" @click="nextSlide">&gt;</button>

      <div class="home-slider__dots" aria-label="Slayt seçimi">
        <button
          v-for="(_, index) in slides"
          :key="index"
          :class="{ active: activeSlide === index }"
          :aria-label="`${index + 1}. slayt`"
          @click="goToSlide(index)"
        />
      </div>
    </section>

    <section class="collections-section">
      <h2>Koleksiyonlar</h2>
      <div class="collection-strip">
        <NuxtLink v-for="collection in collections" :key="collection.title" :to="collection.to" class="collection-card">
          <img :src="collection.image" :alt="collection.title">
          <span class="collection-card__title">{{ collection.title }}</span>
        </NuxtLink>
      </div>
    </section>

    <NuxtLink to="/kategori/sal" class="rami-banner">
      <img src="/images/home/rami-essentials-banner.png" alt="Rami Essentials - New prints, same signature texture">
      <div>
        <h2>RAMI ESSENTIALS</h2>
        <p>New prints, same signature texture.</p>
      </div>
    </NuxtLink>

    <section class="freshstyle-section">
      <h2>#freshstyle</h2>
      <div class="freshstyle-carousel">
        <button class="freshstyle-arrow freshstyle-arrow--left" aria-label="Önceki freshstyle kartları" @click="scrollTrack(freshStyleTrack, -1)">&lt;</button>
        <div ref="freshStyleTrack" class="freshstyle-strip">
          <div v-for="card in freshStyleCards" :key="card.name" class="freshstyle-card">
            <img :src="card.image" :alt="card.name">
            <div
              :class="['freshstyle-hotspot', { active: activeHotspot === card.name }]"
              role="button"
              tabindex="0"
              :style="{ left: card.hotspot.left, top: card.hotspot.top }"
              @click="toggleHotspot(card.name)"
              @keydown.enter.prevent="toggleHotspot(card.name)"
            >
              <span class="freshstyle-hotspot__dot" />
              <span class="freshstyle-info">
                <NuxtLink :to="card.to">{{ card.name }} &gt;</NuxtLink>
                <small>{{ card.price }}</small>
              </span>
            </div>
          </div>
        </div>
        <button class="freshstyle-arrow freshstyle-arrow--right" aria-label="Sonraki freshstyle kartları" @click="scrollTrack(freshStyleTrack, 1)">&gt;</button>
      </div>
    </section>

    <section class="blog-section">
      <div class="blog-heading">
        <h2>Fresh Scarfs Blog</h2>
        <NuxtLink to="/pages/blog">Tümünü Gör</NuxtLink>
      </div>
      <div class="blog-carousel">
        <button class="blog-arrow blog-arrow--left" aria-label="Önceki blog kartları" @click="scrollTrack(blogTrack, -1)">&lt;</button>
        <div ref="blogTrack" class="blog-track">
          <NuxtLink v-for="card in blogCards" :key="card.title" :to="card.to" class="blog-card">
            <img :src="card.image" :alt="card.title">
            <p>{{ card.title }}</p>
          </NuxtLink>
        </div>
        <button class="blog-arrow blog-arrow--right" aria-label="Sonraki blog kartları" @click="scrollTrack(blogTrack, 1)">&gt;</button>
      </div>
    </section>

    <NuxtLink to="/kategori/sal" class="home-alt-banner">
      <img src="/images/home/premium-rami-viskon-hero.png" alt="Premium Rami Viskon Şal Koleksiyonu">
    </NuxtLink>

    <section class="seo-section">
      <article>
        <h2>MODERN BAŞÖRTÜ MODASININ ÖNCÜSÜ FRESH SCARFS</h2>
        <p>Modern, zarif ve zamansız tasarımlarıyla öne çıkan Fresh Scarfs, kadınların günlük yaşamda ve özel anlarda şıklığını tamamlayan kaliteli şal ve eşarp koleksiyonları sunar. Yüksek kaliteli kumaş seçimi, özgün desen tasarımları ve trendleri yakından takip eden koleksiyon anlayışı ile Fresh Scarfs, Türkiye’nin öncü başörtü markalarından biri olarak konumlanır. Her sezon yenilenen renk paletleri ve özenle hazırlanan kapsül koleksiyonlar sayesinde hem klasik hem de modern tarza sahip kadınlara hitap eder.</p>
        <h2>EN KALİTELİ ŞAL MARKALARI ARASINDA GÜVENLİ BİR ADRES</h2>
        <p>Şal ve eşarp seçerken kumaş kalitesi, nefes alabilirlik, gün boyu formunu koruma ve renk canlılığı en önemli kriterlerdir. Fresh Scarfs koleksiyonları; pamuk, viskon, rami, bambu ve ipek karışımlı seçkin kumaşlardan üretilerek hem konforlu hem de uzun ömürlü kullanım sunar. Kayma yapmayan, kolay şekil alan ve başınızda ağırlık oluşturmayan özel dokumalar gün boyu rahatlık sağlar. Dört mevsim kullanıma uygun dokular, sade ve desenli alternatiflerle her stile uyum sağlar.</p>
        <h2>TÜRKİYE'NİN VE DÜNYANIN TERCİH ETTİĞİ ŞAL VE EŞARP MARKASI</h2>
        <p>Fresh Scarfs, yenilikçi tasarım anlayışı ve güçlü e-ticaret altyapısı sayesinde yalnızca Türkiye’de değil, dünyanın birçok ülkesinde tercih edilen bir marka hâline gelmiştir. Günlük kombinlerden özel davet şıklığına kadar geniş ürün yelpazesiyle her yaşa ve tarza hitap eder. Online mağaza ve fiziksel mağazalarıyla kullanıcılarına ulaşılabilir, şeffaf ve güvenilir bir alışveriş deneyimi sunar.</p>
        <h2>ŞAL VE EŞARP MODELLERİNDE GENİŞ ÜRÜN YELPAZESİ</h2>
        <p>Düz renkli basic şallardan sanatsal desenlere sahip eşarplara, yazlık ferah kumaşlardan kışlık sıcak tutan dokulara kadar her ihtiyaca uygun seçenekler Fresh Scarfs koleksiyonlarında yer alır. Özel günlerde zarif bir görünüm elde etmek için ipek ve modal karışımlı modeller, günlük kullanımda ise pratikliğiyle öne çıkan penye ve bambu şallar tercih edilebilir. Ayrıca kombinlerinizi tamamlayacak şal aksesuarları, mıknatıslar, iğneler ve giyim ürünleri de tek çatı altında sunulmaktadır.</p>
        <h2>NEDEN FRESH SCARFS?</h2>
        <ul>
          <li>Yüksek kaliteli, nefes alabilen ve gün boyu rahatlık sunan seçkin kumaşlar</li>
          <li>Her sezona özel yenilenen modern renk ve özgün desen koleksiyonları</li>
          <li>Hızlı kargo, güvenli alışveriş ve müşteri memnuniyeti odaklı hizmet</li>
          <li>Günlük ve özel gün kombinlerine uyum sağlayan geniş ürün çeşitliliği</li>
          <li>Kolay iade ve değişim imkânı ile sorunsuz alışveriş deneyimi</li>
        </ul>
      </article>
    </section>

    <section class="soft-viscon-section">
      <h2>BU ÜRÜNLER TAM SENLİK</h2>
      <div class="soft-viscon-grid">
        <article v-for="card in softVisconCards" :key="card.name" class="soft-viscon-card">
          <NuxtLink :to="card.to">
            <img :src="card.image" :alt="card.name">
          </NuxtLink>
          <button class="soft-viscon-card__favorite" aria-label="Favoriye ekle">♡</button>
          <h3>{{ card.name }}</h3>
          <p>{{ card.price }}</p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  background: #fff;
  color: #222;
}

.home-slider {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 85vh;
  overflow: hidden;
  background: #fff;
}

.home-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity .55s ease, visibility .55s ease;
}

.home-slide.active {
  opacity: 1;
  visibility: visible;
}

.home-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
}

.home-slider__arrow {
  position: absolute;
  top: 50%;
  z-index: 3;
  width: 42px;
  height: 42px;
  border: 0;
  background: transparent;
  color: #fff;
  font-size: 30px;
  font-weight: 300;
  line-height: 1;
  transform: translateY(-50%);
  cursor: pointer;
  transition: opacity .2s;
}

.home-slider__arrow:hover {
  opacity: .7;
}

.home-slider__arrow--left {
  left: 24px;
}

.home-slider__arrow--right {
  right: 24px;
}

.home-slider__dots {
  position: absolute;
  bottom: 24px;
  left: 50%;
  z-index: 3;
  display: flex;
  gap: 8px;
  transform: translateX(-50%);
}

.home-slider__dots button {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255,255,255,.45);
  cursor: pointer;
}

.home-slider__dots button.active {
  background: #fff;
}

.collections-section h2 {
  margin: 0;
  padding: 40px 0 28px;
  color: #222;
  font-size: 28px;
  font-weight: 300;
  letter-spacing: .01em;
  text-align: center;
}

.collection-strip {
  width: 100%;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(100% / 6);
  gap: 4px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.collection-strip::-webkit-scrollbar,
.freshstyle-strip::-webkit-scrollbar,
.blog-track::-webkit-scrollbar {
  display: none;
}

.collection-card {
  position: relative;
  aspect-ratio: 3 / 4.2;
  overflow: hidden;
  border-radius: 0;
  scroll-snap-align: start;
}

.collection-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,.72) 0%, rgba(0,0,0,0) 42%);
}

.collection-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s ease;
}

.collection-card:hover img {
  transform: scale(1.03);
}

.collection-card__title {
  position: absolute;
  left: 50%;
  bottom: 18px;
  z-index: 2;
  width: 90%;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .05em;
  text-align: center;
  text-transform: uppercase;
  transform: translateX(-50%);
}

.collection-card__title::after {
  content: '';
  display: block;
  width: 0;
  height: 1.5px;
  margin: 4px auto 0;
  background: #fff;
  transition: width .3s ease;
}

.collection-card:hover .collection-card__title::after {
  width: 56px;
}

.rami-banner {
  position: relative;
  width: 100%;
  height: 78vh;
  min-height: 520px;
  display: block;
  overflow: hidden;
  border-radius: 0;
}

.rami-banner>img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rami-banner>div {
  position: absolute;
  top: 50%;
  left: 8%;
  z-index: 1;
  color: #fff;
  transform: translateY(-50%);
}

.rami-banner h2 {
  margin: 0;
  font-family: 'Playfair Display', 'Georgia', serif;
  font-size: clamp(34px, 4.2vw, 58px);
  font-weight: 400;
  letter-spacing: .04em;
  line-height: 1.05;
  text-transform: uppercase;
}

.rami-banner p {
  margin: 8px 0 0;
  font-size: clamp(14px, 1.3vw, 18px);
  font-weight: 400;
}

.freshstyle-section {
  margin-bottom: 48px;
}

.freshstyle-section h2 {
  margin: 0;
  padding: 36px 0 24px;
  color: #333;
  font-size: 20px;
  font-weight: 400;
  letter-spacing: .01em;
  text-align: center;
}

.freshstyle-carousel,
.blog-carousel {
  position: relative;
}

.freshstyle-strip {
  width: 100%;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(100% / 4.3);
  gap: 4px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.freshstyle-card {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 0;
  scroll-snap-align: start;
}

.freshstyle-card>img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.freshstyle-hotspot {
  position: absolute;
  width: 14px;
  height: 14px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: rgba(0,0,0,.65);
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.freshstyle-hotspot__dot {
  display: block;
  width: 100%;
  height: 100%;
}

.freshstyle-hotspot::before,
.freshstyle-hotspot::after {
  content: '';
  position: absolute;
  inset: -5px;
  border: 1px solid rgba(255,255,255,.8);
  border-radius: 50%;
  animation: pulse 1.8s ease-out infinite;
}

.freshstyle-hotspot::after {
  animation-delay: .9s;
}

@keyframes pulse {
  0% {
    opacity: .9;
    transform: scale(.6);
  }
  100% {
    opacity: 0;
    transform: scale(2);
  }
}

.freshstyle-info {
  position: absolute;
  left: 18px;
  top: 18px;
  min-width: 160px;
  padding: 10px 14px;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 4px 16px rgba(0,0,0,.15);
  opacity: 0;
  pointer-events: none;
  transform: translateY(4px);
  transition: opacity .2s, transform .2s;
}

.freshstyle-hotspot:hover .freshstyle-info,
.freshstyle-hotspot:focus-within .freshstyle-info,
.freshstyle-hotspot.active .freshstyle-info {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}

.freshstyle-info a {
  display: block;
  color: #222;
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
}

.freshstyle-info small {
  display: block;
  margin-top: 2px;
  color: #555;
  font-size: 11px;
  font-weight: 400;
}

.freshstyle-arrow,
.blog-arrow {
  position: absolute;
  top: 40%;
  z-index: 10;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  background: rgba(255,255,255,.9);
  color: #222;
  box-shadow: 0 2px 8px rgba(0,0,0,.15);
  transform: translateY(-50%);
  cursor: pointer;
}

.freshstyle-arrow--left,
.blog-arrow--left {
  left: 12px;
}

.freshstyle-arrow--right,
.blog-arrow--right {
  right: 12px;
}

.blog-section {
  margin-bottom: 40px;
}

.blog-heading {
  padding: 48px 0 28px;
  background: #fff;
  text-align: center;
}

.blog-heading h2 {
  margin: 0 0 6px;
  color: #222;
  font-size: 26px;
  font-weight: 300;
  line-height: 1.2;
}

.blog-heading a {
  color: #555;
  font-size: 12px;
  font-weight: 400;
  text-decoration: none;
}

.blog-heading a:hover {
  text-decoration: underline;
}

.blog-track {
  width: 100%;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(100% / 4.4);
  gap: 8px;
  padding-bottom: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.blog-card {
  background: #fff;
  scroll-snap-align: start;
}

.blog-card img {
  width: 100%;
  aspect-ratio: 1 / 1.05;
  display: block;
  object-fit: cover;
  border-radius: 0;
}

.blog-card p {
  margin: 0;
  padding: 12px 10px 16px;
  background: #fff;
  color: #222;
  font-size: 12.5px;
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
}

.home-alt-banner {
  display: block;
  width: 100%;
  height: 60vh;
  min-height: 380px;
  overflow: hidden;
}

.home-alt-banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.seo-section {
  max-width: 1440px;
  max-height: 220px;
  margin: 32px auto;
  padding: 24px 32px;
  overflow-y: auto;
  background: #fff;
  border-top: 1px solid #eaeaea;
  border-bottom: 1px solid #eaeaea;
  scrollbar-width: thin;
  scrollbar-color: #ccc #f5f5f5;
}

.seo-section::-webkit-scrollbar {
  width: 5px;
}

.seo-section::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 4px;
}

.seo-section h2 {
  margin: 20px 0 8px;
  color: #222;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .03em;
  text-transform: uppercase;
}

.seo-section h2:first-child {
  margin-top: 0;
}

.seo-section p,
.seo-section li {
  color: #555;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.7;
}

.seo-section p {
  margin: 0 0 12px;
}

.seo-section ul {
  margin: 0 0 12px;
  padding-left: 18px;
}

.soft-viscon-section {
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px;
}

.soft-viscon-section h2 {
  margin: 0 0 28px;
  color: #222;
  font-size: 26px;
  font-weight: 300;
  text-align: center;
}

.soft-viscon-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.soft-viscon-card {
  position: relative;
}

.soft-viscon-card img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.soft-viscon-card h3 {
  margin: 10px 0 4px;
  color: #222;
  font-size: 13px;
  font-weight: 400;
}

.soft-viscon-card p {
  margin: 0;
  color: #222;
  font-size: 13px;
  font-weight: 600;
}

.soft-viscon-card__favorite {
  position: absolute;
  left: 10px;
  bottom: 52px;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background: rgba(255,255,255,.9);
  color: #222;
  font-size: 18px;
}

@media (max-width: 760px) {
  .home-slider {
    height: 100svh;
    min-height: 85vh;
  }

  .collection-strip {
    grid-auto-columns: calc(100% / 2.2);
  }

  .freshstyle-strip {
    grid-auto-columns: calc(100% / 1.4);
  }

  .blog-track {
    grid-auto-columns: calc(100% / 1.5);
  }

  .soft-viscon-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .seo-section,
  .soft-viscon-section {
    padding: 32px 16px;
  }

  .seo-section {
    padding: 20px 16px;
  }

  .freshstyle-arrow,
  .blog-arrow {
    top: 40%;
  }
}
</style>
