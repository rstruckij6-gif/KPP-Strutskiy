export class MovieStorageAdapter {
  load() { throw new Error('Метод load не реалізовано') }
  save(movies) { throw new Error('Метод save не реалізовано') }
}

export class MemoryStorageAdapter extends MovieStorageAdapter {
  constructor() {
    super()
    this.data = []
  }
  load() { return this.data.map(movie => ({ ...movie })) }
  save(movies) { this.data = movies.map(movie => ({ ...movie })) }
}
