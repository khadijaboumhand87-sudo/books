import { useState, useEffect } from 'react'
import BookCard from '../components/BookCard'
function Home({ favorites, onToggleFavorite }) {
  const [query, setQuery] = useState('harry potter')
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fetchBooks = async (searchTerm) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=12`
      )
      if (!response.ok) throw new Error('Impossible de récupérer les données depuis le serveur.')
      const data = await response.json()
      setBooks(data.docs || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchBooks(query)
  }, [])
  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      fetchBooks(query.trim())
    }
  }
  return (
    <div className="container">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un livre ou un auteur..."
        />
        <button type="submit">Rechercher</button>
      </form>
      {error && <div className="error-msg">{error}</div>}
      {loading && <div className="status-msg">Chargement...</div>}
      {!loading && !error && books.length === 0 && (
        <div className="status-msg">Aucun résultat trouvé pour votre recherche.</div>
      )}
      {!loading && (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard
              key={book.key}
              book={book}
              isFavorite={favorites.some((fav) => fav.key === book.key)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
export default Home
