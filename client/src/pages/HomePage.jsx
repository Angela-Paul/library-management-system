import { useCallback, useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import BookGrid from '../components/BookGrid.jsx'

const API_URL = import.meta.env.VITE_API_URL

export default function HomePage() {
  const [genres, setGenres] = useState([])
  const [genreId, setGenreId] = useState('')
  const [search, setSearch] = useState('')

  const handleSearch = useCallback((value) => setSearch(value), [])

  useEffect(() => {
    fetch(`${API_URL}/genres`)
      .then((res) => res.json())
      .then(setGenres)
      .catch(() => setGenres([]))
  }, [])

  return (
    <div className="container">
      <h1>Library Catalog</h1>

      <div className="toolbar">
        <SearchBar onSearch={handleSearch} />
        <select value={genreId} onChange={(e) => setGenreId(e.target.value)}>
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid genreId={genreId} search={search} />
    </div>
  )
}