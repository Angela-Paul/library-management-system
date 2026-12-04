import { useEffect, useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value)
    }, 400)

    return () => clearTimeout(timer)
  }, [value, onSearch])

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}