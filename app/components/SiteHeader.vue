<script setup lang="ts">
import MegaMenu from './organisms/MegaMenu.vue'

interface DrawerItem {
  label: string
  to: string
  image?: string
  isNew?: boolean
}

interface DrawerSubgroup {
  key: string
  label: string
  to: string
  type: 'round' | 'text'
  items: DrawerItem[]
}

interface DrawerSection {
  key: string
  label: string
  to: string
  image: string
  direct?: boolean
  listType?: 'round' | 'text'
  items?: DrawerItem[]
  subgroups?: DrawerSubgroup[]
  feature?: {
    label: string
    image: string
    to: string
    allLabel?: string
    allTo?: string
  }
}

const cart = useCartStore()
const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
const searchOpen = ref(false)
const search = ref('')
const selectedSection = ref<string | null>(null)
const selectedSubgroup = ref<string | null>(null)
const activeMega = ref<string | null>(null)
const isScrolled = ref(false)
const headerTheme = useState<'light' | 'dark'>('home-header-theme', () => 'light')
const isHome = computed(() => route.path === '/')
const transparent = computed(() => isHome.value && !isScrolled.value)
let megaCloseTimer: ReturnType<typeof setTimeout> | undefined
const placeholderIndex = ref(0)
const placeholders = ['Ara: Eşarp', 'Ara: Bone', 'Ara: Bandana', 'Ara: İğne', 'Ara: Şal'] as const
const placeholder = computed(() => placeholders[placeholderIndex.value])
let placeholderTimer: ReturnType<typeof setInterval> | undefined

const roundImage = (name: string) => `/images/products/${name}.jpg`

