import { useState } from 'react'
import Dashboard from './Dashboard.jsx'
import Sidebar from './Sidebar.jsx'

function App() {
  // Remembers which menu item is open.
  const [page, setPage] = useState('Dashboard')

  return (
    <div className="min-h-screen bg-night text-stone-100 md:flex">
      <Sidebar page={page} onSelect={setPage} />

      <main className="flex-1 p-6 md:p-10">
        <p className="glow-title mb-6 text-5xl font-extrabold">Momentum</p>
        {page === 'Dashboard' ? (
          <Dashboard />
        ) : (
          <div>
            <h1 className="text-3xl font-bold">{page}</h1>
            <p className="mt-2 text-stone-400">We will build this page later.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
