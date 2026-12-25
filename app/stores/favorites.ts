import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ ids: [] as string[] }),
  actions: {
    toggle(id: string) {
      this.ids = this.ids.includes(id) ? this.ids.filter((item) => item !== id) : [...this.ids, id]
    }
  }
})
