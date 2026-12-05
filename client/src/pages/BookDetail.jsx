import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'
const API_URL = import.meta.env.VITE_API_URL

export default function BookDetail() {
  const { id } = useParams()
  const { readingList, dispatch } = useReadingList() 
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadBook() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_URL}/books/${id}`)
        if (res.status === 404) throw new Error('Book not found')
        if (!res.ok) throw new Error('Failed to load book')
        setBook(await res.json())
      } catch (err) {
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }
    loadBook()
  }, [id])

  return (
    <div className="container">
      <Link to="/" className="back-link">
        &larr; Back to catalog
      </Link>

      {loading && <p className="message">Loading book...</p>}
      {error && <p className="message error">Error: {error}</p>}

      {book && (
        <div className="detail">
          <h1>{book.title}</h1>
          <p>
            <strong>Author:</strong> {book.author}
          </p>
          <p>
            <strong>ISBN:</strong> {book.isbn}
          </p>
          {book.genre && (
            <p>
              <strong>Genre:</strong> {book.genre.name}
            </p>
          )}
          <p>
            <strong>Copies:</strong> {book.availableCopies} available of{' '}
                       {book.totalCopies}
          </p>
          {readingList.some((b) => b.id === book.id) ? (
            <button
              type="button"
              onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })}
            >
              Remove from reading list
            </button>
          ) : (
            <button
              type="button"
              onClick={() => dispatch({ type: 'ADD_BOOK', payload: book })}
            >
              Add to reading list
            </button>
          )}
        </div>
      )}
    </div>
  )
}