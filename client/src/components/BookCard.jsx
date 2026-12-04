import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      {book.genre && <span className="badge">{book.genre.name}</span>}
      <p>
        {book.availableCopies} of {book.totalCopies} available
      </p>
    </Link>
  )
}