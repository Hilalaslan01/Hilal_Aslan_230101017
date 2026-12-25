<script setup lang="ts">
const tab = ref('Tümü')
const orders = [{ id: 'FS-2026-001', date: '10.12.2026', status: 'Devam Eden' }, { id: 'FS-2026-002', date: '15.11.2026', status: 'Teslim Edildi' }]
const filtered = computed(() => tab.value === 'Tümü' ? orders : orders.filter((o) => o.status === tab.value))
</script>
<template><section class="section"><h1>Siparişlerim</h1><div class="tabs"><button v-for="t in ['Tümü','Devam Edenler','Teslim Edilenler']" :key="t" @click="tab=t">{{ t }}</button></div><article v-for="o in filtered" :key="o.id"><NuxtLink :to="`/siparis/${o.id}`">{{ o.id }} · {{ o.date }} · {{ o.status }}</NuxtLink></article></section></template>
