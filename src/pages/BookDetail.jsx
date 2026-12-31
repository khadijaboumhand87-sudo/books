import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`https://openlibrary.org/works/${id}.json`)
        if (!res.ok) throw new Error('Détails du livre introuvables.')
        const data = await res.json()
        setBook(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchDetail()
  }, [id])
  if (loading) return <div className="status-msg">Chargement des détails...</div>
  if (error) return <div className="container"><div className="error-msg">{error}</div></div>
  if (!book) return null
  const coverId = book.covers && book.covers[0]
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : 'https://via.placeholder.com/240x340?text=Pas+de+couverture'
  const description =
    typeof book.description === 'string'
      ? book.description
      : book.description?.value || 'Aucune description disponible pour ce livre.'
  return (
    <div className="container">
      <Link to="/" className="back-link">← Retour à l'accueil</Link>
      <div className="detail-card">
        <img src={coverUrl} alt={book.title} />
        <div className="detail-info">
          <h2>{book.title}</h2>
          <p><strong>Description :</strong> {description}</p>
          {book.subjects && (
            <p>
              <strong>Sujets :</strong> {book.subjects.slice(0, 6).join(', ')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
export default BookDetail
