import ContadorPersonalizado from '@/components/ContadorLikes/ContadorLikes'

const tecnologias = ['React', 'JavaScript', 'HTML', 'CSS']

export default function LikesPage() {
    return (
        <div>
            <h2 className='text-2xl mb-5'>Dá like às tecnologias</h2>
            <ul className='flex flex-col gap-4'>
                {tecnologias.map((t) => (
                    <li key={t} className='flex items-center gap-4'>
                        <span className='text-xl'>{t}</span>
                        <ContadorPersonalizado title={t} />
                    </li>
                ))}
            </ul>
        </div>
    )
}