import { useContext } from 'react'
import { FavoritesContext } from '../../contexts/FavoritesContext'
import './UserCard.css'

function UserCard({ user, isFavoritePage }) {
  const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoritesContext)

  const isFavorite = favorites.find(item => item.id === user.id)

  return (
    <div className="user-card">
      <img className="user-card__image" src={user.image} alt={user.firstName} />

      <div className="user-card__content">
        <h3 className="user-card__name">
          {user.firstName} {user.lastName}
        </h3>

        <p className="user-card__text">Age: {user.age}</p>
        <p className="user-card__text">Email: {user.email}</p>
        <p className="user-card__text">Phone: {user.phone}</p>
        <p className="user-card__text">City: {user.address.city}</p>

        {isFavoritePage ? (
          <button className="user-card__btn user-card__btn_remove" onClick={() => removeFromFavorites(user.id)}>
            Remove
          </button>
        ) : (
          <button className="user-card__btn" onClick={() => addToFavorites(user)}>
            {isFavorite ? 'Added' : 'Add to favorites'}
          </button>
        )}
      </div>
    </div>
  )
}

export default UserCard