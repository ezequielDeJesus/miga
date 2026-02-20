import { motion } from 'framer-motion'

const posts = [
    { id: 1, title: 'Wild Romance', description: 'Tuscan-inspired tablescapes featuring dried lavender and olive branches.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCevnjIGaUDmc-qthGmFSH0ZjE9fwrySUEgru_NQ6zmcdZKhj5jiSei-GJfi_BKgzxQkwmbQbuNbKE0p9azG4cLSU2GZu7dqGel3QdTGxxEUgWO2BuHYM_tFhAotlQjkISZM_Ie8n7gStHJikkU9MtCuQenF5AKnrUGWUWmcVSwGkzKFwe3rN4F8eijXk1GMdYQjTMAEP8iPpQ4avOOzhRTIic-4NGIEuEestkpvE4nt4eIXR85bnhnnbFQOOn74jFJq6YEX3IZeQ14', category: 'Moodboard: Summer in Italy' },
    { id: 2, title: 'Gilded Minimalism', description: 'Minimal crystal glassware paired with gold-leaf accents for a quiet luxury feel.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCevnjIGaUDmc-qthGmFSH0ZjE9fwrySUEgru_NQ6zmcdZKhj5jiSei-GJfi_BKgzxQkwmbQbuNbKE0p9azG4cLSU2GZu7dqGel3QdTGxxEUgWO2BuHYM_tFhAotlQjkISZM_Ie8n7gStHJikkU9MtCuQenF5AKnrUGWUWmcVSwGkzKFwe3rN4F8eijXk1GMdYQjTMAEP8iPpQ4avOOzhRTIic-4NGIEuEestkpvE4nt4eIXR85bnhnnbFQOOn74jFJq6YEX3IZeQ14', category: 'Indicação: Decor' },
]

const Perfil = () => {
    return (
        <div className="pb-10">
            {/* Search Bar / Filters */}
            <div className="px-6 pt-8 pb-4">
                <div className="flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-primary/10 mb-6">
                    <span className="material-symbols-outlined text-primary/40">search</span>
                    <input type="text" placeholder="Buscar indicações..." className="bg-transparent border-none focus:ring-0 text-sm flex-1" />
                </div>
                <h2 className="text-2xl font-800">Seu <span className="italic text-primary">Catalog</span></h2>
            </div>

            {/* Feed */}
            <div className="space-y-8 px-6 mt-4">
                {posts.map((post) => (
                    <article key={post.id} className="flex flex-col group">
                        <div className="relative overflow-hidden rounded-xl shadow-lg aspect-[4/5] bg-wedding-card/10">
                            <img src={post.img} className="w-full h-full object-cover" alt={post.title} />
                            <button className="absolute bottom-4 right-4 bg-white/30 backdrop-blur-md p-2 rounded-full hover:bg-white/50 transition-colors">
                                <span className="material-symbols-outlined text-primary">favorite</span>
                            </button>
                        </div>
                        <div className="mt-4 px-2">
                            <h3 className="font-serif text-lg text-stone-700 leading-tight text-primary font-bold">{post.title}</h3>
                            <p className="text-sm font-light mt-1 opacity-70">{post.description}</p>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                                    {post.category}
                                </span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default Perfil
