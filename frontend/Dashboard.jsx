import { useEffect, useState } from 'react'

const API_URL = 'http://127.0.0.1:8000'

const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
})

function Dashboard() {
    const [quote, setQuote] = useState('Loading your quote...')

    // Ask the backend for a quote once, when this page opens.
    useEffect(() => {
        fetch(`${API_URL}/api/quote`)
            .then((response) => response.json())
            .then((data) => setQuote(data.message))
            .catch(() => setQuote('No quote. Is the backend running?'))
    }, [])

    return (
        <div>
            <h1 className="text-3xl font-bold">Hello, Akash</h1>
            <p className="mt-1 text-stone-600">{today}</p>

            <p className="mt-6 rounded-2xl bg-emerald-700 p-6 text-lg text-white">
                {quote}
            </p>

            <section className="mt-6 rounded-2xl bg-white p-6">
                <h2 className="text-lg font-semibold">Today's habits</h2>
                <p className="mt-2 text-stone-600">
                    No habits yet. You will add your first one in Phase 2.
                </p>
            </section>
        </div>
    )
}

export default Dashboard