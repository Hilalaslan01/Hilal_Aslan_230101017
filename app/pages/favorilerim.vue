<script setup lang="ts">
import type { Product } from '../../types'
const api = useApi()
const favorites = useFavoritesStore()
const { data } = await useAsyncData('favorites', () => api.get<Product[]>('/api/products', { limit: 100 }))
const items = computed(() => (data.value?.data ?? []).filter((p) => favorites.ids.includes(p.id)))
</script>
<template><section class="section"><h1>Favorilerim</h1><p v-if="!items.length">Favori listeniz boş</p><div class="product-grid"><ProductCard v-for="p in items" :key="p.id" :product="p" /></div></section></template>
