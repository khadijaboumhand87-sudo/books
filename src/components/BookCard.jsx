import { Link } from 'react-router-dom'
function BookCard({ book, isFavorite, onToggleFavorite }) {
  const workId = book.key.replace('/works/', '')
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/220x250?text=Pas+de+couverture'
  return (
    <div className="book-card">
      <img src={coverUrl} alt={book.title} />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p><strong>Auteur :</strong> {book.author_name ? book.author_name[0] : 'Inconnu'}</p>
        <p><strong>Année :</strong> {book.first_publish_year || 'Non disponible'}</p>
      </div>
      <div className="card-actions">
        <Link to={`/book/${workId}`} className="btn-link">
          Détails
        </Link>
        <button
          className={`btn-fav ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(book)}
        >
          {isFavorite ? ' Ajouté' : ' Favori'}
        </button>
      </div>
    </div>
  )
}
export default BookCard
