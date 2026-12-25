<script setup lang="ts">
const cart = useCartStore()
const router = useRouter()
const format = (value: number) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)

const shippingProgress = computed(() => Math.min(100, (cart.total / 1500) * 100))
const shippingRemaining = computed(() => Math.max(0, 1500 - cart.total))

const close = () => {
  cart.open = false
}

const goToCart = () => {
  close()
  router.push('/cart')
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && cart.open) close()
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div v-if="cart.open" class="cart-overlay" @click.self="close">
    <aside class="cart-drawer" aria-label="Sepetim">
      <header>
        <h2>Sepetim ({{ cart.count }})</h2>
        <button class="cart-drawer__close" aria-label="Sepeti kapat" @click="close">×</button>
      </header>

      <div class="cart-drawer__shipping">
        <p v-if="shippingRemaining > 0">Ücretsiz kargo için {{ format(shippingRemaining) }} değerinde ürün ekleyin.</p>
        <p v-else>Tebrikler, kargonuz ücretsiz</p>
        <div class="cart-drawer__progress"><i :style="{ width: `${shippingProgress}%` }" /></div>
      </div>

      <div class="cart-drawer__items">
        <article v-for="item in cart.items" :key="item.id" class="cart-drawer__item">
          <img :src="item.image" :alt="item.name">
          <div class="cart-drawer__item-info">
            <h3>{{ item.name }}</h3>
            <p>Renk: {{ item.color ?? 'Standart' }}</p>
            <div class="cart-drawer__price">
              <b>{{ format(item.discountPrice ?? item.price) }}</b>
              <del v-if="item.discountPrice">{{ format(item.price) }}</del>
            </div>
            <div class="cart-drawer__quantity">
              <button aria-label="Adeti azalt" @click="cart.change(item.id, -1)">−</button>
              <span>{{ item.quantity }}</span>
              <button aria-label="Adeti artır" @click="cart.change(item.id, 1)">+</button>
            </div>
          </div>
          <button class="cart-drawer__remove" @click="cart.remove(item.id)">Ürünü Sil</button>
        </article>
      </div>

      <button v-if="cart.items.length" class="cart-drawer__clear" @click="cart.clear">SEPETİ TEMİZLE</button>

      <footer>
        <div><span>Ürün Toplamı</span><b>{{ format(cart.total) }}</b></div>
        <button @click="goToCart">SEPETİ GÖRÜNTÜLE</button>
      </footer>
    </aside>
  </div>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(0,0,0,.28);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 95;
  width: 420px;
  max-width: 92vw;
  display: flex;
  flex-direction: column;
  padding: 24px;
  background: #fff;
  box-shadow: -8px 0 32px rgba(0,0,0,.12);
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
}

.cart-drawer header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cart-drawer h2 {
  margin: 0;
  color: #222;
  font-size: 18px;
  font-weight: 600;
}

.cart-drawer__close {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #f2f2f2;
  color: #222;
  font-size: 18px;
}

.cart-drawer__shipping {
  margin: 18px 0;
}

.cart-drawer__shipping p {
  margin: 0 0 8px;
  color: #666;
  font-size: 11px;
}

.cart-drawer__progress {
  height: 2px;
  background: #eaeaea;
}

.cart-drawer__progress i {
  display: block;
  height: 100%;
  background: #222;
  transition: width .25s;
}

.cart-drawer__items {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
}

.cart-drawer__item {
  position: relative;
  display: grid;
  grid-template-columns: 76px 1fr;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid #eaeaea;
}

.cart-drawer__item>img {
  width: 76px;
  height: 100px;
  object-fit: cover;
}

.cart-drawer__item-info h3 {
  margin: 0 0 6px;
  color: #222;
  font-size: 12.5px;
  font-weight: 500;
}

.cart-drawer__item-info p {
  margin: 0 0 8px;
  color: #777;
  font-size: 11px;
}

.cart-drawer__price {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-drawer__price b {
  color: #222;
  font-size: 13px;
}

.cart-drawer__price del {
  color: #777;
  font-size: 11px;
}

.cart-drawer__quantity {
  width: fit-content;
  height: 28px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding: 0 10px;
  border: 1px solid #ddd;
  border-radius: 16px;
}

.cart-drawer__quantity button {
  border: 0;
  background: none;
  color: #222;
}

.cart-drawer__remove {
  position: absolute;
  right: 0;
  bottom: 16px;
  border: 0;
  background: none;
  color: #777;
  font-size: 11px;
}

.cart-drawer__clear {
  margin: 12px 0;
  border: 0;
  background: none;
  color: #777;
  font-size: 10px;
  text-transform: uppercase;
}

.cart-drawer footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid #eaeaea;
}

.cart-drawer footer div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  color: #222;
  font-size: 13px;
  font-weight: 600;
}

.cart-drawer footer div b {
  font-size: 15px;
}

.cart-drawer footer button {
  width: 100%;
  height: 46px;
  border: 0;
  background: #222;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .05em;
}

@media (max-width: 760px) {
  .cart-drawer {
    width: 92vw;
    padding: 20px;
  }
}
</style>
