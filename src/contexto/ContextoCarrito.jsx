import React, { createContext, useContext, useState, useMemo } from 'react'

const ContextoCarrito = createContext()

export function ContextoCarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]) // item:{ id, titulo, precio, imagen, cantidad }

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito(prev => {
      const existe = prev.find(p => p.id === producto.id)
      if (existe) {
        return prev.map(p => p.id === producto.id ? { ...p, quantity: p.quantity + cantidad } : p)
      }
      return [...prev, { ...producto, quantity: cantidad }]
    })
  }

  const quitarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(p => p.id !== id))
  }

  const actualizarCantidad = (id, cantidad) => {
    if (cantidad <= 0) {
      quitarDelCarrito(id)
      return
    }
    setCarrito(prev => prev.map(p => p.id === id ? { ...p, quantity: cantidad } : p))
  }

  const vaciarCarrito = () => setCarrito([])

  const total = useMemo(() => {
    return carrito.reduce((acc, it) => acc + it.price * it.quantity, 0)
  }, [carrito])

  return (
    <ContextoCarrito.Provider value={{
      carrito,
      agregarAlCarrito,
      quitarDelCarrito,
      actualizarCantidad,
      vaciarCarrito,
      total
    }}>
      {children}
    </ContextoCarrito.Provider>
  )
}

export const useContextoCarrito = () => useContext(ContextoCarrito)
