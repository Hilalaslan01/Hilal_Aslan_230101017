import { defineStore } from 'pinia'

const STORAGE_KEY = 'fresh-scarfs-recently-viewed'

export const useRecentlyViewedStore = defineStore('recentlyViewed', {
  state: () => ({ ids: [] as string[] }),
  actions: {
    load() {
      if (typeof window === 'undefined') return
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (!stored) return
      try {
        const parsed = JSON.parse(stored) as unknown
        if (Array.isArray(parsed)) {
          this.ids = parsed.filter((id): id is string => typeof id === 'string').slice(0, 12)
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    },
    add(id: string) {
      this.ids = [id, ...this.ids.filter((item) => item !== id)].slice(0, 12)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids))
      }
    },
    clear() {
      this.ids = []
      if (typeof window !== 'undefined') window.localStorage.removeItem(STORAGE_KEY)
    }
  }
})
