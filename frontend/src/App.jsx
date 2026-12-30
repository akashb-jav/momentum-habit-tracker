import { useState } from 'react'
import { Activity } from 'lucide-react'

// Where the backend lives: this computer (127.0.0.1), port 8000.
const API_URL = 'http://127.0.0.1:8000'

const today = new Date().toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

function App() {
  // State is the page's memory. When it changes, React redraws the page.
  const [result, setResult] = useState(null)

  // Send one request to the backend and time the round trip, like ping.
  async function checkBackend() {
    const start = performance.now()
    try {
      const response = await fetch(`${API_URL}/api/health`)
      if (!response.ok) throw new Error(`Status ${response.status}`)
      const data = await response.json()
      const ms = Math.round(performance.now() - start)
      setResult({ ok: true, text: `${data.message} (${ms} ms)` })
    } catch {
      setResult({
        ok: false,
        text: 'No reply. Is the backend running on port 8000?',
      })
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 p-6 text-stone-900">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2 text-emerald-700">
          <Activity size={24} />
          <span className="font-semibold">Momentum</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold">Hello, Akash</h1>
        <p className="mt-1 text-stone-600">{today}</p>

        <button
          onClick={checkBackend}
          className="mt-8 w-full rounded-lg bg-emerald-700 px-4 py-3 font-medium text-white hover:bg-emerald-800"
        >
          Check the backend
        </button>

        {result && (
          <p
            role="status"
            className={`mt-4 ${result.ok ? 'text-emerald-700' : 'text-red-700'}`}
          >
            {result.text}
          </p>
        )}
      </div>
    </main>
  )
}

export default App
