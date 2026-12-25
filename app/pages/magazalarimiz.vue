<script setup lang="ts">
interface Store {
  id: string
  city: string
  name: string
  address: string
  weekdayHours: string
  weekendHours: string
  phone: string
  mapUrl: string
  lat: number
  lng: number
}

const api = useApi()
const { data } = await useAsyncData('stores-page', () => api.get<Store[]>('/api/stores'))
const stores = computed(() => data.value?.data ?? [])

const cities = ['TÜMÜ', 'İSTANBUL', 'ANKARA', 'ADANA', 'ANTALYA', 'BURSA', 'DÜZCE', 'GAZİANTEP', 'KAHRAMANMARAŞ', 'KOCAELİ', 'KONYA', 'SAKARYA'] as const
const selectedCity = ref<(typeof cities)[number]>('TÜMÜ')
const search = ref('')
const selectedStore = ref<Store | null>(null)
const userLocation = ref<{ lat: number; lng: number } | null>(null)
const locationStatus = ref<'idle' | 'loading' | 'active' | 'error'>('idle')
const locationMessage = ref('')

const toRadians = (degrees: number) => degrees * Math.PI / 180

const haversineDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const earthRadiusKm = 6371
  const deltaLat = toRadians(lat2 - lat1)
  const deltaLng = toRadians(lng2 - lng1)
  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(deltaLng / 2) ** 2
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

const distances = computed(() => {
  if (!userLocation.value) return new Map<string, number>()
  return new Map(
    stores.value.map((store) => [
      store.id,
      haversineDistance(userLocation.value!.lat, userLocation.value!.lng, store.lat, store.lng)
    ])
  )
})

const normalize = (value: string) =>
  value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')

const filteredStores = computed(() => {
  const query = normalize(search.value.trim())
  const filtered = stores.value.filter((store) => {
    const cityMatches = selectedCity.value === 'TÜMÜ' || store.city === selectedCity.value
    const searchMatches = !query || normalize(`${store.name} ${store.city} ${store.address}`).includes(query)
    return cityMatches && searchMatches
  })

  if (locationStatus.value === 'active') {
    return filtered.sort((a, b) => (distances.value.get(a.id) ?? Infinity) - (distances.value.get(b.id) ?? Infinity))
  }
  return filtered
})

const toggleNearestStores = () => {
  if (locationStatus.value === 'active') {
    locationStatus.value = 'idle'
    userLocation.value = null
    locationMessage.value = ''
    return
  }

  if (!navigator.geolocation) {
    locationStatus.value = 'error'
    locationMessage.value = 'Tarayıcınız konum özelliğini desteklemiyor.'
    return
  }

  locationStatus.value = 'loading'
  locationMessage.value = ''
  navigator.geolocation.getCurrentPosition(
    (position) => {
      userLocation.value = { lat: position.coords.latitude, lng: position.coords.longitude }
      locationStatus.value = 'active'
    },
    () => {
      locationStatus.value = 'error'
      locationMessage.value = 'Konum izni alınamadı. Lütfen tarayıcı konum iznini kontrol edin.'
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
  )
}
</script>

<template>
  <section class="stores-page">
    <h1>MAĞAZALARIMIZ</h1>
    <p class="stores-page__subtitle">Size en yakın 17 mağazamızdan birini bulun.</p>

    <div class="stores-filter">
      <button
        :class="['stores-filter__nearby', { active: locationStatus === 'active' }]"
        :disabled="locationStatus === 'loading'"
        @click="toggleNearestStores"
      >
        {{ locationStatus === 'loading' ? 'Konum alınıyor...' : locationStatus === 'active' ? 'Mesafeye göre sıralandı' : 'En Yakın Mağazalar' }}
      </button>
      <button v-for="city in cities" :key="city" :class="{ active: selectedCity === city }" @click="selectedCity = city">{{ city }}</button>
      <label class="stores-filter__search"><span>⌕</span><input v-model="search" placeholder="Mağaza Ara"></label>
    </div>

    <p v-if="locationMessage" class="stores-location-message" role="alert">{{ locationMessage }}</p>

    <div class="stores-grid">
      <article v-for="store in filteredStores" :key="store.id">
        <span v-if="distances.has(store.id)" class="stores-distance">{{ (distances.get(store.id) ?? 0).toFixed(1) }} km</span>
        <p>{{ store.city }}</p>
        <h2>{{ store.name }}</h2>
        <button @click="selectedStore = store">Mağaza Detayını Gör &gt;</button>
      </article>
    </div>

    <div v-if="selectedStore" class="store-modal" @click.self="selectedStore = null">
      <div>
        <button aria-label="Kapat" @click="selectedStore = null">×</button>
        <div class="store-modal__grid">
          <div>
            <h2>{{ selectedStore.name }}</h2>
            <p>{{ selectedStore.address }}</p>
            <a :href="selectedStore.mapUrl" target="_blank" rel="noopener">Yol Tarifi</a>
            <p class="store-modal__phone">Telefon: {{ selectedStore.phone }}</p>
          </div>
          <div>
            <strong>Hafta İçi</strong>
            <p>{{ selectedStore.weekdayHours }}</p>
            <strong>Hafta Sonu</strong>
            <p>{{ selectedStore.weekendHours }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
