<script setup lang="ts">
const importantLinks = [
  ['KVKK - ETK Aydınlatma Metni', '/pages/kvkk-etk'],
  ['Mağazalarımız', '/magazalarimiz'],
  ['Kargo ve Teslimat Koşulları', '/kargo-ve-teslimat'],
  ['Üyelik Sözleşmesi', '/pages/uyelik-sozlesmesi'],
  ['Satış Sözleşmesi', '/pages/satis-sozlesmesi'],
  ['İade ve Değişim Koşulları', '/iade-ve-degisim'],
  ['Güvenlik ve Ödeme Güvenliği', '/pages/gizlilik-ve-guvenlik'],
  ['Sık Sorulan Sorular', '/sikca-sorulan-sorular'],
  ['İletişim', '/iletisim']
] as const

const quickLinks = [
  ['Anasayfa', '/'],
  ['Yeni Ürünler', '/kategori/yeni'],
  ['Sepetim', '/cart'],
  ['Hakkımızda', '/hakkimizda'],
  ['Mağazalarımız', '/magazalarimiz'],
  ['Blog', '/'],
  ['Site Haritası', '/']
] as const

const marqueeLinks = [
  ['Şal', '/kategori/sal'],
  ['Düz Şal', '/kategori/duz-sallar'],
  ['Eşarp', '/kategori/esarp'],
  ['Abiye Şal', '/kategori/ozel-gun-sal'],
  ['Penye Şal', '/kategori/penye-sal'],
  ['Pamuklu Eşarp', '/kategori/pamuklu-esarp'],
  ['Bürümcük Şal', '/kategori/burumcuk-sal'],
  ['Desenli Şal', '/kategori/desenli-sallar'],
  ['Pamuk Vual Şal', '/kategori/pamuk-vual-sal'],
  ['Rami Şal', '/kategori/rami-sal']
] as const

const newsletterEmail = ref('')
const newsletterStatus = ref('')

