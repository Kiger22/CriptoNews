import React from 'react'
import { Link } from 'react-router-dom'
import './button.css'

const Button = ({ children, to, onClick, type = 'button', className = '', ...rest }) => {
  const cls = `btn ${className}`.trim()

  // Si hay destino, usamos un enlace del router
  if (to) return (
    <Link to={to} className={cls} {...rest}>{children}</Link>
  )

  // y si no, un botón para ejecutar una acción.
  return (
    <button type={type} onClick={onClick} className={cls} {...rest}>{children}</button>
  )
}

export default Button