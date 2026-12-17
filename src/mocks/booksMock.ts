import { mockBooks } from '../data/mockBooks'
import type { Book } from '../types/book'

export function fetchBooksMock(): Promise<Book[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockBooks.map((book) => ({ ...book })))
    }, 700)
  })
}