<script setup lang="ts">
const route = useRoute()
const isHome = computed(() => route.path === '/')
const isScrolled = ref(false)

const updateScroll = () => {
  isScrolled.value = window.scrollY > 36
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
})
</script>

<template>
  <div :class="['app-header', { home: isHome, scrolled: isScrolled }]">
    <SiteHeader />
  </div>
</template>