const submitNewsletter = () => {
  if (!newsletterEmail.value.trim()) return
  newsletterStatus.value = 'E-bülten aboneliğiniz aktif edildi.'
  newsletterEmail.value = ''
}
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__grid">
      <section>
        <h2>ÖNEMLİ BİLGİLER</h2>
        <NuxtLink v-for="[label, to] in importantLinks" :key="label" :to="to">{{ label }}</NuxtLink>
      </section>

      <section class="app-footer__newsletter">
        <h2>E-BÜLTEN ABONELİĞİ</h2>
        <p>Kampanya ve yeniliklerden haberdar olmak için e-bültenimize kayıt olun.</p>
        <form @submit.prevent="submitNewsletter">
          <input v-model="newsletterEmail" type="email" required placeholder="E-posta adresiniz">
          <button aria-label="E-bültene abone ol">&gt;</button>
        </form>
        <p v-if="newsletterStatus" class="app-footer__status">{{ newsletterStatus }}</p>
        <div v-if="newsletterStatus" class="app-footer__contact">
          <p>Adres: Eski Çırpıcı Yolu Sk. No:5 Merter İş Mer. Zeytinburnu/İSTANBUL</p>
          <p>Çağrı Merkezi: 0850 308 45 63 · WhatsApp: 0850 308 45 63</p>
        </div>
        <strong>E-Bültenimize Şimdi Üye Ol!</strong>
        <small>E-bültene abone olarak çok beklediğiiz ürünler geldiğinde ilk siz haberdar olabilir, kampanyaları takip edebilir, özel avantajlardan faydalanabilir ve indirim kodları kazanabilirsiniz.</small>
        <div class="app-footer__badges">
          <a href="https://play.google.com/store/apps" target="_blank" rel="noopener" class="app-footer__store-badge" aria-label="Google Play'den indirin">
            <svg viewBox="0 0 36 40" aria-hidden="true">
              <path d="M3 2.5 22.5 20 3 37.5c-.8-.5-1.3-1.4-1.3-2.5V5c0-1.1.5-2 1.3-2.5Z" fill="#34A853" />
              <path d="m3 2.5 23.5 13.8-4 3.7L3 2.5Z" fill="#4285F4" />
              <path d="m26.5 16.3 5.1 3c1.3.8 1.3 2.7 0 3.5l-5.1 3-4-5.8 4-3.7Z" fill="#FBBC04" />
              <path d="m3 37.5 19.5-17.5 4 5.8L3 37.5Z" fill="#EA4335" />
            </svg>
            <span><small>GET IT ON</small><b>Google Play</b></span>
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener" class="app-footer__store-badge" aria-label="App Store'dan indirin">
            <svg viewBox="0 0 32 38" aria-hidden="true">
              <path d="M24.9 20.2c0-5 4.1-7.4 4.3-7.5-2.4-3.5-6.1-4-7.4-4-3.1-.3-6.1 1.8-7.7 1.8-1.6 0-4.1-1.8-6.8-1.7-3.5.1-6.8 2.1-8.6 5.2-3.7 6.4-.9 15.8 2.6 21 1.8 2.5 3.8 5.3 6.6 5.2 2.6-.1 3.6-1.7 6.8-1.7 3.1 0 4.1 1.7 6.8 1.6 2.8-.1 4.6-2.5 6.3-5.1 2-2.9 2.8-5.8 2.9-5.9-.1-.1-5.6-2.2-5.8-8.9ZM20.3 5.5c1.4-1.8 2.4-4.2 2.1-6.6-2.1.1-4.6 1.4-6.1 3.2-1.3 1.6-2.5 4.1-2.2 6.4 2.3.2 4.7-1.2 6.2-3Z" fill="#fff" />
            </svg>
            <span><small>App Store'dan</small><b>İndirin</b></span>
          </a>
        </div>
        <div class="app-footer__payments" aria-label="Ödeme seçenekleri">
          <svg viewBox="0 0 58 36" aria-hidden="true">
            <circle cx="21" cy="18" r="14" fill="#EB001B" />
            <circle cx="37" cy="18" r="14" fill="#F79E1B" fill-opacity=".96" />
            <path d="M29 7.2a14 14 0 0 1 0 21.6A14 14 0 0 1 29 7.2Z" fill="#FF5F00" />
          </svg>
          <svg viewBox="0 0 58 36" aria-hidden="true">
            <text x="29" y="25" fill="#1A1F71" font-family="Arial,sans-serif" font-size="22" font-weight="700" font-style="italic" text-anchor="middle">VISA</text>
          </svg>
          <svg viewBox="0 0 58 36" aria-hidden="true">
            <text x="29" y="24" fill="#002D72" font-family="Arial,sans-serif" font-size="23" font-weight="600" text-anchor="middle">troy</text>
          </svg>
        </div>
        <div class="app-footer__socials">
          <a href="https://www.facebook.com/freshscarfs" target="_blank" rel="noopener" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 8.5V6.7c0-.9.6-1.2 1.1-1.2h3V1.2L14.6 1c-4.2 0-5.1 3.1-5.1 5.1v2.4H6.8v4.3h2.7V23h5V12.8h3.4l.5-4.3h-3.9Z" fill="currentColor" /></svg>
          </a>
          <a href="https://www.youtube.com/@freshscarfs" target="_blank" rel="noopener" aria-label="YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.3 3.8-6.3 3.8Z" fill="currentColor" /></svg>
          </a>
          <a href="https://www.instagram.com/freshscarfs" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></svg>
          </a>
          <a href="https://www.tiktok.com/@freshscarfs" target="_blank" rel="noopener" aria-label="TikTok">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 2h3.1c.3 2.2 1.6 3.8 4.1 4.2v3.1c-1.5.1-3-.4-4.2-1.2v7.2c0 4.2-2.8 7-6.8 7-3.8 0-6.8-2.7-6.8-6.5 0-4.1 3-6.8 7.1-6.6v3.3c-2.2-.2-3.8.8-3.8 3.3 0 1.9 1.5 3.3 3.5 3.3 2.1 0 3.8-1.4 3.8-4V2Z" fill="currentColor" /></svg>
          </a>
        </div>
      </section>

      <section>
        <h2>HIZLI ERİŞİM</h2>
        <NuxtLink v-for="[label, to] in quickLinks" :key="label" :to="to">{{ label }}</NuxtLink>
      </section>

      <section>
        <h2>İLETİŞİM</h2>
        <p>Çağrı Merkezi<br><strong>0850 308 45 63</strong><br>Hafta içi 09:00 - 18:00<br>Cumartesi 09:00 - 16:00</p>
        <p>WhatsApp<br><strong>0850 308 45 63</strong><br>Hafta içi 09:00 - 18:00<br>Cumartesi 09:00 - 16:00</p>
      </section>
    </div>

    <div class="app-footer__marquee">
      <div>
        <NuxtLink v-for="[label, to] in marqueeLinks" :key="label" :to="to">{{ label }}</NuxtLink>
        <NuxtLink v-for="[label, to] in marqueeLinks" :key="`copy-${label}`" :to="to" aria-hidden="true">{{ label }}</NuxtLink>
      </div>
    </div>
  </footer>
</template>
