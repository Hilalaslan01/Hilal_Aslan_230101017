<script setup lang="ts">
import OrganismsAppHeader from '../components/organisms/AppHeader.vue'
</script>

<template>
  <div>
    <AnnouncementBar />
    <OrganismsAppHeader />
    <main><slot /></main>
    <AppFooter />
    <FloatingActions />
    <CartDrawer />
  </div>
</template>
