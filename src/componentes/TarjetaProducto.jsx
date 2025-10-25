import React from 'react'
import { Link } from 'react-router-dom'

export default function TarjetaProducto({ producto, onAgregar }) {
  return (
    <div className="card h-100">
      <img src={producto.image} className="card-img-top" alt={producto.title} />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{producto.title}</h6>
        <p className="card-text text-truncate">{producto.description}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <Link to={`/productos/${producto.id}`} className="btn btn-sm btn-link">Ver</Link>
          <div>
            <strong>${producto.price.toFixed(2)}</strong>
            <button className="btn btn-sm btn-primary ms-2" onClick={() => onAgregar(producto)}>Agregar</button>
          </div>
        </div>
      </div>
    </div>
  )
}
