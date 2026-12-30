import { useEffect, useState } from 'react'
import { celebrate, tap } from './feedback.js'
import HabitRow from './HabitRow.jsx'

const API_URL = 'http://127.0.0.1:8000'

const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
})

// Samples to design with. Real habits will come from the database.
const sampleHabits = [
    { id: 1, name: 'Drink water', done: false },
    { id: 2, name: 'Read 10 pages', done: false },
    { id: 3, name: 'Practise subnetting', done: false },
]

function Dashboard() {
    const [quote, setQuote] = useState('Loading your quote...')
    const [habits, setHabits] = useState(sampleHabits)

    // Ask the backend for a quote once, when this page opens.
    useEffect(() => {
        fetch(`${API_URL}/api/quote`)
            .then((response) => response.json())
            .then((data) => setQuote(data.message))
            .catch(() => setQuote('No quote. Is the backend running?'))
    }, [])

    const done = habits.filter((habit) => habit.done).length
    const left = habits.length - done
    const percent = Math.round((done / habits.length) * 100)

    // Flip one habit between done and not done, and leave the others alone.
    function toggleHabit(id) {
        const clicked = habits.find((habit) => habit.id === id)
        if (clicked.done) tap()
        else celebrate()

        setHabits(
            habits.map((habit) =>
                habit.id === id ? { ...habit, done: !habit.done } : habit,
            ),
        )
    }

    return (
        <div className="max-w-3xl">
            <h1 className="glow-title text-3xl font-bold">Hello, Akash</h1>
            <p className="mt-1 text-stone-400">{today}</p>

            <p className="mt-6 rounded-2xl bg-navy p-6 text-lg">{quote}</p>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-forest p-5">
                    <p key={done} className="animate-pop origin-left text-4xl font-bold">
                        {done}
                    </p>
                    <p className="mt-1 text-green-100">Done today</p>
                </div>
                <div className="rounded-2xl bg-crimson p-5">
                    <p key={left} className="animate-pop origin-left text-4xl font-bold">
                        {left}
                    </p>
                    <p className="mt-1 text-red-100">Left to do</p>
                </div>
            </div>

            <section className="mt-8">
                <div className="flex items-baseline justify-between">
                    <h2 className="text-lg font-semibold">Today's habits</h2>
                    <p className="text-stone-400">{percent}%</p>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                    <div
                        style={{ width: `${percent}%` }}
                        className="h-full rounded-full bg-green-500 transition-all duration-500"
                    />
                </div>

                <div className="mt-4 space-y-3">
                    {habits.map((habit) => (
                        <HabitRow key={habit.id} habit={habit} onToggle={toggleHabit} />
                    ))}
                </div>

                {left === 0 && (
                    <p role="status" className="animate-pop mt-4 text-lg font-semibold text-green-400">
                        All done for today. Great work!
                    </p>
                )}
            </section>
        </div>
    )
}

export default Dashboard