const drawerSections: DrawerSection[] = [
  {
    key: 'yeni',
    label: 'YENİ',
    to: '/kategori/yeni',
    image: roundImage('premium-rami-viskon-sal-siyah'),
    listType: 'round',
    items: [
      { label: 'Premium Rami Viskon Şal Koleksiyonu', to: '/kategori/premium-rami-viskon-sal', image: roundImage('premium-rami-viskon-sal-siyah'), isNew: true },
      { label: 'Rami Essentials Şal Koleksiyonu', to: '/kategori/rami-essentials-sal', image: roundImage('shadow-dye-desen-rami-sal-siyah'), isNew: true },
      { label: 'All Day Comfort Eşarp Koleksiyonu', to: '/kategori/all-day-comfort-esarp', image: roundImage('pamuk-ipek-esarp-duman'), isNew: true }
    ],
    feature: {
      label: 'YENİ',
      image: roundImage('premium-rami-viskon-sal-siyah'),
      to: '/kategori/yeni',
      allLabel: 'TÜM YENİ MODELLER',
      allTo: '/kategori/yeni'
    }
  },
  {
    key: 'sal',
    label: 'ŞAL',
    to: '/kategori/sal',
    image: roundImage('bambu-sal-gumus'),
    subgroups: [
      {
        key: 'duz-sallar',
        label: 'DÜZ ŞALLAR',
        to: '/kategori/duz-sallar',
        type: 'text',
        items: [
          { label: 'Athletic Hijab', to: '/kategori/athletic-hijab' },
          { label: 'Bambu Şal', to: '/kategori/bambu-sal' },
          { label: 'Bambu Penye Şal', to: '/kategori/bambu-penye-sal' },
          { label: 'Bürümcük Şal', to: '/kategori/burumcuk-sal' },
          { label: 'Dubai Premium Şal', to: '/kategori/dubai-premium-sal' },
          { label: 'Işıltılı Vual Şal', to: '/kategori/highlighted-sal' },
          { label: 'İpeksi Elegance Şal', to: '/kategori/ipeksi-elegance-sal' },
          { label: 'İnce Pamuk Vual Şal', to: '/kategori/pamuk-vual-sal' },
          { label: 'Janjanlı Şal', to: '/kategori/janjanli-sal' },
          { label: 'Kaşmir Dokulu Şal', to: '/kategori/kasmir-dokulu-sal' },
          { label: 'Modal Damalı Şal', to: '/kategori/modal-damali-sal' },
          { label: 'Modal Degrade Şal', to: '/kategori/modal-degrade-sal' },
          { label: 'Modal Krinkıl Şal', to: '/kategori/modal-krinkil-sal' },
          { label: 'Nori İpeksi Jakarlı Şal', to: '/kategori/nori-ipek-jakarli-sal' },
          { label: 'Pamuk Crash Şal', to: '/kategori/pamuk-crash-sal' },
          { label: 'Pamuklu Keten Şal', to: '/kategori/pamuklu-keten-sal' },
          { label: 'Penye Şal', to: '/kategori/penye-sal' },
          { label: 'Premium Rami Viskon Şal', to: '/kategori/premium-rami-viskon-sal', isNew: true },
          { label: 'Premium Yünlü Şal', to: '/kategori/premium-yunlu-sal' },
          { label: 'Rami Şal', to: '/kategori/rami-sal' },
          { label: 'Soft Viskon Şal', to: '/kategori/soft-viskon-sal' },
          { label: 'Vual Crash Şal', to: '/kategori/vual-crash-sal' }
        ]
      },
      {
        key: 'desenli-sallar',
        label: 'DESENLİ ŞALLAR',
        to: '/kategori/desenli-sallar',
        type: 'round',
        items: [
          { label: 'Rami Essentials Şal', to: '/kategori/rami-essentials-sal', image: roundImage('shadow-dye-desen-rami-sal-siyah'), isNew: true },
          { label: 'Rami Essentials-Summer Edition Şal', to: '/kategori/summer-edition-sal', image: roundImage('summer-blossoms-desen-rami-viskon-sal-ekru') },
          { label: 'Ethnic Glow Şal', to: '/kategori/ethnic-glow-sal', image: roundImage('deia-desen-rami-sal-bej') },
          { label: 'Harmony Of Culture Şal', to: '/kategori/harmony-of-culture-sal', image: roundImage('cowhide-print-desen-rami-sal-siyah') },
          { label: 'Dark Romance Şal', to: '/kategori/dark-romance-sal', image: roundImage('deia-desen-rami-sal-bej') },
          { label: 'Pamuk Floş Jakarlı Şal', to: '/kategori/pamuk-flos-jakarli-sal', image: roundImage('nara-pamuk-flos-jakarli-sal-bordo') },
          { label: 'Desenli Rami Şal', to: '/kategori/desenli-rami-sal', image: roundImage('simple-forms-desen-rami-sal-koyu-kahve') },
          { label: 'Bohemian Breeze Şal', to: '/kategori/bohemian-breeze-sal', image: roundImage('soft-daisy-desen-rami-sal-lacivert') },
          { label: 'Floral Essence Şal', to: '/kategori/floral-essence-sal', image: roundImage('art-in-flora-desen-rami-viskon-sal-deniz-kopugu') }
        ]
      },
      {
        key: 'ozel-gun-sal',
        label: 'ÖZEL GÜN ŞAL',
        to: '/kategori/ozel-gun-sal',
        type: 'round',
        items: [
          { label: 'Işıltılı Vual Şal', to: '/kategori/highlighted-sal', image: roundImage('isiltili-vual-sal-toprak') },
          { label: 'İpeksi Elegance Şal', to: '/kategori/ipeksi-elegance-sal', image: roundImage('ipeksi-elegance-sal-tas') },
          { label: 'Janjanlı Şal', to: '/kategori/janjanli-sal', image: roundImage('janjanli-sal-acik-gri') },
          { label: 'Strass Taşlı İpeksi Şal', to: '/kategori/strass-tasli-ipeksi-sal', image: roundImage('ipeksi-elegance-sal-leylak') }
        ]
      }
    ]
  },
  {
    key: 'esarp',
    label: 'EŞARP',
    to: '/kategori/esarp',
    image: roundImage('pamuk-ipek-esarp-duman'),
    subgroups: [
      {
        key: 'duz-esarp',
        label: 'DÜZ EŞARP',
        to: '/kategori/duz-esarp',
        type: 'round',
        items: [
          { label: 'Pamuk Keten Eşarp', to: '/kategori/pamuk-keten-esarp', image: roundImage('pamuk-keten-esarp-gumus') },
          { label: 'Pure Viscose Düz Eşarp', to: '/kategori/pure-viscose-duz-esarp', image: roundImage('pamuk-ipek-esarp-gok-mavi') },
          { label: 'Pamuk İpek Eşarp', to: '/kategori/pamuk-ipek-esarp', image: roundImage('pamuk-ipek-esarp-duman') }
        ]
      },
      {
        key: 'desenli-esarp',
        label: 'DESENLİ EŞARP',
        to: '/kategori/desenli-esarp',
        type: 'text',
        items: [
          { label: 'All Day Comfort Eşarp', to: '/kategori/all-day-comfort-esarp', isNew: true },
          { label: 'The Abstract Journey Eşarp', to: '/kategori/the-abstract-journey-esarp' },
          { label: 'Letters Of Pure Love Eşarp', to: '/kategori/letters-of-pure-love-esarp' },
          { label: 'Pure Viscose Desenli Eşarp', to: '/kategori/pure-viscose-desenli-esarp' },
          { label: 'Bohemian Breeze Eşarp', to: '/kategori/bohemian-breeze-esarp' }
        ]
      }
    ],
    feature: { label: 'EŞARP', image: roundImage('pamuk-ipek-esarp-duman'), to: '/kategori/esarp' }
  },
  {
    key: 'aksesuar',
    label: 'AKSESUAR',
    to: '/kategori/aksesuar',
    image: roundImage('pamuklu-ic-tulbent-siyah'),
    listType: 'round',
    items: [
      { label: 'Bandana', to: '/kategori/bandana', image: roundImage('silikonlu-kaydirmaz-bandana-siyah') },
      { label: 'Bone', to: '/kategori/bone', image: roundImage('pamuklu-ic-tulbent-siyah') },
      { label: 'İç Tülbent & Topuz Tokası', to: '/kategori/pamuklu-ic-tulbent', image: roundImage('pamuklu-ic-tulbent-beyaz') },
      { label: 'İğne & Mıknatıs', to: '/kategori/igne-miknatis', image: roundImage('pamuklu-ic-tulbent-siyah') }
    ],
    feature: { label: 'AKSESUAR', image: roundImage('pamuklu-ic-tulbent-siyah'), to: '/kategori/aksesuar' }
  },
  {
    key: 'giyim',
    label: 'GİYİM',
    to: '/kategori/giyim',
    image: roundImage('sifir-kol-bambu-body-badem'),
    listType: 'round',
    items: [
      { label: 'Sıfır Kol Bambu Body', to: '/kategori/sifir-kol-bambu-body', image: roundImage('sifir-kol-bambu-body-badem') },
      { label: 'Uzun Kol Bambu Body', to: '/kategori/uzun-kol-bambu-body', image: roundImage('uzun-kol-bambu-body-siyah') }
    ],
    feature: { label: 'GİYİM', image: roundImage('sifir-kol-bambu-body-badem'), to: '/kategori/giyim' }
  },
  {
    key: 'koleksiyonlar',
    label: 'KOLEKSİYONLAR',
    to: '/kategori/koleksiyonlar',
    image: roundImage('shadow-dye-desen-rami-sal-siyah'),
    direct: true
  }
]

