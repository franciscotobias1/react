'use client'
import { useState, useEffect } from 'react'

type Props = {
    title: string
}

export default function ContadorLikes({ title }: Props) {
    const [likes, setLikes] = useState(0)

    useEffect(() => {
        const guardado = localStorage.getItem('likes-' + title)
        if (guardado) setLikes(parseInt(guardado))
    }, [title])

    function darLike() {
        const novo = likes + 1
        setLikes(novo)
        localStorage.setItem('likes-' + title, novo.toString())
    }

    return (
        <button
            className='p-3 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
            onClick={darLike}
        >
            👍 {likes}
        </button>
    )
}