# Fresh Scarfs - AI Agent Kuralları

## Teknoloji yığını

- Nuxt 3
- Vue 3 `<script setup lang="ts">`
- TypeScript `strict: true`; `any` kullanımı yasaktır
- Pinia (`@pinia/nuxt`)
- Express + JSON tabanlı API
- Firebase Authentication
- Firebase Firestore

## Atomic Design kuralları

- **Atomlar** store'a veya API'ye erişmez.
- **Molecule'ler** yalnızca prop ve emit kullanır; store veya API çağırmaz.
- Organisms, pages ve layouts gerektiğinde store/composable/API katmanlarıyla etkileşime geçebilir.
- Bileşenler tek sorumluluk ilkesini takip eder ve yeniden kullanılabilir olacak şekilde tasarlanır.
