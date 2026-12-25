<script setup lang="ts">
interface UserList { id: string; name: string; productIds: string[]; createdAt: string }
const api = useApi()
const { data, refresh } = await useAsyncData('lists', () => api.get<UserList[]>('/api/lists'))
const name = ref('')
const editId = ref('')
const editName = ref('')
const add = async () => { await $fetch('http://localhost:3001/api/lists', { method: 'POST', body: { name: name.value } }); name.value = ''; await refresh() }
const edit = async () => { await $fetch(`http://localhost:3001/api/lists/${editId.value}`, { method: 'PATCH', body: { name: editName.value } }); editId.value = ''; await refresh() }
const remove = async (id: string) => { await $fetch(`http://localhost:3001/api/lists/${id}`, { method: 'DELETE' }); await refresh() }
</script>
<template><section class="section"><h1>Listelerim</h1><div><input v-model="name" placeholder="Liste adı"><button @click="add">+ LİSTE EKLE</button></div><article v-for="list in data?.data" :key="list.id"><h3>{{ list.name }}</h3><p>{{ list.productIds.length }} ürün</p><button @click="editId=list.id; editName=list.name">⋮ Listeyi düzenle</button><button @click="remove(list.id)">Sil</button></article><div v-if="editId"><input v-model="editName"><button @click="edit">Kaydet</button></div></section></template>