const currentSection = computed(() => drawerSections.find((section) => section.key === selectedSection.value))
const currentSubgroup = computed(() => currentSection.value?.subgroups?.find((subgroup) => subgroup.key === selectedSubgroup.value))
const currentItems = computed(() => currentSubgroup.value?.items ?? currentSection.value?.items ?? [])
const currentListType = computed(() => currentSubgroup.value?.type ?? currentSection.value?.listType ?? 'text')
const currentBackLabel = computed(() => currentSubgroup.value?.label ?? currentSection.value?.label ?? '')
const currentAllRoute = computed(() => currentSubgroup.value?.to ?? currentSection.value?.to ?? '/')

const openMenu = () => {
  selectedSection.value = null
  selectedSubgroup.value = null
  menuOpen.value = true
}

const closeMenu = () => {
  menuOpen.value = false
  selectedSection.value = null
  selectedSubgroup.value = null
}

const openSection = (section: DrawerSection) => {
  if (section.direct) {
    router.push(section.to)
    closeMenu()
    return
  }
  selectedSection.value = section.key
  selectedSubgroup.value = null
}

const openSubgroup = (subgroup: DrawerSubgroup) => {
  selectedSubgroup.value = subgroup.key
}

const goBack = () => {
  if (selectedSubgroup.value) selectedSubgroup.value = null
  else selectedSection.value = null
}

const submitSearch = () => {
  const query = search.value.trim()
  if (query) router.push({ path: '/kategori/tumu', query: { q: query } })
}

const updateScroll = () => {
  isScrolled.value = window.scrollY > 36
}

const openMega = (menu: string) => {
  if (megaCloseTimer) clearTimeout(megaCloseTimer)
  activeMega.value = menu
}

const keepMega = () => {
  if (megaCloseTimer) clearTimeout(megaCloseTimer)
}

const scheduleMegaClose = () => {
  if (megaCloseTimer) clearTimeout(megaCloseTimer)
  megaCloseTimer = setTimeout(() => {
    activeMega.value = null
  }, 300)
}

const closeMega = () => {
  if (megaCloseTimer) clearTimeout(megaCloseTimer)
  activeMega.value = null
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(() => route.fullPath, closeMenu)
watch(() => route.fullPath, closeMega)

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
  placeholderTimer = setInterval(() => {
    placeholderIndex.value = (placeholderIndex.value + 1) % placeholders.length
  }, 2000)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  if (megaCloseTimer) clearTimeout(megaCloseTimer)
  if (placeholderTimer) clearInterval(placeholderTimer)
  document.body.style.overflow = ''
})
</script>

