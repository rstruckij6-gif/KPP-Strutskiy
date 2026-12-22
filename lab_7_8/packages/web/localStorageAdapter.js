import { MovieStorageAdapter } from '@cinemahub/core'

export class LocalStorageAdapter extends MovieStorageAdapter {
  constructor(storage = localStorage) {
    super()
    this.storage = storage
    this.key = 'cinemahub-movies-78'
  }
  load() {
    const raw = this.storage.getItem(this.key)
    try {
      const data = JSON.parse(raw)
      return Array.isArray(data) ? data : []
    } catch { return [] }
  }
  save(movies) { this.storage.setItem(this.key, JSON.stringify(movies)) }
}
