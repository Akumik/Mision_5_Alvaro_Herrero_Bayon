import luffy from '../assets/luffy.jpg'
import zoro from '../assets/zoro.jpg'
import sanji from '../assets/sanji.jpg'
import nami from '../assets/nami.jpg'

const personajes = [
  { img: luffy, name: 'Monkey D. Luffy', rol: 'Capitán', reward: '3.000.000.000' },
  { img: zoro, name: 'Roronoa Zoro', rol: 'Espadachín', reward: '1.111.000.000' },
  { img: nami, name: 'Nami', rol: 'Navegante', reward: '366.000.000' },
  { img: sanji, name: 'Sanji', rol: 'Cocinero', reward: '1.032.000.000' },
]

export default function Characters() {
  return (
    <section id="characters" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="font-pirata text-4xl md:text-5xl">Personajes destacados</h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {personajes.map((p) => (
          <article key={p.name} className="rounded-2xl border-2 p-6 text-center shadow-sello">
            <p className="font-pirata text-2xl">SE BUSCA</p>
            <img src={p.img} alt={`Imagen de ${p.name}`} className="my-3 aspect-square w-full rounded-x1 border-2 object-cover"/>
            <h3 className="text-xl font-bold">{p.name}</h3>
            <p className="text-tinta/80 dark:text-espuma/80">{p.rol}</p>
            <p className="mt-2 font-bold text-coral dark:text-sombrero">฿ {p.reward}</p>
          </article>
        ))}
      </div>
    </section>
  )
}