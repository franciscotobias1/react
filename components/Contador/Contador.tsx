'use client'
import React from 'react'
import {useState} from 'react'
import {useEffect} from 'react'


export default function ContadorPage() {


    //gestao de estados

    // const [Contar, setContar] = useState(() => {
    //     const countStored = localStorage.getItem('Contar')    esta seria a maneira ideal de colocar o 
    //     return countStored ? parseInt(countStored) : 0        contador a correr com o localStorage, porem 
    // })                                                        da erro porque é testado sem ser como cliente,
    //                                                           ainda que o 'use client' esteja lá em cima 
    //                                                           **REVER**       
    const [Contar, setContar] = useState(0)

    useEffect(() => {
        const countStored = localStorage.getItem('Contar')
        if (countStored) setContar(parseInt(countStored))
    }, [])

    function atualizar(novoValor: number) {
        if(novoValor < 0 || novoValor > 10) return
        setContar(novoValor)
        setHistorico([...historico, novoValor])
        // acrescenta a lista do historico o novo valor
        localStorage.setItem('Contar', novoValor.toString())
    }


    let cor = 'text-red-700'
    if (Contar >= 8) cor = 'text-green-700'
    else if (Contar >= 4) cor = 'text-yellow-300'

    const [historico, setHistorico] = useState<number[]>([])

    return (
        
    <div>

        <h2 className={`items-center text-center text-7xl mb-7 ${cor}`}>{Contar}</h2> 
        {/* formato diferente para poder usar a variavel cor */}
        <div className='flex gap-5'>
            {/* troquei a função para a atualizar (antes era a setContar) para que o localStorage funcionasse */}
            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => atualizar(Contar + 1)}
                >
                Incrementar
            </button>

            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => atualizar(Contar - 1)}
                >
                
                Decrementar</button>
            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => atualizar(0)}
                >
                Reset
            </button>

        </div>

        <ul className='list-disc ml-8 mt-8'>
            {historico.map((valor, index) => (
                <li key={index}>{valor}</li>
            

            ))}

        </ul>

        <button
            className='p-4 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
            onClick={() => setHistorico([])}
            >
        Limpar lista
        </button>

        
            
        
    </div>
  )
}
