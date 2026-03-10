import { useContext } from 'react'
import { FavoritesContext } from '../../contexts/FavoritesContext'
import UserCard from '../../components/UserCard/UserCard'
import './FavoritesPage.css'

function FavoritesPage() {
  const { favorites } = useContext(FavoritesContext)

  return (
    <div className="favorites-page">
      <h2 className="favorites-page__title">Favorite Users</h2>

      {favorites.length === 0 ? (
        <p className="favorites-page__empty">No favorite users</p>
      ) : (
        <div className="favorites-page__list">
          {favorites.map(item => (<UserCard key={item.id} user={item} isFavoritePage={true}/>))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;