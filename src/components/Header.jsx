export default function Header(){
    return(
        <header className="sticky top-0 border-b-2 bg-papel dark:bg-noche">
            <div className="mx-auto flex max-w-6x1 flex-col items-center gap-2 px-4 py-3 md:flex-row md:justify-between">
                <a href="#" className="font-pirata text-3x1">Log Pose</a>

                <nav className="flex gap-4 text-sm font-bold md:gap-6 md:text-base">
                    <a href="#characters" className="hover:underline">Personajes</a>
                    <a href="#fruits" className="hover:underline">Frutas</a>
                    <a href="#isles" className="hover:underline">Islas</a>
                    <a href="#boats" className="hover:underline">Barcos</a>
                </nav>
            </div>
        </header>
    )
}