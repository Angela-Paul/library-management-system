import { useEffect, useState } from 'react'
import BookCard from './BookCard.jsx'

const API_URL = import.meta.env.VITE_API_URL

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (genreId) params.set('genreId', genreId)
        if (search) params.set('search', search)
        params.set('limit', '100')

        const res = await fetch(`${API_URL}/books?${params.toString()}`, {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error('Failed to load books')

        const json = await res.json()
        setBooks(json.data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadBooks()
    return () => controller.abort()
  }, [genreId, search])

  if (loading) return <p className="message">Loading books...</p>
  if (error) return <p className="message error">Error: {error}</p>
  if (books.length === 0)
    return <p className="message">No books found. Try a different search or genre.</p>

  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}