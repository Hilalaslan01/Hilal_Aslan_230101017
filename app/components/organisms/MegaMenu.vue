<script setup lang="ts">
interface MegaMenuItem {
  label: string
  to: string
  image?: string
  isNew?: boolean
}

interface MegaMenuGroup {
  title: string
  titleSpacer?: boolean
  items: MegaMenuItem[]
  allTo?: string
  allLabel?: string
}

interface MegaMenuFeature {
  title: string
  image: string
  to: string
  allTo?: string
  allLabel?: string
}

interface MegaMenuContent {
  width: 'yeni' | 'sal' | 'esarp' | 'aksesuar' | 'giyim' | 'koleksiyonlar'
  groups: MegaMenuGroup[]
  feature?: MegaMenuFeature
  footerLink?: { label: string; to: string }
}

type MenuKey = MegaMenuContent['width']

const props = defineProps<{ activeMenu: string | null }>()
const emit = defineEmits<{ (event: 'keep-open'): void; (event: 'close'): void }>()

const image = (name: string) => `/images/products/${name}.jpg`

const menuData: Record<MenuKey, MegaMenuContent> = {
  yeni: {
    width: 'yeni',
    groups: [{
      title: '',
      items: [
        { label: 'Premium Rami Viskon Şal Koleksiyonu', to: '/kategori/premium-rami-viskon-sal', image: image('premium-rami-viskon-sal-siyah'), isNew: true },
        { label: 'Rami Essentials Şal Koleksiyonu', to: '/kategori/rami-essentials-sal', image: image('shadow-dye-desen-rami-sal-siyah'), isNew: true },
        { label: 'All Day Comfort Eşarp Koleksiyonu', to: '/kategori/all-day-comfort-esarp', image: image('pamuk-ipek-esarp-duman'), isNew: true }
      ]
    }],
    footerLink: { label: 'ŞAL KOLEKSİYONU', to: '/kategori/sal' },
    feature: {
      title: 'YENİ',
      image: image('premium-rami-viskon-sal-siyah'),
      to: '/kategori/yeni',
      allTo: '/kategori/yeni',
      allLabel: 'TÜM YENİ MODELLER'
    }
  },
  sal: {
    width: 'sal',
    groups: [
      {
        title: '',
        titleSpacer: true,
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
          { label: 'Modal Degrade Şal', to: '/kategori/modal-degrade-sal' }
        ]
      },
      {
        title: 'DÜZ ŞALLAR',
        items: [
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
        title: 'DESENLİ ŞALLAR',
        items: [
          { label: 'Rami Essentials Şal', to: '/kategori/rami-essentials-sal', image: image('shadow-dye-desen-rami-sal-siyah'), isNew: true },
          { label: 'Rami Essentials-Summer Edition Şal', to: '/kategori/summer-edition-sal', image: image('summer-blossoms-desen-rami-viskon-sal-ekru') },
          { label: 'Ethnic Glow Şal', to: '/kategori/ethnic-glow-sal', image: image('deia-desen-rami-sal-bej') },
          { label: 'Harmony Of Culture Şal', to: '/kategori/harmony-of-culture-sal', image: image('cowhide-print-desen-rami-sal-siyah') },
          { label: 'Dark Romance Şal', to: '/kategori/dark-romance-sal', image: image('deia-desen-rami-sal-bej') },
          { label: 'Pamuk Floş Jakarlı Şal', to: '/kategori/pamuk-flos-jakarli-sal', image: image('nara-pamuk-flos-jakarli-sal-bordo') },
          { label: 'Desenli Rami Şal', to: '/kategori/desenli-rami-sal', image: image('simple-forms-desen-rami-sal-koyu-kahve') },
          { label: 'Bohemian Breeze Şal', to: '/kategori/bohemian-breeze-sal', image: image('soft-daisy-desen-rami-sal-lacivert') },
          { label: 'Floral Essence Şal', to: '/kategori/floral-essence-sal', image: image('art-in-flora-desen-rami-viskon-sal-deniz-kopugu') },
          { label: 'Desenli Vual Şal', to: '/kategori/desenli-vual-sal', image: image('bambu-penye-sal-gece-mavisi') }
        ]
      },
      {
        title: 'ÖZEL GÜN ŞAL',
        items: [
          { label: 'Işıltılı Vual Şal', to: '/kategori/highlighted-sal', image: image('isiltili-vual-sal-toprak') },
          { label: 'İpeksi Elegance Şal', to: '/kategori/ipeksi-elegance-sal', image: image('ipeksi-elegance-sal-tas') },
          { label: 'Janjanlı Şal', to: '/kategori/janjanli-sal', image: image('bambu-penye-sal-vintage-rose') },
          { label: 'Strass Taşlı İpeksi Şal', to: '/kategori/strass-tasli-ipeksi-sal', image: image('ipeksi-elegance-sal-leylak') }
        ]
      }
    ],
    footerLink: { label: 'TÜMÜNÜ GÖR', to: '/kategori/sal' }
  },
  esarp: {
    width: 'esarp',
    groups: [
      {
        title: 'DÜZ EŞARP',
        items: [
          { label: 'Pamuk Keten Eşarp', to: '/kategori/pamuk-keten-esarp', image: image('pamuk-keten-esarp-gumus') },
          { label: 'Pure Viscose Düz Eşarp', to: '/kategori/pure-viscose-duz-esarp', image: image('pamuk-ipek-esarp-gok-mavi') },
          { label: 'Pamuk İpek Eşarp', to: '/kategori/pamuk-ipek-esarp', image: image('pamuk-ipek-esarp-duman') }
        ],
        allTo: '/kategori/esarp',
        allLabel: 'TÜMÜNÜ GÖR'
      },
      {
        title: 'DESENLİ EŞARP',
        items: [
          { label: 'All Day Comfort Eşarp', to: '/kategori/all-day-comfort-esarp', isNew: true },
          { label: 'The Abstract Journey Eşarp', to: '/kategori/the-abstract-journey-esarp' },
          { label: 'Letters Of Pure Love Eşarp', to: '/kategori/letters-of-pure-love-esarp' },
          { label: 'Pure Viscose Desenli Eşarp', to: '/kategori/pure-viscose-desenli-esarp' },
          { label: 'Bohemian Breeze Eşarp', to: '/kategori/bohemian-breeze-esarp' }
        ]
      }
    ],
    feature: { title: 'EŞARP', image: image('pamuk-ipek-esarp-duman'), to: '/kategori/esarp' }
  },
  aksesuar: {
    width: 'aksesuar',
    groups: [{
      title: 'AKSESUARLAR',
      items: [
        { label: 'Bandana', to: '/kategori/bandana', image: image('silikonlu-kaydirmaz-bandana-siyah') },
        { label: 'Bone', to: '/kategori/bone', image: image('pamuklu-ic-tulbent-siyah') },
        { label: 'İç Tülbent & Topuz Tokası', to: '/kategori/pamuklu-ic-tulbent', image: image('pamuklu-ic-tulbent-beyaz') },
        { label: 'İğne & Mıknatıs', to: '/kategori/igne-miknatis', image: image('pamuklu-ic-tulbent-siyah') }
      ]
    }],
    feature: { title: 'AKSESUAR', image: image('pamuklu-ic-tulbent-siyah'), to: '/kategori/aksesuar' }
  },
  giyim: {
    width: 'giyim',
    groups: [{
      title: 'BODYLER',
      items: [
        { label: 'Sıfır Kol Bambu Body', to: '/kategori/sifir-kol-bambu-body', image: image('sifir-kol-bambu-body-badem') },
        { label: 'Uzun Kol Bambu Body', to: '/kategori/uzun-kol-bambu-body', image: image('uzun-kol-bambu-body-siyah') }
      ]
    }],
    feature: { title: 'GİYİM', image: image('sifir-kol-bambu-body-badem'), to: '/kategori/giyim' }
  },
  koleksiyonlar: {
    width: 'koleksiyonlar',
    groups: [{
      title: '',
      items: [
        { label: 'Premium Rami Viskon Şal Koleksiyonu', to: '/kategori/premium-rami-viskon-sal', isNew: true },
        { label: 'Rami Essentials Şal Koleksiyonu', to: '/kategori/rami-essentials-sal', isNew: true },
        { label: 'All Day Comfort Eşarp Koleksiyonu', to: '/kategori/all-day-comfort-esarp', isNew: true },
        { label: 'The Abstract Journey Eşarp Koleksiyonu', to: '/kategori/the-abstract-journey-esarp' },
        { label: 'Highlighted Şal Koleksiyonu', to: '/kategori/highlighted-sal' },
        { label: 'Natural Blend Pamuk Keten Eşarp Koleksiyonu', to: '/kategori/natural-blend-pamuk-keten-esarp' },
        { label: 'Summer Edition Şal Koleksiyonu', to: '/kategori/summer-edition-sal' },
        { label: 'Dubai Premium Şal Koleksiyonu', to: '/kategori/dubai-premium-sal' },
        { label: 'Ethnic Glow Şal Koleksiyonu', to: '/kategori/ethnic-glow-sal' },
        { label: 'The Spring Palette Şal Koleksiyonu', to: '/kategori/the-spring-palette-sal' },
        { label: 'Dark Romance Şal Koleksiyonu', to: '/kategori/dark-romance-sal' },
        { label: 'Letters Of Pure Love Eşarp Koleksiyonu', to: '/kategori/letters-of-pure-love-esarp' },
        { label: 'Pamuk Floş Jakarlı Şal Koleksiyonu', to: '/kategori/pamuk-flos-jakarli-sal' },
        { label: 'Kaşmir Dokulu Şal Koleksiyonu', to: '/kategori/kasmir-dokulu-sal' },
        { label: 'Pure Viscose Desenli Eşarp Koleksiyonu', to: '/kategori/pure-viscose-desenli-esarp' },
        { label: 'Pure Viscose Düz Eşarp Koleksiyonu', to: '/kategori/pure-viscose-duz-esarp' },
        { label: 'Floral Essence Şal Koleksiyonu', to: '/kategori/floral-essence-sal' },
        { label: 'The Flavor Edit Şal Koleksiyonu', to: '/kategori/the-flavor-edit-sal' }
      ]
    }],
    feature: { title: '', image: image('shadow-dye-desen-rami-sal-siyah'), to: '/kategori/koleksiyonlar' }
  }
}

