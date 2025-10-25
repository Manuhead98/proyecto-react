import { useEffect, useState } from 'react'

export function useProductos() {
    const [productos, setProductos] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let cancelado = false
        setCargando(true)
        setError(null)

        fetch('https://fakestoreapi.com/products')
            .then(res => {
                if (!res.ok) throw new Error('Respuesta de red no OK')
                return res.json()
            })
            .then(data => {
                if (!cancelado) {
                    setProductos(data)
                    setCargando(false)
                }
            })
            .catch(err => {
                if (!cancelado) {
                    setError(err.message)
                    setCargando(false)
                }
            })

        return () => { cancelado = true }
    }, [])

    return { productos, cargando, error }
}