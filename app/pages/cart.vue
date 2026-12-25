<script setup lang="ts">
import type { Product } from '../../types'

const cart = useCartStore()
const api = useApi()
const { data } = await useAsyncData('cart-recommendations', () => api.get<Product[]>('/api/products', { limit: 4 }))
const recommendations = computed(() => data.value?.data ?? [])

const format = (value: number) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value)

const shipping = computed(() => cart.total >= 1500 ? 0 : 95)
const orderTotal = computed(() => cart.total + shipping.value)
const shippingProgress = computed(() => Math.min(100, (cart.total / 1500) * 100))

const addRecommendation = (product: Product) => {
  cart.add({
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    discountPrice: product.discountPrice,
    image: product.images[0],
    color: product.color
  })
}
</script>

<template>
  <section class="cart-page">
    <div class="cart-page__main">
      <div class="cart-page__heading">
        <h1>SEPETİM ({{ cart.count }})</h1>
        <button @click="cart.clear">Tüm Sepeti Temizle</button>
      </div>

      <div v-if="cart.items.length" class="cart-page__items">
        <article v-for="item in cart.items" :key="item.id">
          <img :src="item.image" :alt="item.name">
          <div>
            <h2>{{ item.name }}</h2>
            <p>Renk: Standart</p>
            <div class="cart-page__price">
              <b>{{ format(item.discountPrice ?? item.price) }}</b>
              <del v-if="item.discountPrice">{{ format(item.price) }}</del>
            </div>
          </div>
          <div class="cart-page__quantity">
            <button @click="cart.change(item.id, -1)">−</button>
            <span>{{ item.quantity }}</span>
            <button @click="cart.change(item.id, 1)">+</button>
          </div>
          <button class="cart-page__remove" @click="cart.remove(item.id)">Ürünü Sil</button>
        </article>
      </div>
      <p v-else class="cart-page__empty">Sepetiniz boş.</p>

      <section class="cart-recommendations">
        <h2>DAHA ÖNCE SEPETE EKLEDİKLERİNİZ</h2>
        <div>
          <article v-for="product in recommendations" :key="product.id">
            <NuxtLink :to="`/urun/${product.slug}`">
              <img :src="product.images[0]" :alt="product.name">
              <span v-if="product.discountPercent" class="cart-recommendations__discount">-%{{ product.discountPercent }}</span>
            </NuxtLink>
            <button class="cart-recommendations__heart" aria-label="Favorilere ekle">♡</button>
            <button class="cart-recommendations__add" aria-label="Direkt sepete ekle" @click="addRecommendation(product)">+</button>
            <h3>{{ product.name }}</h3>
            <p>{{ format(product.discountPrice ?? product.price) }}</p>
          </article>
        </div>
      </section>
    </div>

    <aside class="cart-summary">
      <h2>SİPARİŞ ÖZETİ</h2>
      <div class="cart-summary__shipping">
        <p v-if="shipping > 0">Ücretsiz kargo için {{ format(1500 - cart.total) }} değerinde ürün ekleyin.</p>
        <p v-else>Kargonuz ücretsiz</p>
        <div><i :style="{ width: `${shippingProgress}%` }" /></div>
      </div>
      <dl>
        <div><dt>SİPARİŞ TOPLAMI</dt><dd>{{ format(cart.total) }}</dd></div>
        <div><dt>KARGO ÜCRETİ</dt><dd>{{ shipping > 0 ? format(shipping) : 'Ücretsiz' }}</dd></div>
        <div class="cart-summary__total"><dt>TOPLAM</dt><dd>{{ format(orderTotal) }}</dd></div>
      </dl>
      <button class="cart-summary__continue">DEVAM ET</button>
      <p class="cart-summary__payments">Ödeme Seçenekleri: Mastercard · Visa · Troy</p>
      <p class="cart-summary__payments">Kargo Seçenekleri: Anlaşmalı kargo firmaları</p>

      <details>
        <summary>İndirim Kuponu &gt;</summary>
        <input placeholder="Kupon kodu">
      </details>
      <details>
        <summary>Sipariş/Hediye Notu Ekle &gt;</summary>
        <textarea placeholder="Notunuz" />
      </details>
      <details>
        <summary>Hediye paketi ister misiniz? &gt;</summary>
        <div class="gift-options">
          <label><input type="radio" name="gift"> HEDİYE PAKETİ BÜYÜK BOY STD — 60.00TL</label>
          <label><input type="radio" name="gift"> HEDİYE PAKETİ — 50.00TL</label>
          <button>SEPETE EKLE</button>
        </div>
      </details>
    </aside>
  </section>
</template>

<style scoped>
.cart-page {
  max-width: 1320px;
  margin: 0 auto;
  padding: 36px 32px;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 48px;
  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif;
}

