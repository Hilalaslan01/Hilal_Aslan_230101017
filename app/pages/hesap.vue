<script setup lang="ts">
interface OrderProduct {
  name: string
  image: string
  status: string
  quantity: number
  code: string
  price: string
  deliveryDate: string
}

interface Order {
  id: string
  date: string
  total: string
  summary: string
  status: 'Devam Edenler' | 'Teslim Edilenler' | 'İadeler' | 'İptaller'
  products: OrderProduct[]
}

interface Address {
  id: number
  title: string
  recipient: string
  address: string
  district: string
  city: string
  country: string
  phone: string
  default?: boolean
}

interface PersonalList {
  id: number
  name: string
  productIds: number[]
}

type AccountTab = 'Siparişlerim' | 'Hesap Bilgilerim' | 'Adreslerim' | 'Favorilerim' | 'Kuponlarım'
type FavoriteTab = 'TÜMÜNÜ GÖR' | 'LİSTELERİM'
type OrderFilter = 'TÜMÜ' | 'DEVAM EDENLER' | 'TESLİM EDİLENLER' | 'İADELER' | 'İPTALLER'

const activeTab = ref<AccountTab>('Siparişlerim')
const activeFavoriteTab = ref<FavoriteTab>('TÜMÜNÜ GÖR')
const orderFilter = ref<OrderFilter>('TÜMÜ')
const orderSearch = ref('')
const orderDateFilter = ref('Tüm Siparişler')
const selectedOrder = ref<Order | null>(null)
const addressModal = ref(false)
const editingAddressId = ref<number | null>(null)
const addressForm = reactive({
  title: '',
  recipient: '',
  address: '',
  district: '',
  city: '',
  country: 'Türkiye',
  phone: ''
})
const listName = ref('')
const listMenu = ref<number | null>(null)
const listAddingProduct = ref<number | null>(null)

const orders: Order[] = [
  {
    id: 'SF582980',
    date: '16 Kasım 2026',
    total: '2,100.00TL',
    summary: '5 Ürün',
    status: 'Teslim Edilenler',
    products: [
      {
        name: 'Premium Rami Viskon Şal Siyah',
        image: '/images/products/premium-rami-viskon-sal-siyah.jpg',
        status: 'Teslim Edildi',
        quantity: 1,
        code: 'FS26DZS0000003-01',
        price: '750,00TL',
        deliveryDate: '18.11.2026'
      },
      {
        name: 'Bambu Penye Şal Deniz Köpüğü',
        image: '/images/products/bambu-penye-sal-deniz-kopugu.jpg',
        status: 'Teslim Edildi',
        quantity: 1,
        code: 'DZS000000058-287',
        price: '850,00TL',
        deliveryDate: '18.11.2026'
      }
    ]
  },
  {
    id: 'SF582971',
    date: '08 Kasım 2026',
    total: '1,400.00TL',
    summary: '2 Ürün',
    status: 'Devam Edenler',
    products: [
      {
        name: 'Rami Viskon Şal Siyah',
        image: '/images/products/rami-viskon-sal-siyah.jpg',
        status: 'Hazırlanıyor',
        quantity: 1,
        code: 'DZS000000057-01',
        price: '600,00TL',
        deliveryDate: 'Bekleniyor'
      }
    ]
  },
  {
    id: 'SF582955',
    date: '25 Ekim 2026',
    total: '890,00TL',
    summary: '1 Ürün',
    status: 'İadeler',
    products: [
      {
        name: 'Pamuk İpek Eşarp Duman',
        image: '/images/products/pamuk-ipek-esarp-duman.jpg',
        status: 'İade Edildi',
        quantity: 1,
        code: 'SE0000000013-157',
        price: '890,00TL',
        deliveryDate: '29.10.2026'
      }
    ]
  }
]

const addresses = ref<Address[]>([
  {
    id: 1,
    title: 'Ev',
    recipient: 'Hilal Aslan',
    address: 'Merter Mah. Eski Çırpıcı Yolu Sk. No:5',
    district: 'Güngören',
    city: 'İstanbul',
    country: 'Türkiye',
    phone: '+90 555 000 00 00',
    default: true
  }
])

