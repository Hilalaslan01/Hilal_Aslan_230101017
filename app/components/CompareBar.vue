<script setup lang="ts">
import type { Product } from '../../types'
const compare = useCompareStore()
const cart = useCartStore()
const api = useApi()
const { data } = await useAsyncData('compare-products', () => api.get<Product[]>('/api/products', { limit: 100 }))
const selectedProducts = computed(() => (data.value?.data ?? []).filter((product) => compare.ids.includes(product.id)))

const addToCart = (product: Product) => {
  cart.add({
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    discountPrice: product.discountPrice,
    image: product.images[0],
    color: product.color
  })
  compare.modalOpen = false
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && compare.modalOpen) compare.modalOpen = false
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div v-if="compare.open" class="compare-bar">
    <div class="compare-bar__left">
      <div class="compare-slots">
        <div v-for="index in 5" :key="index" class="compare-slot">
          <img v-if="selectedProducts[index - 1]" :src="selectedProducts[index - 1].images[0]" :alt="selectedProducts[index - 1].name">
          <button v-if="selectedProducts[index - 1]" @click="compare.toggle(selectedProducts[index - 1].id)">×</button>
        </div>
      </div>
      <b>Karşılaştır ({{ compare.ids.length }}/5)</b>
    </div>
    <div class="compare-bar__actions">
      <button :disabled="compare.ids.length < 2" :class="{ active: compare.ids.length >= 2 }" @click="compare.modalOpen = true">Karşılaştır</button>
      <button @click="compare.clear">Tümünü Temizle</button>
    </div>
  </div>

  <div v-if="compare.modalOpen" class="compare-modal" @click.self="compare.modalOpen = false">
    <section>
      <div class="compare-modal__heading"><h2>Ürün Karşılaştırma</h2><button @click="compare.modalOpen = false">×</button></div>
      <div class="compare-table">
        <div class="compare-table__row compare-table__row--products">
          <div v-for="product in selectedProducts" :key="product.id">
            <img :src="product.images[0]" :alt="product.name">
            <h3>{{ product.name }}</h3>
            <NuxtLink :to="`/urun/${product.slug}`">Görüntüle</NuxtLink>
            <button @click="addToCart(product)">SEPETE EKLE</button>
          </div>
        </div>
        <div class="compare-table__row"><b>FİYAT</b><span v-for="product in selectedProducts" :key="product.id">{{ (product.discountPrice ?? product.price).toFixed(2) }}TL</span></div>
        <div class="compare-table__row"><b>STOK DURUMU</b><span v-for="product in selectedProducts" :key="product.id"><i>STOKTA VAR</i></span></div>
        <div class="compare-table__row"><b>RENKLER</b><span v-for="product in selectedProducts" :key="product.id">{{ product.color }}</span></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.compare-modal {
  background: rgba(0,0,0,.28);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
</style>
