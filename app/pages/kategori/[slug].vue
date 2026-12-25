<script setup lang="ts">
import type { Product } from '../../../types'
const route = useRoute()
const api = useApi()
const filterOpen = ref(false)
const compare = useCompareStore()
const gridColumns = ref(4)
const sortLabel = ref('Öne çıkan')
const sortOptions: Record<string, string> = {
  'Öne çıkan': '',
  'Fiyat Artan': 'price_asc',
  'Fiyat Azalan': 'price_desc',
  'Puan': 'rating'
}
const aliases: Record<string, { category: string; q: string }> = {
  'bambu-sal': { category: 'duz-sallar', q: 'Bambu' },
  'athletic-hijab': { category: 'duz-sallar', q: 'Athletic Hijab' },
  'bambu-penye-sal': { category: 'duz-sallar', q: 'Bambu Penye' },
  'pamuk-vual-sal': { category: 'duz-sallar', q: 'Pamuk Vual' },
  'rami-sal': { category: 'desenli-sallar', q: 'Rami' },
  'abiye-sal': { category: 'ozel-gun-sal', q: 'İpeksi' },
  'penye-sal': { category: 'duz-sallar', q: 'Penye' },
  'pamuklu-esarp': { category: 'duz-esarp', q: 'Pamuk' },
  'burumcuk-sal': { category: 'duz-sallar', q: 'Bürümcük' },
  'desenli-sallar': { category: 'desenli-sallar', q: '' }
  ,
  'dubai-premium-sal': { category: 'duz-sallar', q: 'Dubai Premium' },
  'highlighted-sal': { category: 'duz-sallar', q: 'Işıltılı Vual' },
  'ipeksi-elegance-sal': { category: 'duz-sallar', q: 'İpeksi Elegance' },
  'janjanli-sal': { category: 'duz-sallar', q: 'Janjanlı' },
  'kasmir-dokulu-sal': { category: 'duz-sallar', q: 'Kaşmir Dokulu' },
  'modal-damali-sal': { category: 'duz-sallar', q: 'Modal Damalı' },
  'modal-degrade-sal': { category: 'duz-sallar', q: 'Modal Degrade' },
  'modal-krinkil-sal': { category: 'duz-sallar', q: 'Modal Krinkıl' },
  'nori-ipek-jakarli-sal': { category: 'duz-sallar', q: 'Nori İpeksi Jakarlı' },
  'pamuk-crash-sal': { category: 'duz-sallar', q: 'Pamuk Crash' },
  'pamuklu-keten-sal': { category: 'duz-sallar', q: 'Pamuklu Keten' },
  'premium-yunlu-sal': { category: 'duz-sallar', q: 'Premium Yünlü' },
  'soft-viskon-sal': { category: 'duz-sallar', q: 'Soft Viskon' },
  'vual-crash-sal': { category: 'duz-sallar', q: 'Vual Crash' },
  'rami-essentials-sal': { category: 'desenli-sallar', q: 'Rami Essentials' },
  'summer-edition-sal': { category: 'desenli-sallar', q: 'Summer Edition' },
  'ethnic-glow-sal': { category: 'desenli-sallar', q: 'Ethnic Glow' },
  'harmony-of-culture-sal': { category: 'desenli-sallar', q: 'Harmony Of Culture' },
  'dark-romance-sal': { category: 'desenli-sallar', q: 'Dark Romance' },
  'pamuk-flos-jakarli-sal': { category: 'desenli-sallar', q: 'Pamuk Floş Jakarlı' },
  'bohemian-breeze-sal': { category: 'desenli-sallar', q: 'Bohemian Breeze' },
  'floral-essence-sal': { category: 'desenli-sallar', q: 'Floral Essence' },
  'desenli-vual-sal': { category: 'desenli-sallar', q: 'Desenli Vual' },
  'strass-tasli-ipeksi-sal': { category: 'ozel-gun-sal', q: 'Strass Taşlı İpeksi' },
  'the-spring-palette-sal': { category: 'desenli-sallar', q: 'Spring Palette' },
  'the-flavor-edit-sal': { category: 'desenli-sallar', q: 'Flavor Edit' },
  'premium-rami-viskon-sal': { category: 'koleksiyonlar', q: 'Premium Rami Viskon' },
  'rami-sal': { category: 'desenli-sallar', q: 'Rami' },
  'desenli-rami-sal': { category: 'desenli-sallar', q: 'Desenli Rami' },
  'pamuk-keten-esarp': { category: 'duz-esarp', q: 'Pamuk Keten' },
  'natural-blend-pamuk-keten-esarp': { category: 'duz-esarp', q: 'Pamuk Keten' },
  'pure-viscose-duz-esarp': { category: 'duz-esarp', q: 'Pure Viscose Düz' },
  'pamuk-ipek-esarp': { category: 'duz-esarp', q: 'Pamuk İpek' },
  'all-day-comfort-esarp': { category: 'desenli-esarp', q: 'All Day Comfort' },
  'the-abstract-journey-esarp': { category: 'desenli-esarp', q: 'The Abstract Journey' }
  ,
  'letters-of-pure-love-esarp': { category: 'desenli-esarp', q: 'Letters Of Pure Love' },
  'pure-viscose-desenli-esarp': { category: 'desenli-esarp', q: 'Pure Viscose Desenli' },
  'bohemian-breeze-esarp': { category: 'desenli-esarp', q: 'Bohemian Breeze' },
  'pamuklu-ic-tulbent': { category: 'ic-tulbent-topuz-tokasi', q: '' }
}
const alias = aliases[String(route.params.slug)]
const filters = reactive({ category: alias?.category ?? (route.params.slug === 'tumu' ? '' : String(route.params.slug)), q: String(route.query.q ?? alias?.q ?? ''), color: '', minPrice: '', maxPrice: '', inStock: false, sort: '', usage: '', wrinkle: '', slip: '', season: '', stance: '', pattern: '', patternDensity: '', texture: '', fabricContent: '', thickness: '', fabricType: '', fabricStructure: '', productType: '' })
const query = computed(() => ({ ...filters, limit: 100 }))
const { data, refresh } = await useAsyncData(`category-${route.params.slug}`, () => api.get<Product[]>('/api/products', query.value), { watch: [query] })
const { data: facetData } = await useAsyncData(`facets-${route.params.slug}`, () => api.get<Record<string, { value: string; count: number }[]>>('/api/facets', query.value), { watch: [query] })
const products = computed(() => data.value?.data ?? [])
const count = computed(() => data.value?.pagination?.total ?? products.value.length)
const groups = [
  ['usage', 'Kullanım Alanı'], ['wrinkle', 'Kırışma Durumu'], ['slip', 'Kayma Durumu'], ['season', 'Mevsim'], ['stance', 'Duruş'], ['pattern', 'Desen Türü'], ['patternDensity', 'Desen Yoğunluğu'], ['texture', 'Doku'], ['fabricContent', 'Kumaş İçeriği'], ['thickness', 'Kumaş Kalınlığı'], ['fabricType', 'Kumaş Türü'], ['fabricStructure', 'Kumaş Yapısı'], ['productType', 'Ürün Türü']
] as const
const clear = () => { filters.color = ''; filters.minPrice = ''; filters.maxPrice = ''; filters.inStock = false; filters.sort = ''; filters.q = alias?.q ?? ''; groups.forEach(([key]) => { filters[key] = '' }) }
const applySort = () => {
  filters.sort = sortOptions[sortLabel.value] ?? ''
}
</script>

