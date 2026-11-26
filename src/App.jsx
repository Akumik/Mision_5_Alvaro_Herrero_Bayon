import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-slate-100">
      <h1 className="p-8 text-center text-3xl front-bold">
        Grimmorio Funciona
      </h1>
    </main>
  )
}

export default App