<template>
  <header :class="['site-header', { transparent, 'theme-dark': headerTheme === 'dark' }]">
    <div class="header-main">
      <button class="menu-toggle" aria-label="Menüyü aç" @click="openMenu">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <nav class="desktop-nav" aria-label="Ana menü">
        <div @mouseenter="openMega('yeni')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/yeni">Yeni</NuxtLink></div>
        <div @mouseenter="openMega('sal')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/sal">Şal</NuxtLink></div>
        <div @mouseenter="openMega('esarp')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/esarp">Eşarp</NuxtLink></div>
        <div @mouseenter="openMega('aksesuar')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/aksesuar">Aksesuar</NuxtLink></div>
        <div @mouseenter="openMega('giyim')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/giyim">Giyim</NuxtLink></div>
        <div @mouseenter="openMega('koleksiyonlar')" @mouseleave="scheduleMegaClose"><NuxtLink to="/kategori/koleksiyonlar">Koleksiyonlar</NuxtLink></div>
        <NuxtLink to="/kategori/outlet">Outlet</NuxtLink>
      </nav>
      <NuxtLink to="/" class="logo">FRESH <span>SCARFS</span></NuxtLink>
      <form class="desktop-search" @submit.prevent="submitSearch">
        <input v-model="search" type="search" :placeholder="placeholder">
        <button aria-label="Ara">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
        </button>
      </form>

      <MegaMenu
        v-if="activeMega"
        :active-menu="activeMega"
        @keep-open="keepMega"
        @close="scheduleMegaClose"
      />
      <div class="header-icons">
        <NuxtLink to="/favorilerim" aria-label="Favorilerim">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>
        </NuxtLink>
        <NuxtLink to="/hesap" aria-label="Hesabım">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>
        </NuxtLink>
        <button aria-label="Sepet" @click="cart.open = true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" /><circle cx="10" cy="20" r=".8" /><circle cx="18" cy="20" r=".8" /></svg>
          <span v-if="cart.count" class="cart-count">{{ cart.count }}</span>
        </button>
      </div>
    </div>

    <form v-if="searchOpen" class="header-search" @submit.prevent="submitSearch">
      <input v-model="search" type="search" placeholder="Ürün, kategori veya marka ara" autofocus>
      <button>ARA</button>
    </form>

    <div v-if="menuOpen" class="menu-drawer" role="dialog" aria-modal="true" aria-label="Ana Menü">
      <div class="drawer-top">
        <NuxtLink to="/" class="logo" @click="closeMenu">FRESH <span>SCARFS</span></NuxtLink>
        <button class="drawer-close" aria-label="Menüyü kapat" @click="closeMenu">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>

      <div v-if="!selectedSection" class="drawer-categories">
        <button v-for="section in drawerSections" :key="section.key" class="drawer-category" @click="openSection(section)">
          <span>{{ section.label }}</span>
          <img :src="section.image" :alt="section.label">
        </button>
        <NuxtLink to="/kategori/outlet" class="drawer-outlet" @click="closeMenu">OUTLET</NuxtLink>
      </div>

      <div v-else class="drawer-content">
        <div class="drawer-back-row">
          <button class="drawer-back" @click="goBack">&lt; {{ currentBackLabel }}</button>
          <NuxtLink :to="currentAllRoute" @click="closeMenu">TÜMÜNÜ GÖR &gt;</NuxtLink>
        </div>

        <div v-if="currentSubgroup" :class="['drawer-list', `drawer-list--${currentListType}`]">
          <NuxtLink v-for="item in currentItems" :key="item.label" :to="item.to" @click="closeMenu">
            <img v-if="currentListType === 'round'" :src="item.image" :alt="item.label">
            <span>{{ item.label }}<b v-if="item.isNew" class="new-badge">YENİ</b></span>
          </NuxtLink>
        </div>

        <div v-else-if="currentSection?.subgroups" class="drawer-subheaders">
          <button v-for="subgroup in currentSection.subgroups" :key="subgroup.key" @click="openSubgroup(subgroup)">
            <span>{{ subgroup.label }}</span><b>&gt;</b>
          </button>
        </div>

        <div v-else :class="['drawer-list', `drawer-list--${currentListType}`]">
          <NuxtLink v-for="item in currentItems" :key="item.label" :to="item.to" @click="closeMenu">
            <img v-if="currentListType === 'round'" :src="item.image" :alt="item.label">
            <span>{{ item.label }}<b v-if="item.isNew" class="new-badge">YENİ</b></span>
          </NuxtLink>
        </div>

        <NuxtLink v-if="currentSection?.feature && !selectedSubgroup" :to="currentSection.feature.to" class="drawer-feature" @click="closeMenu">
          <img :src="currentSection.feature.image" :alt="currentSection.feature.label">
          <span>{{ currentSection.feature.label }}</span>
        </NuxtLink>
        <NuxtLink v-if="currentSection?.feature?.allLabel && !selectedSubgroup" :to="currentSection.feature.allTo" class="drawer-feature-all" @click="closeMenu">
          {{ currentSection.feature.allLabel }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
