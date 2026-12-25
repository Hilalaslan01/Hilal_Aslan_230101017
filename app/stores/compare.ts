import { defineStore } from 'pinia'

export const useCompareStore = defineStore('compare', {
  state: () => ({ ids: [] as string[], open: false, modalOpen: false }),
  actions: {
    toggle(id: string) {
      this.ids = this.ids.includes(id) ? this.ids.filter((item) => item !== id) : [...this.ids.slice(0, 4), id]
    },
    clear() {
      this.ids = []
      this.modalOpen = false
    }
  }
})
