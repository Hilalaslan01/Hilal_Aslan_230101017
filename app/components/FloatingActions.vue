<script setup lang="ts">
const isOpen = ref(false)

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="floating-actions">
    <button
      :class="['surprise-tab', { open: isOpen }]"
      :aria-expanded="isOpen"
      aria-label="Sana Özel Sürpriz panelini aç veya kapat"
      @click="isOpen = !isOpen"
    >
      <span>{{ isOpen ? '>' : '<' }}</span>
      <b>SANA ÖZEL SÜRPRİZ!</b>
    </button>

    <aside v-if="isOpen" class="surprise-panel">
      <p>FRESH SCARFS APP'E ÖZEL</p>
      <strong>3 ADETTE %10</strong>
      <strong>5 ADETTE %15</strong>
      <b>İNDİRİM</b>
      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&amp;data=https%3A%2F%2Fwww.freshscarfs.com"
        alt="Fresh Scarfs uygulama QR kodu"
      >
      <span>HEMEN İNDİR!</span>
    </aside>

    <button class="back-to-top" aria-label="Yukarı çık" @click="scrollToTop">
      <span>↑</span>
    </button>
  </div>
</template>

<style scoped>
.surprise-tab {
  position: fixed;
  top: 50%;
  right: 0;
  z-index: 60;
  width: 32px;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  border: 0;
  border-radius: 4px 0 0 4px;
  background: #3a3532;
  color: #fff;
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1;
  text-transform: uppercase;
  transform: translateY(-50%);
  cursor: pointer;
}

.surprise-tab span {
  font-size: 10px;
  line-height: 1;
}

.surprise-tab b {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-weight: 600;
}

.surprise-panel {
  position: fixed;
  top: 50%;
  right: 32px;
  z-index: 59;
  width: 215px;
  padding: 20px 16px;
  border-radius: 6px 0 0 6px;
  background: #fff;
  box-shadow: 0 8px 24px rgba(0,0,0,.14);
  text-align: center;
  transform: translateY(-50%);
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
}

.surprise-panel p {
  margin: 0 0 4px;
  color: #333;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: .04em;
}

.surprise-panel strong {
  display: block;
  color: #222;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.15;
}

.surprise-panel>b {
  display: block;
  margin: 2px 0 12px;
  color: #222;
  font-size: 32px;
  font-weight: 300;
  letter-spacing: .06em;
  line-height: 1.05;
}

.surprise-panel img {
  width: 118px;
  height: 118px;
  margin: 0 auto 12px;
  display: block;
  object-fit: contain;
}

.surprise-panel span {
  display: block;
  color: #222;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .04em;
}

.back-to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 55;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #eaeaea;
  border-radius: 50%;
  background: #fff;
  color: #222;
  box-shadow: 0 4px 12px rgba(0,0,0,.12);
  cursor: pointer;
}

.back-to-top span {
  font-size: 18px;
}
</style>
