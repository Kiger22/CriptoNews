import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Article from './pages/Article/Article'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import Home from './pages/Home/Home'
import Favorites from './pages/Favorites/Favorites'
import './App.css'
import './styles/styles.css'

const App = () => {
  return (
    <div className="app">

      <Header />

      {/* Cada ruta conecta una URL con la pantalla que debe mostrar. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/article" element={<Article />} />
        {/* Esta ruta conserva el acceso a enlaces antiguos que usan el identificador en el camino. */}
        <Route path="/article/:id" element={<Article />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App