import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { FavoritesContext } from '../../contexts/FavoritesContext';
import './Header.css';

function Header() {
  const { favorites } = useContext(FavoritesContext)

  return (
    <header className="header">
      <div className="header__box">
        <h1 className="header__title">Users Catalog</h1>

        <nav className="header__nav">
          <Link className="header__link" to="/">Users</Link>
          <Link className="header__link" to="/favorites">
            Favorites ({favorites.length})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;