const activeContent = computed(() => {
  const key = props.activeMenu as MenuKey | null
  return key && key in menuData ? menuData[key] : null
})
</script>

<template>
  <div
    v-if="activeContent"
    :class="['mega-menu', `mega-menu--${activeContent.width}`]"
    @mouseenter="emit('keep-open')"
    @mouseleave="emit('close')"
  >
    <div :class="['mega-menu__layout', { 'mega-menu__layout--single': activeContent.groups.length === 1 }]">
      <div
        v-for="group in activeContent.groups"
        :key="group.title"
        :class="['mega-menu__group', { 'mega-menu__group--scroll': activeContent.width === 'koleksiyonlar' }]"
      >
        <h3 v-if="group.title">{{ group.title }}</h3>
        <h3 v-else-if="group.titleSpacer" class="mega-menu__title-spacer" aria-hidden="true"></h3>
        <NuxtLink v-for="item in group.items" :key="item.label" :to="item.to" class="mega-menu__item" @click="emit('close')">
          <img v-if="item.image" :src="item.image" :alt="item.label">
          <span>{{ item.label }}<b v-if="item.isNew">YENİ</b></span>
        </NuxtLink>
        <NuxtLink v-if="group.allTo" :to="group.allTo" class="mega-menu__all" @click="emit('close')">{{ group.allLabel }}</NuxtLink>
      </div>

      <NuxtLink v-if="activeContent.feature" :to="activeContent.feature.to" class="mega-menu__feature" @click="emit('close')">
        <img :src="activeContent.feature.image" :alt="activeContent.feature.title">
        <span v-if="activeContent.feature.title">{{ activeContent.feature.title }}</span>
      </NuxtLink>
    </div>
    <NuxtLink v-if="activeContent.footerLink" :to="activeContent.footerLink.to" class="mega-menu__footer" @click="emit('close')">
      {{ activeContent.footerLink.label }}
    </NuxtLink>
    <NuxtLink v-if="activeContent.feature?.allTo" :to="activeContent.feature.allTo" class="mega-menu__feature-all" @click="emit('close')">
      {{ activeContent.feature.allLabel }}
    </NuxtLink>
  </div>
</template>
