import React from 'react'
import Button from '../button/button'
import './Header.css'

// Cabecera común con enlaces de navegación
const Header = () => {
  return (
    <header className="header">
      <img src="/Logo s_fondo.png" alt="" className="logo" />
      <h1>Crypto News</h1>
      <nav>
        <Button to="/">Inicio</Button>
        <Button to="/favorites">Favoritos</Button>
      </nav>
    </header>
  )
}

export default Header
