import BookCard from '../components/BookCard'
function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div className="container">
      <h2 style={{ marginBottom: '1.5rem' }}>Mes livres favoris</h2>
      {favorites.length === 0 ? (
        <div className="status-msg">Vous n'avez aucun livre en favori pour le moment.</div>
      ) : (
        <div className="books-grid">
          {favorites.map((book) => (
            <BookCard
              key={book.key}
              book={book}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  )
}
export default Favorites
