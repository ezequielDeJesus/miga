import { Link, useLocation } from 'react-router-dom'

const navItems = [
    { path: '/moodboard', label: 'Moodboard', icon: 'book' },
    { path: '/', label: 'Início', icon: 'home' },
    { path: '/provador', label: 'Provador', icon: 'checkroom' },
    { path: '/chat', label: 'Chat', icon: 'chat' },
    { path: '/decorador', label: 'Decorador', icon: 'palette' },
    { path: '/perfil', label: 'Perfil', icon: 'person' },
]

const BottomNav = () => {
    const location = useLocation()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <div className="w-full max-w-md bg-white/90 backdrop-blur-md border-t border-primary/10 flex justify-around items-center px-2 pb-6 pt-3 paper-shadow pointer-events-auto">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 opacity-60 hover:opacity-100'
                                }`}
                        >
                            <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>
                                {item.icon}
                            </span>
                            <span className="text-[8px] font-bold uppercase tracking-tighter">
                                {item.label}
                            </span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}

export default BottomNav
