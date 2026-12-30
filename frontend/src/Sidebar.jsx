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
        <nav className="flex gap-1 overflow-x-auto bg-white p-4 md:min-h-screen md:w-56 md:flex-col">
            <p className="hidden px-3 pb-4 text-xl font-bold text-emerald-700 md:block">
                Momentum
            </p>

            {items.map((item) => (
                <button
                    key={item.name}
                    onClick={() => onSelect(item.name)}
                    aria-current={page === item.name ? 'page' : undefined}
                    className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 ${page === item.name
                            ? 'bg-emerald-100 font-medium text-emerald-900'
                            : 'text-stone-600 hover:bg-stone-100'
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