.cart-page__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.cart-page__heading h1 {
  margin: 0;
  color: #222;
  font-size: 18px;
  font-weight: 500;
}

.cart-page__heading button {
  border: 0;
  background: none;
  color: #555;
  font-size: 11px;
}

.cart-page__items article {
  display: grid;
  grid-template-columns: 96px 1fr auto;
  gap: 16px;
  align-items: start;
  padding: 18px 0;
  border-bottom: 1px solid #eaeaea;
}

.cart-page__items article>img {
  width: 96px;
  height: 124px;
  object-fit: cover;
}

.cart-page__items h2 {
  margin: 0 0 8px;
  color: #222;
  font-size: 13px;
  font-weight: 500;
}

.cart-page__items p {
  margin: 0 0 10px;
  color: #777;
  font-size: 11px;
}

.cart-page__price {
  display: flex;
  gap: 8px;
  color: #222;
  font-size: 13px;
}

.cart-page__price del {
  color: #777;
  font-size: 11px;
}

.cart-page__quantity {
  height: 28px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 10px;
  border: 1px solid #ddd;
  border-radius: 16px;
}

.cart-page__quantity button {
  border: 0;
  background: none;
}

.cart-page__remove {
  grid-column: 3;
  border: 0;
  background: none;
  color: #777;
  font-size: 11px;
}

.cart-page__empty {
  padding: 40px 0;
  color: #777;
  font-size: 13px;
}

.cart-summary {
  padding: 24px;
  border: 1px solid #eaeaea;
  background: #fff;
}

.cart-summary h2 {
  margin: 0 0 18px;
  color: #222;
  font-size: 13px;
  font-weight: 600;
}

.cart-summary__shipping p {
  margin: 0 0 8px;
  color: #666;
  font-size: 11px;
}

.cart-summary__shipping div {
  height: 2px;
  background: #eaeaea;
}

.cart-summary__shipping i {
  display: block;
  height: 100%;
  background: #222;
}

.cart-summary dl {
  margin: 22px 0;
}

.cart-summary dl div {
  display: flex;
  justify-content: space-between;
  margin: 12px 0;
  color: #555;
  font-size: 12px;
}

.cart-summary dl dd {
  margin: 0;
}

.cart-summary__total {
  padding-top: 14px;
  border-top: 1px solid #eaeaea;
  color: #222!important;
  font-size: 16px!important;
  font-weight: 700;
}

.cart-summary__continue {
  width: 100%;
  height: 46px;
  border: 0;
  background: #222;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

.cart-summary__payments {
  margin: 10px 0 0;
  color: #777;
  font-size: 10px;
}

.cart-summary details {
  margin-top: 12px;
  padding: 14px 16px;
  border: 1px solid #eaeaea;
}

.cart-summary summary {
  color: #222;
  font-size: 12px;
  cursor: pointer;
}

.cart-summary details input,
.cart-summary details textarea {
  width: 100%;
  margin-top: 12px;
  padding: 10px;
  border: 1px solid #e5e5e5;
}

.gift-options {
  display: grid;
  gap: 10px;
  margin-top: 12px;
  color: #555;
  font-size: 11px;
}

.gift-options button {
  height: 38px;
  border: 0;
  background: #222;
  color: #fff;
  font-size: 11px;
}

.cart-recommendations {
  margin-top: 56px;
}

.cart-recommendations h2 {
  margin: 0 0 28px;
  color: #222;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .06em;
  text-align: center;
}

.cart-recommendations>div {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.cart-recommendations article {
  position: relative;
}

.cart-recommendations article>a {
  position: relative;
  display: block;
}

.cart-recommendations img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.cart-recommendations__discount {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 6px;
  background: #6e1b1b;
  color: #fff;
  font-size: 9px;
}

.cart-recommendations__heart,
.cart-recommendations__add {
  position: absolute;
  top: 8px;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: rgba(255,255,255,.9);
  color: #222;
}

.cart-recommendations__heart {
  left: 8px;
}

.cart-recommendations__add {
  right: 8px;
}

.cart-recommendations h3 {
  margin: 10px 0 4px;
  color: #222;
  font-size: 12px;
  font-weight: 400;
}

.cart-recommendations p {
  margin: 0;
  color: #222;
  font-size: 12px;
  font-weight: 600;
}

@media (max-width: 760px) {
  .cart-page {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 28px 16px;
  }

  .cart-page__items article {
    grid-template-columns: 80px 1fr;
  }

  .cart-page__items article>img {
    width: 80px;
    height: 108px;
  }

  .cart-page__quantity {
    grid-column: 2;
  }

  .cart-page__remove {
    grid-column: 2;
  }

  .cart-recommendations>div {
    grid-auto-flow: column;
    grid-auto-columns: calc(100% / 1.5);
    overflow-x: auto;
  }
}
</style>
