<script setup lang="ts">

import type { Product } from '../../../types'

const route = useRoute()
const api = useApi()
const cart = useCartStore()
const favorites = useFavoritesStore()
const recentlyViewed = useRecentlyViewedStore()

const slugParam = computed(() => String(route.params.slug || ''))

const { data: productData } = await useAsyncData('product-' + slugParam.value, () => api.get<Product>('/api/products/' + slugParam.value))
const product = computed(() => productData.value?.data)

onMounted(() => {
  recentlyViewed.load()
  if (product.value) {
    recentlyViewed.add(product.value.id)
  }
})

watch(product, (newVal) => {
  if (newVal) {
    recentlyViewed.add(newVal.id)
  }
})

const { data: allProductsData } = await useAsyncData('all-products-detail', () => api.get<Product[]>('/api/products', { limit: 100 }))
const allProducts = computed(() => allProductsData.value?.data ?? [])

const seriesProducts = computed(() => {
  if (!product.value) return []
  const base = product.value
  return allProducts.value.filter(p => p.categorySlug === base.categorySlug || p.brandId === base.brandId)
})

const selectedColor = ref(product.value?.color || 'Standart')

const selectedColorVariant = ref<Product | null>(null)
watch(product, (p) => {
  if (p) {
    selectedColorVariant.value = p
    selectedColor.value = p.color || 'Standart'
  }
}, { immediate: true })

const activeProduct = computed(() => selectedColorVariant.value || product.value)

const showAllColors = ref(false)
const displayedSeriesProducts = computed(() => {
  const items = seriesProducts.value.length > 0 ? seriesProducts.value : (product.value ? [product.value] : [])
  if (showAllColors.value) return items
  return items.slice(0, 12)
})

const galleryImages = computed(() => {
  const p = activeProduct.value
  if (!p) return []
  const imgs = p.images && p.images.length > 0 ? [...p.images] : ['/images/placeholder.jpg']
  while (imgs.length < 4) {
    imgs.push(imgs[0])
  }
  return imgs
})

const lightboxOpen = ref(false)
const activeLightboxIndex = ref(0)
const openLightbox = (index: number) => {
  activeLightboxIndex.value = index
  lightboxOpen.value = true
}

const { data: stores } = await useAsyncData('stores', () => api.get<{ name: string; city: string; stock: number }[]>('/api/stores', { city: 'İSTANBUL' }))

const { data: reviewData } = await useAsyncData('reviews-' + slugParam.value, () => api.get<{ id: string; date: string; rating: number; text: string; likes: number }[]>('/api/reviews', { productId: product.value?.id, limit: 10 }), { watch: [product] })
const reviewsList = computed(() => reviewData.value?.data ?? [])

const averageRating = computed(() => {
  if (reviewsList.value.length === 0) return product.value?.rating ?? 5.0
  const sum = reviewsList.value.reduce((acc, r) => acc + r.rating, 0)
  return Number((sum / reviewsList.value.length).toFixed(1))
})

const format = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)

const addToCart = () => {
  const p = activeProduct.value || product.value
  if (!p) return
  cart.add({
    id: p.id,
    name: p.name,
    slug: p.slug,
    price: p.price,
    discountPrice: p.discountPrice,
    image: p.images[0],
    color: p.color
  })
}

const isFavorite = computed(() => {
  const p = activeProduct.value || product.value
  return p ? favorites.ids.includes(p.id) : false
})

const toggleFavorite = () => {
  const p = activeProduct.value || product.value
  if (p) favorites.toggle(p.id)
}

const priceAlarmOpen = ref(false)
const priceAlarmEmail = ref('')
const priceAlarmSuccess = ref(false)
const submitPriceAlarm = () => {
  if (!priceAlarmEmail.value) return
  priceAlarmSuccess.value = true
  setTimeout(() => {
    priceAlarmSuccess.value = false
    priceAlarmOpen.value = false
    priceAlarmEmail.value = ''
  }, 2500)
}

const recentlyViewedProducts = computed(() => {
  return recentlyViewed.ids
    .map(id => allProducts.value.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p))
})

const crossSellProducts = computed(() => {
  if (!product.value) return allProducts.value.slice(0, 4)
  return allProducts.value.filter(p => p.id !== product.value?.id).slice(0, 4)
})

const similarProducts = computed(() => {
  if (!product.value) return []
  const base = product.value
  const sameCat = allProducts.value.filter(p => p.categorySlug === base.categorySlug && p.id !== base.id)
  if (sameCat.length >= 4) return sameCat.slice(0, 4)
  const sameBrand = allProducts.value.filter(p => p.brandId === base.brandId && p.id !== base.id)
  const combined = [...sameCat, ...sameBrand, ...allProducts.value.filter(p => p.id !== base.id)]
  const unique = Array.from(new Map(combined.map(p => [p.id, p])).values())
  return unique.slice(0, 4)
})

const showStickyBottomBar = ref(false)
const handleScroll = () => {
  if (typeof window === 'undefined') return
  showStickyBottomBar.value = window.scrollY > 450
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>



<template>
  <section v-if="product" class="product-detail">
    <div class="gallery"><img :src="product.images[0]" :alt="product.name"></div>
    <div class="product-info">
      <h1>{{ product.name }}</h1>
      <p class="detail-price">{{ format(product.discountPrice ?? product.price) }}</p>
      <label class="color-select">RENK
        <select v-model="selectedColor"><option value="">Seçiniz</option><option>{{ product.color }}</option></select>
      </label>
      <button class="add-cart" @click="add">SEPETE EKLE</button>

      <div class="accordion">
        <details open><summary>Ürün Detayları</summary><p>{{ product.description }}</p><p>Ölçü: 90x190 cm · Kumaş: {{ product.fabricContent ?? product.fabric ?? 'Viskon' }} · Mevsim: {{ product.season ?? '4 Mevsim' }} · Doku: {{ product.texture ?? 'Yumuşak' }}</p></details>
        <details><summary>Mağaza Stok Durumu</summary><p v-for="store in stores?.data" :key="store.name">{{ store.name }} · {{ store.city }} · Stok: {{ store.stock }}</p></details>
        <details><summary>Yıkama Talimatı</summary><p>30°C Elde Yıkama · Ütü Yapılmaz · Ağartıcı Kullanılmaz · Kuru Temizleme Yapılmaz · Kurutma Makinesinde Kurutulamaz · Sererek Kurutunuz</p></details>
        <details><summary>Taksit Seçenekleri</summary><p>Ziraat Bankası, Halkbank, VakıfBank, Akbank, Garanti BBVA, İş Bankası, QNB Finansbank, Kuveyt Türk - 1–12 ay.</p></details>
      </div>
    </div>
    <section class="reviews"><h2>YORUMLAR</h2><p v-for="review in reviewData?.data" :key="review.date">{{ review.rating }} puan · {{ review.text }} · {{ review.likes }} beğeni</p></section>
  </section>
</template>
