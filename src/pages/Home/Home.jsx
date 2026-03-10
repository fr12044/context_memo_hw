import { useContext, useEffect, useMemo, useState } from 'react';
import { UsersContext } from '../../contexts/UsersContext';
import UserCard from '../../components/UserCard/UserCard';
import './Home.css';

function Home() {
  const { users, setUsers } = useContext(UsersContext)
  const [search, setSearch] = useState('')
  const [maxAge, setMaxAge] = useState('')

  useEffect(() => {
  if (search === '') {
    fetch('https://dummyjson.com/users')
    .then(response => response.json())
    .then(data => {
        setUsers(data.users)
    })
  } else {
    fetch(`https://dummyjson.com/users/search?q=${search}`)
    .then(response => response.json())
    .then(data => {
        setUsers(data.users)
    })
  }
}, [search])

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      if (maxAge === '') {
        return true
      }

      return user.age <= maxAge
    })
  }, [users, maxAge])

  return (
    <div className="home">
      <div className="home__top">
        <input className="home__input" type="text" placeholder="Search user" value={search} onChange={e => setSearch(e.target.value)}/>

        <input className="home__input" type="number" placeholder="Max age" value={maxAge} onChange={e => setMaxAge(e.target.value)}/>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="home__empty">Пользователи не найдены</p>
      ) : (
        <div className="home__list">
          {filteredUsers.map(item => (<UserCard key={item.id} user={item}/>))}
        </div>
      )}
    </div>
  );
}

export default Home;