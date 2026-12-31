import { Link } from 'react-router-dom'
function Navbar({ favCount }) {
  return (
    <nav className="navbar">
      <div className="logo"> BookShelf</div>
      <div>
        <Link to="/">Accueil</Link>
        <Link to="/favorites">Favoris ({favCount})</Link>
      </div>
    </nav>
  )
}
export default Navbar
