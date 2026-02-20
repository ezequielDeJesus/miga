import BottomNav from './BottomNav'

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col scrapbook-bg max-w-md mx-auto relative shadow-2xl bg-background-light">
            {/* Top Header */}
            <header className="flex items-center justify-between p-4 pt-6 bg-white/50 backdrop-blur-md sticky top-0 z-40 border-b border-primary/10">
                <button className="size-10 flex items-center justify-center bg-white/50 rounded-full border border-primary/10">
                    <span className="material-symbols-outlined text-primary">menu</span>
                </button>
                <h1 className="text-2xl font-bold tracking-tighter text-primary italic">Miga</h1>
                <button className="size-10 flex items-center justify-center bg-white/50 rounded-full border border-primary/10 relative">
                    <span className="material-symbols-outlined text-primary">notifications</span>
                    <span className="absolute top-2 right-2 size-2 bg-primary rounded-full"></span>
                </button>
            </header>

            <main className="flex-1 pb-32">
                {children}
            </main>

            <BottomNav />
        </div>
    )
}

export default Layout
