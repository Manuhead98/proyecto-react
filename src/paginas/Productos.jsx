import React from 'react'
import { useProductos } from '../datos/useProductos'
import ListaProductos from '../componentes/ListaProductos'
import { useContextoCarrito } from '../contexto/ContextoCarrito'

export default function Productos() {
  const { productos, cargando, error } = useProductos()
  const { agregarAlCarrito } = useContextoCarrito()

  if (cargando) return <div className="text-center">Cargando productos...</div>
  if (error) return <div className="text-center text-danger">Error: {error}</div>

  return (
    <div>
      <h2>Productos</h2>
      <ListaProductos productos={productos} onAgregar={(p) => agregarAlCarrito(p, 1)} />
    </div>
  )
}
