import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContextoCarrito } from '../contexto/ContextoCarrito'

export default function DetalleProducto() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const { agregarAlCarrito } = useContextoCarrito()

  useEffect(() => {
    setCargando(true)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Respuesta de red no OK')
        return res.json()
      })
      .then(data => {
        setProducto(data)
        setCargando(false)
      })
      .catch(err => {
        setError(err.message)
        setCargando(false)
      })
  }, [id])

  if (cargando) return <div>Cargando...</div>
  if (error) return <div className="text-danger">Error: {error}</div>
  if (!producto) return null

  return (
    <div className="row">
      <div className="col-md-5">
        <div className="card">
          <img src={producto.image} className="card-img-top" alt="" />
        </div>
      </div>
      <div className="col-md-7">
        <h3>{producto.title}</h3>
        <p className="lead">${producto.price.toFixed(2)}</p>
        <p>{producto.description}</p>
        <button className="btn btn-primary" onClick={() => agregarAlCarrito(producto, 1)}>Agregar al carrito</button>
      </div>
    </div>
  )
}
