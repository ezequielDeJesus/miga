import { motion } from 'framer-motion'

const themes = [
    { id: 1, name: 'Rústico', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFX34j3-V8_DS2HwX5QmjPyTpo_B-3_qr8n2fPbQQAwuP-r_6G74DdgthVveViKE3MINTRYPt9k2qHtHMXBLyn-hqKOChvJ68CLhNCvRvOYUFetfG8FgxCjlbhGbJWMg5Y2gWP_lKvW_TYepn43yCqhMY9gyJJotKlWQmC_O3e_JujFynnkpz1YM6LpSDXchsLnRCU9hQHNqiqRUZTzfOG0ssGXWWO-BQvcq1f4XMJoY66XDeRZ3_cinK1kd5kHdnaz4xh17xKl9Zk' },
    { id: 2, name: 'Clássico', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhYuJFfBeJ9cx4C9Q_NcfjAE9Q69OkJLSIDn-G37UF00R_4wc7rVwtCCScil8IjbrjUIrmmGXl8-vd2QXuJu-s31CkVs4IX7tFqw8BEDtS2BdKHJuUviHdMtiLWasuawhSXGoYkc9jcxiIixretaHVNNBbDuQTVYaEZjKxMVvoNQvvsZd4VKx2l2A1-NCI-RMs3QF8tfyyVY60N1MdAWzpwd9g9_reMYsoUjyovLmN0dPebs594B2CZEAbGZuiMjxrYDIyGD4t3bG5' },
    { id: 3, name: 'Boho Chic', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUhH6IhNk0X31kKra_raML6KW6B9GH5lmQKr1HnpYkKBCLqGI7g6FpAf-M6zo-HKbOsO-Yvc6cwWidse0Hc8Nd08dE0-x4JcLTVwd69D649ueUz6KLUTK4gwcAAKDfCeEz1pyc54QbYHqpjH5e1zMIMyIz-6BgnzmN_aJ6RDiIFcAOocsVfS76pR9h27RW0YN5SRW8SfPZFerqd0hTZcoKFcCy82tl8bLU4F3v94mcF5sso_icbS4yQ7m9OvONI_60MBEv5GpYM5s2' },
]

const Decorador = () => {
    return (
        <div className="pb-10">
            <div className="px-6 pt-8 pb-4 relative">
                <div className="washi-tape absolute -top-2 left-6 px-4 py-1 z-10">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-primary">Studio Criativo</span>
                </div>
                <h2 className="text-3xl font-extrabold leading-tight">Decorador de <br /><span className="underline decoration-wavy decoration-primary/30">Sonhos</span></h2>
                <p className="text-sm opacity-60 mt-2 font-medium">Visualize o seu evento perfeito com IA</p>
            </div>

            {/* Main Display Canvas */}
            <div className="px-4 mt-4">
                <motion.div
                    initial={{ rotate: 1 }}
                    whileHover={{ rotate: 0 }}
                    className="p-3 bg-wedding-card rounded-xl shadow-xl border border-primary/5 relative"
                >
                    <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-background-light relative group">
                        <img
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqXEsxlqd5vWPN1mxWOlozP7ZZGdmqE40R5K8mS6mt5k890AkNp6fY80PDNjZqRTzUpTwavQfOhwmnni-fZyziTFanZcu7zQb79R3M9lMjksNrL8NMoHgThNN-X6rfe0QiViofNwxm_p1tW2YqrOpkM2s8HeRYCRHgBIWOkeOgwv7p6T2S8LrT9iFYepp6o7rseCR2LS5gYR4EhTibp3keBEBvrWbiSithvJBOq1UkkX4jWmJBj6puuo-rZ4nx2tumAH24k1TXSFu_"
                            alt="Decoration"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg">
                            <span className="material-symbols-outlined text-primary text-xl">auto_fix_high</span>
                        </div>
                    </div>
                    <div className="mt-4 px-2 pb-2">
                        <p className="text-sm font-medium italic flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">edit</span>
                            Visualização: Jardim Encantado
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Theme Selection */}
            <section className="mt-12">
                <div className="px-6 flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">Escolha seu Estilo</h3>
                    <span className="material-symbols-outlined text-primary/40">draw</span>
                </div>
                <div className="flex gap-4 overflow-x-auto px-6 pb-6 no-scrollbar">
                    {themes.map(theme => (
                        <button key={theme.id} className="flex-shrink-0 w-32 group text-left">
                            <div className="aspect-square rounded-xl overflow-hidden mb-2 border-4 border-white shadow-md group-focus:border-primary transition-all relative">
                                <img src={theme.img} className="w-full h-full object-cover" alt={theme.name} />
                                <div className="absolute inset-0 bg-primary/10 group-focus:bg-transparent"></div>
                            </div>
                            <p className="text-xs font-bold text-center">{theme.name}</p>
                        </button>
                    ))}
                </div>
            </section>

            <div className="px-6 mt-4">
                <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-3">
                    <span className="material-symbols-outlined">magic_button</span>
                    Gerar Magia
                </button>
            </div>
        </div>
    )
}

export default Decorador
