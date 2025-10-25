import React from 'react'
import Carrito from '../componentes/Carrito'
import { Link } from 'react-router-dom'

export default function CarritoPagina() {
  return (
    <div>
      <h2>Carrito</h2>
      <div className="row mt-3">
        <div className="col-md-8">
          <div className="card p-3">
            <Carrito />
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Resumen</h5>
            <p>Concretar compra en checkout</p>
            <Link to="/checkout" className="btn btn-success">Ir a checkout</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
