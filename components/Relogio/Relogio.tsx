'use client'
import { useState, useEffect } from 'react'

export default function Relogio() {
    const [hora, setHora] = useState('')

    useEffect(() => {
        setHora(new Date().toLocaleTimeString())
        const intervalo = setInterval(() => {
            setHora(new Date().toLocaleTimeString())
        }, 1000)
        return () => clearInterval(intervalo)
    }, [])

    return <p>{hora}</p>
}