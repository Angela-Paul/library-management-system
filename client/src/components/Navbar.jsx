import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'

export default function Navbar() {
  const { readingList } = useReadingList()
  const navigate = useNavigate()
  useLocation()

  const token = localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Library
      </Link>
      <div className="nav-links">
        <Link to="/">Catalog</Link>
        <Link to="/book-space">Book a Space</Link>
        <span className="count">Reading list: {readingList.length}</span>
        {token ? (
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}