const favoriteProducts = [
  { id: 1, name: 'Premium Rami Viskon Şal Siyah', color: 'Siyah', price: '750,00 TL', image: '/images/products/premium-rami-viskon-sal-siyah.jpg' },
  { id: 2, name: 'Bambu Penye Şal Deniz Köpüğü', color: 'Deniz Köpüğü', price: '850,00 TL', image: '/images/products/bambu-penye-sal-deniz-kopugu.jpg' },
  { id: 3, name: 'Pamuk İpek Eşarp Duman', color: 'Duman', price: '890,00 TL', image: '/images/products/pamuk-ipek-esarp-duman.jpg' },
  { id: 4, name: 'Rami Viskon Şal Siyah', color: 'Siyah', price: '600,00 TL', image: '/images/products/rami-viskon-sal-siyah.jpg' }
]

const personalLists = ref<PersonalList[]>([
  { id: 1, name: 'Şal', productIds: [] }
])

const filteredOrders = computed(() =>
  orders.filter((order) => {
    const statusMatches = orderFilter.value === 'TÜMÜ' || order.status === orderFilter.value
    const query = orderSearch.value.trim().toLocaleLowerCase('tr-TR')
    const searchMatches = !query || `${order.id} ${order.date} ${order.summary}`.toLocaleLowerCase('tr-TR').includes(query)
    return statusMatches && searchMatches
  })
)

const addList = () => {
  const name = listName.value.trim()
  if (!name) return
  personalLists.value.push({ id: Date.now(), name, productIds: [] })
  listName.value = ''
}

const openAddressModal = (address?: Address) => {
  editingAddressId.value = address?.id ?? null
  addressForm.title = address?.title ?? ''
  addressForm.recipient = address?.recipient ?? ''
  addressForm.address = address?.address ?? ''
  addressForm.district = address?.district ?? ''
  addressForm.city = address?.city ?? ''
  addressForm.country = address?.country ?? 'Türkiye'
  addressForm.phone = address?.phone ?? ''
  addressModal.value = true
}

const saveAddress = () => {
  if (!addressForm.title.trim() || !addressForm.recipient.trim() || !addressForm.address.trim()) return
  if (editingAddressId.value) {
    const address = addresses.value.find((item) => item.id === editingAddressId.value)
    if (address) Object.assign(address, { ...addressForm })
  } else {
    addresses.value.push({ id: Date.now(), ...addressForm })
  }
  addressModal.value = false
  editingAddressId.value = null
}

const removeAddress = (id: number) => {
  addresses.value = addresses.value.filter((address) => address.id !== id)
}

const removeList = (id: number) => {
  personalLists.value = personalLists.value.filter((list) => list.id !== id)
  listMenu.value = null
}

const renameList = (id: number) => {
  const list = personalLists.value.find((item) => item.id === id)
  if (!list) return
  const name = window.prompt('Liste adını girin', list.name)
  if (name?.trim()) list.name = name.trim()
  listMenu.value = null
}

const addProductToList = (listId: number, productId: number) => {
  const list = personalLists.value.find((item) => item.id === listId)
  if (!list) return
  if (!list.productIds.includes(productId)) list.productIds.push(productId)
  listAddingProduct.value = null
}

const sidebarItems: AccountTab[] = ['Siparişlerim', 'Hesap Bilgilerim', 'Adreslerim', 'Favorilerim', 'Kuponlarım']
</script>

