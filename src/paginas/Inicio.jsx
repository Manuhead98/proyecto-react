import React from 'react'
import { Link } from 'react-router-dom'

export default function Inicio() {
  return (
    <div className="text-center">
      <h1>Bienvenido</h1>
      <p className="lead">Pre-Entrega - Ecommerce con React</p>
      <Link to="/productos" className="btn btn-primary">Ver Productos</Link>
    </div>
  )
}
