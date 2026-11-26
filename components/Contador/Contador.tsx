'use client'
import React from 'react'
import {useState} from 'react'



export default function ContadorPage() {


    //gestao de estados

    const [Contar, setContar] = useState(0)




    return (
        
    <div>

        <h2 className='items-center text-center text-7xl mb-7'>{Contar}</h2>
        <div className='flex gap-5'>
        
            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => setContar(Contar + 1)}
                >
                Incrementar
            </button>

            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => setContar(Contar - 1)}
                >
                
                Decrementar</button>
            <button 
                className='p-4  bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                onClick={() => setContar(0)}
                >
                Reset
            </button>

        </div>

        
            
        
    </div>
  )
}
