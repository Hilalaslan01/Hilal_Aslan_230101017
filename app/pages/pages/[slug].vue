<script setup lang="ts">
const route = useRoute()
const titles: Record<string, string> = {
  'kvkk-etk': 'KVKK - ETK Aydınlatma Metni',
  'uyelik-sozlesmesi': 'Üyelik Sözleşmesi',
  'satis-sozlesmesi': 'Satış Sözleşmesi',
  'gizlilik-ve-guvenlik': 'Gizlilik ve Ödeme Güvenliği'
}
const title = computed(() => titles[String(route.params.slug)] ?? 'Bilgilendirme')
</script>

<template>
  <section class="content-page">
    <h1>{{ title }}</h1>
    <p>Bu sayfa Fresh Scarfs resmi bilgilendirme içeriğini barındırır.</p>
  </section>
</template>
