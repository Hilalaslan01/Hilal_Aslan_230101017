<script setup lang="ts">
const messages = [
  '₺1500 ve ÜZERİ ALIŞVERİŞLERDE KARGO ÜCRETSİZ',
  'ÇAĞRI MERKEZİ 0850 308 45 63',
  "İSTANBUL'DA 11:00'E KADAR AYNI GÜN KARGO SEÇENEĞİ (PAZAR HARİÇ)"
] as const

const currentIndex = ref(0)
const visible = ref(true)
let timer: ReturnType<typeof setInterval> | undefined

const previous = () => {
  currentIndex.value = (currentIndex.value - 1 + messages.length) % messages.length
}

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % messages.length
}

const updateVisibility = () => {
  visible.value = window.scrollY <= 36
}

onMounted(() => {
  updateVisibility()
  timer = setInterval(next, 2500)
  window.addEventListener('scroll', updateVisibility, { passive: true })
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  window.removeEventListener('scroll', updateVisibility)
})
</script>

<template>
  <div v-if="visible" class="announcement-bar">
    <div class="announcement-bar__links">
      <NuxtLink to="/magazalarimiz">Mağazalar</NuxtLink>
      <NuxtLink to="/hesap">Sipariş Takip</NuxtLink>
    </div>
    <div class="announcement-bar__message" aria-live="polite">
      <button aria-label="Önceki duyuru" @click="previous">&lt;</button>
      <span>{{ messages[currentIndex] }}</span>
      <button aria-label="Sonraki duyuru" @click="next">&gt;</button>
    </div>
  </div>
</template>
