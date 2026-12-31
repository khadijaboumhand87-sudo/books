import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import BookDetail from './pages/BookDetail'
import Favorites from './pages/Favorites'
function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('bookshelf_favorites')
    return saved ? JSON.parse(saved) : []
  })
  useEffect(() => {
    localStorage.setItem('bookshelf_favorites', JSON.stringify(favorites))
  }, [favorites])
  const handleToggleFavorite = (book) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.key === book.key)
      if (exists) {
        return prev.filter((item) => item.key !== book.key)
      }
      return [...prev, book]
    })
  }
  return (
    <BrowserRouter>
      <Navbar favCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
export default App
