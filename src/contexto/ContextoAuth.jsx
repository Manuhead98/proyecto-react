import React, { createContext, useContext, useState } from 'react'

const ContextoAuth = createContext()

export function ContextoAuthProvider({ children }) {
  const [autenticado, setAutenticado] = useState(false)

  const login = (usuario, clave) => {
    // acepta cualquier credencial;
    setAutenticado(true)
  }
  const logout = () => setAutenticado(false)

  return (
    <ContextoAuth.Provider value={{ autenticado, login, logout }}>
      {children}
    </ContextoAuth.Provider>
  )
}

export const useContextoAuth = () => useContext(ContextoAuth)
