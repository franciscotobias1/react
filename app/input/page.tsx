'use client'

import {useState} from 'react'

const tecnologias = ['React', 'JavaScript','HTML', 'CSS']


export default function InputPage() {
    const [texto, setTexto] = useState('')
    const [tecnologia, setTecnologia] = useState(tecnologias[0])
    const [tarefa, setTarefa] = useState('')
    const [tarefas, setTarefas] = useState<string[]>([])
    const [editando, setEditando] = useState<number | null>(null)






    function adicionar() {
        if (tarefa.trim() === '') return
        if (editando !== null) {
            setTarefas(tarefas.map((t, i) => (i === editando ? tarefa : t)))
            setEditando(null)
        } else {
            setTarefas([...tarefas, tarefa])
        }
        setTarefa('')
    }
    function apagar(index: number) {
        setTarefas(tarefas.filter((_, i) => i !== index))
        if (editando === index) {
            setEditando(null)
            setTarefa('')
        }
    }
    
    function editar(index: number) {
        setTarefa(tarefas[index])
        setEditando(index)
    }
    return (
        <div className='min-w-md'>
            <input
                type='text'
                className='p-3 w-full bg-white text-amber-950 rounded-2xl'
                placeholder='Escreve alguma coisa'
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />

            <p className='mt-5 text-xl break-words'>{texto}</p>

            <p className='mt-10 text-xl'>Seleciona uma tecnologia!</p>
            <select
                className='p-3 w-full bg-white text-amber-950 rounded-2xl'
                value={tecnologia}
                onChange={(e) => setTecnologia(e.target.value)}
            >
                {tecnologias.map((t) => (
                    <option key={t} value={t}>{t}</option>
                ))}
            </select>

            <p className='mt-5 text-xl'>Escolheste: {tecnologia}</p>

            <div className='flex gap-3 mt-10'>
                <input
                    type='text'
                    className='p-3 w-full bg-white text-amber-950 rounded-2xl'
                    placeholder='Nova tarefa'
                    value={tarefa}
                    onChange={(e) => setTarefa(e.target.value)}
                />
                <button
                    className='p-3 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
                    onClick={adicionar}
                >
                    {editando !== null ? 'Guardar' : 'Inserir'}
                </button>
            </div>

            <ul className='list-disc ml-6 mt-5'>
                {tarefas.map((t, index) => (
                    <li key={index} className='break-words'>
                        {t}
                        <button
                            className='ml-3 px-2 bg-white text-amber-950 rounded-xl hover:bg-yellow-200'
                            onClick={() => editar(index)}
                        >
                            Editar
                        </button>
                        <button
                            className='ml-2 px-2 bg-white text-amber-950 rounded-xl hover:bg-yellow-200'
                            onClick={() => apagar(index)}
                        >
                            Apagar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}







