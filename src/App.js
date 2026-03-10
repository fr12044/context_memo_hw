import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import FavoritesPage from './pages/FavoritesPage/FavoritesPage';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favorites" element={<FavoritesPage />}/>
      </Routes>
    </div>
  );
}

export default App;