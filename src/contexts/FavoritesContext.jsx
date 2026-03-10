import { createContext, useState } from 'react';

export const FavoritesContext = createContext()

function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  function addToFavorites(user) {
    const foundUser = favorites.find(item => item.id === user.id)

    if (!foundUser) {
      setFavorites([...favorites, user])
    }
  }

  function removeFromFavorites(id) {
    const newFavorites = favorites.filter(item => item.id !== id)
    setFavorites(newFavorites)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites }}>
      {children}
    </FavoritesContext.Provider>
  )
};

export { FavoritesProvider };