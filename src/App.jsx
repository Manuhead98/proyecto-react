import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './componentes/Navbar'
import Inicio from './paginas/Inicio'
import Productos from './paginas/Productos'
import DetalleProducto from './paginas/DetalleProducto'
import CarritoPagina from './paginas/CarritoPagina'
import Checkout from './paginas/Checkout'
import Login from './paginas/Login'
import { useContextoAuth } from './contexto/ContextoAuth'

function RutaProtegida({ children }) {
  const { autenticado } = useContextoAuth()
  if (!autenticado) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<DetalleProducto />} />
          <Route path="/carrito" element={<CarritoPagina />} />
          <Route path="/checkout" element={<RutaProtegida><Checkout /></RutaProtegida>} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
