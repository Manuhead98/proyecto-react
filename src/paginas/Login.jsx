import React, { useState } from 'react'
import { useContextoAuth } from '../contexto/ContextoAuth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const { login } = useContextoAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(usuario, clave)
    navigate('/checkout')
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-3">
          <h3>Iniciar Sesion</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Usuario</label>
              <input className="form-control" value={usuario} onChange={e => setUsuario(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input type="password" className="form-control" value={clave} onChange={e => setClave(e.target.value)} />
            </div>
            <button className="btn btn-primary">Entrar</button>
          </form>
        </div>
      </div>
    </div>
  )
}
