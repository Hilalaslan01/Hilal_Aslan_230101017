<script setup lang="ts">
const query = ref('')
const result = ref('')
const search = () => { result.value = query.value ? 'Sipariş bulundu: FS-2026-001 - Devam Eden' : 'Sipariş numarası giriniz' }
</script>
<template><section class="auth section"><h1>Sipariş Takip</h1><input v-model="query" placeholder="E-posta veya Telefon / Sipariş Numarası"><button class="primary" @click="search">SİPARİŞİ SORGULA</button><p>{{ result }}</p></section></template>
