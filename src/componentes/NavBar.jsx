import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useContextoCarrito } from '../contexto/ContextoCarrito'
import { useContextoAuth } from '../contexto/ContextoAuth'

export default function Navbar() {
  const { carrito, total } = useContextoCarrito()
  const { autenticado, logout } = useContextoAuth()

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand" to="/">Ecommerce</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">Inicio</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/productos">Productos</NavLink></li>
          </ul>
          <div className="d-flex align-items-center">
            <Link to="/carrito" className="btn btn-outline-primary me-3">
              Carrito ({carrito.length}) — ${total.toFixed(2)}
            </Link>
            {autenticado ? (
              <button className="btn btn-danger" onClick={logout}>Logout</button>
            ) : (
              <Link to="/login" className="btn btn-primary">Iniciar Sesion</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
