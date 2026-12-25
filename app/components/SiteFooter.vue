<template>
  <footer class="footer">
    <div class="footer-grid">
      <section>
        <h3>Önemli Bilgiler</h3>
        <NuxtLink to="/pages/kvkk-etk">KVKK - ETK Aydınlatma Metni</NuxtLink>
        <NuxtLink to="/magazalarimiz">Mağazalarımız</NuxtLink>
        <NuxtLink to="/kargo-ve-teslimat">Kargo ve Teslimat Koşulları</NuxtLink>
        <NuxtLink to="/pages/uyelik-sozlesmesi">Üyelik Sözleşmesi</NuxtLink>
        <NuxtLink to="/pages/satis-sozlesmesi">Satış Sözleşmesi</NuxtLink>
        <NuxtLink to="/iade-ve-degisim">İade ve Değişim Koşulları</NuxtLink>
        <NuxtLink to="/pages/gizlilik-ve-guvenlik">Gizlilik ve Ödeme Güvenliği</NuxtLink>
        <NuxtLink to="/sikca-sorulan-sorular">Sık Sorulan Sorular</NuxtLink>
        <NuxtLink to="/iletisim">İletişim</NuxtLink>
      </section>
      <section>
        <h3>Hızlı Erişim</h3>
        <NuxtLink to="/">Anasayfa</NuxtLink>
        <NuxtLink to="/kategori/yeni">Yeni Ürünler</NuxtLink>
        <NuxtLink to="/favorilerim">Favorilerim</NuxtLink>
        <NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink>
        <NuxtLink to="/magazalarimiz">Mağazalarımız</NuxtLink>
        <NuxtLink to="/iletisim">İletişim</NuxtLink>
      </section>
      <section>
        <h3>İletişim</h3>
        <p>Adres: Eski Çırpıcı Yolu Sk. No:5 Merter İş Mer. Zeytinburnu/İSTANBUL</p>
        <p>Çağrı Merkezi: 0850 308 45 63 | Whatsapp: 0850 308 45 63</p>
        <p>E-Posta: iletisim@freshscarfs.com | İş Birliği: collabs@freshscarfs.com</p>
        <p>Hafta içi: 09:00 - 18:00 · Cumartesi: 09:00 - 18:00</p>
      </section>
    </div>
    <form class="newsletter" @submit.prevent>
      <div><h3>E-BÜLTEN ABONELİĞİ</h3><p>Kampanya ve yeniliklerden haberdar olmak için e-bültenimize kayıt olun.</p></div>
      <input type="email" placeholder="E-posta adresiniz">
      <button>E-BÜLTENİMİZE ŞİMDİ ÜYE OL</button>
    </form>
    <p class="newsletter-note">E-bültene abone olarak çok beklediğiiz ürünler geldiğinde ilk siz haberdar olabilir, kampanyaları takip edebilir, özel avantajlardan faydalanabilir ve indirim kodları kazanabilirsiniz.</p>
    <div class="payments">Mastercard · Visa · Troy</div>
  </footer>
</template>
