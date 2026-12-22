import { MovieStorageAdapter } from '@cinemahub/core'
import fs from 'node:fs'
import path from 'node:path'

export class FileStorageAdapter extends MovieStorageAdapter {
  constructor(file) { super(); this.file = file }
  load() {
    try {
      const data = JSON.parse(fs.readFileSync(this.file, 'utf8'))
      return Array.isArray(data) ? data : []
    } catch (error) {
      if (error.code === 'ENOENT' || error instanceof SyntaxError) return []
      throw error
    }
  }
  save(movies) {
    fs.mkdirSync(path.dirname(this.file), { recursive: true })
    fs.writeFileSync(this.file + '.tmp', JSON.stringify(movies, null, 2), 'utf8')
    fs.renameSync(this.file + '.tmp', this.file)
  }
}