<template>
  <section class="account-page">
    <aside class="account-sidebar">
      <h1>Merhaba Hilal</h1>
      <nav>
        <button v-for="item in sidebarItems" :key="item" :class="{ active: activeTab === item }" @click="activeTab = item">
          <span class="account-icon">{{ item === 'Siparişlerim' ? '▤' : item === 'Hesap Bilgilerim' ? '♙' : item === 'Adreslerim' ? '⌂' : item === 'Favorilerim' ? '♡' : '%' }}</span>
          {{ item }}
        </button>
        <div class="account-sidebar__divider" />
        <button @click="activeTab = 'Hesap Bilgilerim'"><span class="account-icon">⌘</span>Şifre Değiştir</button>
        <button><span class="account-icon">↪</span>Çıkış Yap</button>
      </nav>
    </aside>

    <div class="account-content">
      <section v-if="activeTab === 'Siparişlerim'">
        <div v-if="!selectedOrder">
          <div class="account-heading">
            <h2>SİPARİŞLERİM</h2>
            <select v-model="orderDateFilter" aria-label="Sipariş tarih filtresi">
              <option>Tüm Siparişler</option>
              <option>Son 30 Gün</option>
              <option>Son 6 Ay</option>
            </select>
          </div>
          <label class="account-search">
            <input v-model="orderSearch" placeholder="Sipariş Ara">
            <span>⌕</span>
          </label>
          <div class="order-status-tabs">
            <button v-for="filter in ['TÜMÜ', 'DEVAM EDENLER', 'TESLİM EDİLENLER', 'İADELER', 'İPTALLER'] as OrderFilter[]" :key="filter" :class="{ active: orderFilter === filter }" @click="orderFilter = filter">{{ filter }}</button>
          </div>
          <p class="account-count">Gösterilen {{ filteredOrders.length }} - Toplam: {{ filteredOrders.length }}</p>

          <article v-for="order in filteredOrders" :key="order.id" class="order-card">
            <div class="order-card__top">
              <div><small>Sipariş Tarihi</small><b>{{ order.date }}</b></div>
              <div><small>Toplam</small><b>{{ order.total }}</b></div>
              <div><small>Sipariş Numarası</small><b>{{ order.id }}</b></div>
              <div><small>Sipariş Özeti</small><b>{{ order.summary }}</b></div>
              <button @click="selectedOrder = order">Sipariş Detayını Görüntüle &gt;</button>
            </div>
            <div class="order-card__products">
              <div v-for="product in order.products" :key="product.code">
                <img :src="product.image" :alt="product.name">
                <span>{{ product.status }}</span>
              </div>
            </div>
          </article>
        </div>

        <div v-else class="order-detail">
          <button class="order-detail__back" @click="selectedOrder = null">← SİPARİŞ DETAYI</button>
          <div class="order-detail__summary">
            <div><small>Sipariş Numarası</small><b>{{ selectedOrder.id }}</b></div>
            <div><small>Sipariş Tarihi</small><b>{{ selectedOrder.date }}</b></div>
            <div><small>Sipariş Özeti</small><b>{{ selectedOrder.summary }}</b></div>
            <div><small>Alıcı</small><b>Hilal Aslan</b></div>
            <div><small>Toplam</small><b>{{ selectedOrder.total }}</b></div>
          </div>
          <div class="order-detail__payment">
            <div>
              <h3>ÖDEME BİLGİLERİ</h3>
              <p>Ödeme Yöntemi: Kredi Kartı</p>
              <p>Kart Numarası: **** **** **** 7726</p>
              <p>Taksit: Tek Çekim</p>
              <button>Faturayı Göster</button>
              <button>Kargo Takibi</button>
            </div>
            <strong>TOPLAM TUTAR: {{ selectedOrder.total }}</strong>
          </div>
          <article v-for="product in selectedOrder.products" :key="product.code" class="order-detail__product">
            <img :src="product.image" :alt="product.name">
            <div><h3>{{ product.name }}</h3><p>{{ product.status }}</p><p>Adet: {{ product.quantity }}</p><p>Ürün Kodu: {{ product.code }}</p></div>
            <div><b>{{ product.price }}</b><p>Teslim Tarihi: {{ product.deliveryDate }}</p></div>
          </article>
        </div>
      </section>

      <section v-else-if="activeTab === 'Hesap Bilgilerim'" class="account-form">
        <h2>HESAP BİLGİLERİM</h2>
        <form @submit.prevent>
          <div class="account-form__row">
            <label>Ad*<input value="Hilal"></label>
            <label>Soyad*<input value="Aslan"></label>
          </div>
          <label>E-posta*<input value="hilal@example.com" disabled><small>E-posta adresi bilgisi değiştirilemez.</small></label>
          <label>Telefon Numaranız<div class="phone-field"><span>🇹🇷 +90</span><input value="555 000 00 00"></div></label>
          <div class="account-form__row">
            <label>Doğum Tarihi<input placeholder="GG.AA.YYYY"></label>
            <label>Cinsiyet<select><option>Belirtmek İstemiyorum</option><option>Kadın</option><option>Erkek</option></select></label>
          </div>
          <fieldset>
            <legend>İletişim Kanalı</legend>
            <label><input type="checkbox"> SMS ile pazarlama mesajları almayı kabul ediyorum.</label>
            <label><input type="checkbox" checked> E-posta ile pazarlama mesajları almayı kabul ediyorum.</label>
            <label><input type="checkbox"> Kampanya ve duyurularla ilgili telefon araması almak istiyorum.</label>
          </fieldset>
          <button class="account-form__submit">GÜNCELLE</button>
        </form>
        <div class="account-management">
          <h3>⚙ HESAP YÖNETİMİ</h3>
          <button>HESABIMI SİL</button>
        </div>
      </section>

      <section v-else-if="activeTab === 'Adreslerim'">
        <h2>ADRESLERİM</h2>
        <div class="address-grid">
          <button class="address-add" @click="openAddressModal()">+<span>Yeni Adres Ekle</span></button>
          <article v-for="address in addresses" :key="address.id" class="address-card">
            <span v-if="address.default" class="address-default">Varsayılan Adres</span>
            <h3>{{ address.title }}</h3>
            <p><b>{{ address.recipient }}</b></p>
            <p>{{ address.address }}<br>{{ address.district }}/{{ address.city }}<br>{{ address.country }}<br>{{ address.phone }}</p>
            <div><button @click="removeAddress(address.id)">Sil</button><button @click="openAddressModal(address)">Adresi Güncelle</button></div>
          </article>
        </div>
        <div v-if="addressModal" class="address-modal" @click.self="addressModal = false">
          <div>
            <button class="address-modal__close" @click="addressModal = false">×</button>
            <h2>{{ editingAddressId ? 'Adresi Güncelle' : 'Yeni Adres Ekle' }}</h2>
            <input v-model="addressForm.title" placeholder="Adres Başlığı">
            <input v-model="addressForm.recipient" placeholder="Ad Soyad">
            <input v-model="addressForm.address" placeholder="Açık Adres">
            <input v-model="addressForm.district" placeholder="İlçe">
            <input v-model="addressForm.city" placeholder="İl">
            <input v-model="addressForm.phone" placeholder="Telefon">
            <button @click="saveAddress">KAYDET</button>
          </div>
        </div>
      </section>

      <section v-else-if="activeTab === 'Favorilerim'">
        <h2>FAVORİLERİM</h2>
        <div class="favorite-tabs">
          <button :class="{ active: activeFavoriteTab === 'TÜMÜNÜ GÖR' }" @click="activeFavoriteTab = 'TÜMÜNÜ GÖR'">TÜMÜNÜ GÖR</button>
          <button :class="{ active: activeFavoriteTab === 'LİSTELERİM' }" @click="activeFavoriteTab = 'LİSTELERİM'">LİSTELERİM</button>
        </div>
        <div v-if="activeFavoriteTab === 'TÜMÜNÜ GÖR'" class="favorite-grid">
          <article v-for="product in favoriteProducts" :key="product.id">
            <button class="favorite-remove" aria-label="Favoriden çıkar">♥</button>
            <img :src="product.image" :alt="product.name">
            <h3>{{ product.name }}</h3>
            <p>{{ product.color }}</p>
            <b>{{ product.price }}</b>
            <button class="favorite-add">Sepete Ekle</button>
            <button class="favorite-list-add" @click="listAddingProduct = product.id">Listeye ekle</button>
          </article>
        </div>
        <div v-else class="personal-lists">
          <div class="personal-lists__add">
            <input v-model="listName" placeholder="Liste adı (ör. Şal)">
            <button @click="addList">+ LİSTE EKLE</button>
          </div>
          <article v-for="list in personalLists" :key="list.id">
            <div><h3>{{ list.name }}</h3><p>{{ list.productIds.length }} ürün</p></div>
            <button @click="listMenu = listMenu === list.id ? null : list.id">⋮</button>
            <div v-if="listMenu === list.id" class="personal-list-menu">
              <button @click="renameList(list.id)">Yeniden Adlandır</button>
              <button @click="removeList(list.id)">Sil</button>
            </div>
          </article>
        </div>
        <div v-if="listAddingProduct" class="list-product-modal" @click.self="listAddingProduct = null">
          <div>
            <h3>Liste Seçin</h3>
            <button v-for="list in personalLists" :key="list.id" @click="addProductToList(list.id, listAddingProduct!)">{{ list.name }}</button>
          </div>
        </div>
      </section>

      <section v-else-if="activeTab === 'Kuponlarım'" class="coupon-empty">
        <h2>KUPONLARIM</h2>
        <div>
          <span>%</span>
          <h3>İndirim Kuponu Bulunamadı</h3>
          <p>Hesabınıza tanımlanmış indirim kuponu bulunamadı.</p>
          <NuxtLink to="/">ALIŞVERİŞE BAŞLA</NuxtLink>
        </div>
      </section>
    </div>
  </section>
</template>
