<script setup lang="ts">
import type { Product } from '../../types'
const props = defineProps<{ product: Product; quickAdd?: boolean }>()
const favorites = useFavoritesStore()
const compare = useCompareStore()
const cart = useCartStore()
const activeImage = ref(0)
const gallery = computed(() => props.product.images.length > 1 ? props.product.images : [props.product.images[0], props.product.images[0], props.product.images[0]])
const format = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)
const moveGallery = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  const ratio = (event.clientX - target.getBoundingClientRect().left) / target.clientWidth
  activeImage.value = Math.min(gallery.value.length - 1, Math.max(0, Math.floor(ratio * gallery.value.length)))
}
const toggleCompare = (event: MouseEvent) => {
  event.stopPropagation()
  event.preventDefault()
  compare.toggle(props.product.id)
}
const toggleFavorite = (event: MouseEvent) => {
  event.stopPropagation()
  event.preventDefault()
  favorites.toggle(props.product.id)
}

const addToCart = (event: MouseEvent) => {
  event.stopPropagation()
  event.preventDefault()
  cart.add({
    id: props.product.id,
    name: props.product.name,
    slug: props.product.slug,
    price: props.product.price,
    discountPrice: props.product.discountPrice,
    image: props.product.images[0],
    color: props.product.color
  })
}
</script>

<template>
  <article class="product-card">
    <NuxtLink :to="`/urun/${props.product.slug}`" class="product-card__image" @mousemove="moveGallery">
      <img :src="gallery[activeImage]" :alt="props.product.name">
      <span v-if="props.product.isNew" class="new-badge">YENİ</span>
      <span class="gallery-dots"><i v-for="(_, index) in gallery" :key="index" :class="{ active: activeImage === index }" /></span>
    </NuxtLink>
    <button
      v-if="compare.open"
      :class="['compare-checkbox', { selected: compare.ids.includes(props.product.id) }]"
      :aria-label="compare.ids.includes(props.product.id) ? 'Karşılaştırmadan çıkar' : 'Karşılaştırmaya ekle'"
      @click="toggleCompare"
    >
      <svg v-if="compare.ids.includes(props.product.id)" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <button v-if="props.quickAdd" class="quick-add" aria-label="Sepete ekle" @click="addToCart">+</button>
    <button
      class="favorite"
      :aria-label="favorites.ids.includes(props.product.id) ? 'Favoriden çıkar' : 'Favoriye ekle'"
      @click="toggleFavorite"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
          :class="{ active: favorites.ids.includes(props.product.id) }"
        />
      </svg>
    </button>
    <NuxtLink :to="`/urun/${props.product.slug}`" class="product-card__copy">
      <h3>{{ props.product.name }}</h3>
      <div class="product-card__price-row">
        <span v-if="props.product.discountPrice" class="old-price">{{ format(props.product.price) }}</span>
        <span class="current-price">{{ format(props.product.discountPrice ?? props.product.price) }}</span>
        <span v-if="props.product.campaignBadge" class="product-card__badge">{{ props.product.campaignBadge }} &gt;</span>
      </div>
    </NuxtLink>
  </article>
</template>