<template>
  <section class="catalog section">
    <nav class="catalog-breadcrumb">Anasayfa / {{ route.params.slug }}</nav>
    <div class="catalog-toolbar">
      <button class="catalog-filter-button" @click="filterOpen = true"><span>≡</span> Filtreyi Göster</button>
      <p>{{ count }} ürün</p>
      <div class="catalog-toolbar__right">
        <label class="compare-toggle"><span>Karşılaştır</span><input v-model="compare.open" type="checkbox"><i /></label>
        <div class="grid-options"><button :class="{ active: gridColumns === 3 }" @click="gridColumns = 3">3</button><button :class="{ active: gridColumns === 4 }" @click="gridColumns = 4">4</button><button :class="{ active: gridColumns === 2 }" @click="gridColumns = 2">2</button></div>
        <label>Sırala: <select v-model="sortLabel" @change="applySort"><option>Öne çıkan</option><option>Fiyat Artan</option><option>Fiyat Azalan</option><option>Puan</option></select></label>
      </div>
    </div>
    <div v-if="filterOpen" class="drawer-backdrop" @click.self="filterOpen = false"><aside class="filter-drawer">
      <button class="drawer-close" @click="filterOpen = false">×</button><h2>Filtrele</h2>
      <label><input v-model="filters.inStock" type="checkbox"> Sadece Stoktakileri Göster</label>
      <label>Min TL <input v-model="filters.minPrice" type="number"></label><label>Max TL <input v-model="filters.maxPrice" type="number"></label>
      <label>Renk <select v-model="filters.color"><option value="">Tümü</option><option>Siyah</option><option>Bej</option><option>Kahverengi</option><option>Kırmızı</option><option>Lacivert</option></select></label>
      <label v-for="[key, label] in groups" :key="key">{{ label }} <select v-model="filters[key]"><option value="">Tümü</option><option v-for="facet in facetData?.data[key]" :key="facet.value" :value="facet.value">{{ facet.value }} ({{ facet.count }})</option></select></label>
      <label>Sırala <select v-model="filters.sort"><option value="">Önerilen</option><option value="price_asc">Fiyat Artan</option><option value="price_desc">Fiyat Azalan</option><option value="rating">Puan</option></select></label>
      <button class="primary" @click="refresh(); filterOpen = false">UYGULA</button><button @click="clear">TEMİZLE</button>
    </aside></div>
    <div :class="['product-grid', `product-grid--${gridColumns}`]"><ProductCard v-for="product in products" :key="product.id" :product="product" /></div>
    <CompareBar />
  </section>
</template>
