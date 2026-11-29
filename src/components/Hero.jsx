import banderamugiwara from '../assets/banderamugiwara.jpg'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-pirata text-5xl lg:text-7xl">
          One Piece Wiki
        </h1>
        <p className="mt-4 text-lg text-tinta/80 dark:text-espuma/80">
          Piratas, frutas del diablo, islas y barcos de la Grand Line en una sola wiki.
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex gap-2">
          <label htmlFor="searchBar" className="sr-only">Buscar en la wiki</label>
          <input id="searchBar" type="search" placeholder="Buscar..."
            className="w-full rounded-full border-2 bg-transparent px-4 py-3"/>
          <button type="button" className="cursor-pointer rounded-full bg-sombrero px-5 font-bold text-tinta">
            Buscar
          </button>
        </form>
      </div>
      
      <div className="mx-auto w-full max-w-sm rounded-2xl border-2 p-6 text-center shadow-sello">
        <p className="font-pirata text-5xl">SE BUSCA</p>
        <img src={banderamugiwara} alt="Bandera Pirata" className="my-4 aspect-square w-full rounded-xl border-2 object-cover" />
        <p className="text-xl font-bold">Tu próxima búsqueda</p>
        <p className="mt-2 text-2xl font-bold text-coral dark:text-sombrero">฿ 3.000.000.000</p>
      </div>
    </section>
  )
}