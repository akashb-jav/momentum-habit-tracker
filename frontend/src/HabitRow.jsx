import { Check } from 'lucide-react'

const sparks = [
  { angle: '0deg', color: 'bg-green-400' },
  { angle: '60deg', color: 'bg-red-400' },
  { angle: '120deg', color: 'bg-blue-400' },
  { angle: '180deg', color: 'bg-green-400' },
  { angle: '240deg', color: 'bg-red-400' },
  { angle: '300deg', color: 'bg-blue-400' },
]

function HabitRow({ habit, onToggle }) {
  return (
    <button
      onClick={() => onToggle(habit.id)}
      aria-pressed={habit.done}
      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left ${
        habit.done
          ? 'border-green-700 bg-forest'
          : 'border-line bg-panel hover:border-stone-500'
      }`}
    >
      <span
        className={`relative flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${
          habit.done ? 'border-green-300 bg-green-300' : 'border-stone-500'
        }`}
      >
        {habit.done && (
          <>
            <Check size={18} strokeWidth={3} className="animate-pop text-forest" />
            {sparks.map((spark) => (
              <span
                key={spark.angle}
                style={{ '--angle': spark.angle }}
                className={`animate-spark absolute size-1.5 rounded-full ${spark.color}`}
              />
            ))}
          </>
        )}
      </span>
      <span className="font-medium">{habit.name}</span>
    </button>
  )
}

export default HabitRow
