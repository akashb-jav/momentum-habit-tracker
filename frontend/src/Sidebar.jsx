import {
    LayoutDashboard,
    ListChecks,
    CalendarDays,
    ChartColumn,
    Trophy,
    Timer,
    User,
    Settings,
} from 'lucide-react'
import { tap } from './feedback.js'

const items = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'My Habits', icon: ListChecks },
    { name: 'Calendar', icon: CalendarDays },
    { name: 'Analytics', icon: ChartColumn },
    { name: 'Achievements', icon: Trophy },
    { name: 'Focus Mode', icon: Timer },
    { name: 'Profile', icon: User },
    { name: 'Settings', icon: Settings },
]

function Sidebar({ page, onSelect }) {
    return (
        <nav className="flex gap-1 overflow-x-auto border-line bg-panel p-4 md:border-r md:min-h-screen md:w-56 md:flex-col">
            {items.map((item) => (
                <button
                    key={item.name}
                    onClick={() => {
                        tap()
                        onSelect(item.name)
                    }}
                    aria-current={page === item.name ? 'page' : undefined}
                    className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 ${page === item.name
                            ? 'bg-forest font-medium text-white'
                            : 'text-stone-400 hover:bg-line hover:text-white'
                        }`}
                >
                    <item.icon size={20} />
                    {item.name}
                </button>
            ))}
        </nav>
    )
}

export default Sidebar