import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ContextoCarritoProvider } from './contexto/ContextoCarrito'
import { ContextoAuthProvider } from './contexto/ContextoAuth'
import './estilos.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ContextoAuthProvider>
        <ContextoCarritoProvider>
          <App />
        </ContextoCarritoProvider>
      </ContextoAuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
