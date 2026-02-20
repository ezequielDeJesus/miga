import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'

const dresses = [
    { id: 1, name: 'Clássico Minimalista', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcf4pEzkWLXxNIPmB4pZcQeWJRahfsFWgt7lQ8yF_olgPFsiRbBbCb7hSZvxYyZP8bhzUe_Hr9lIpVzMDw4rDhZ7uO_m7vQKN8HGWMYbW3G-SF7DDo-46WlGiw5UrlQME2pRlRtAwGyIeDrv300hyMZzqRhle2YNEvVliHFRwTHiJeDeOTrwGPC2Z7AK5QSpnDRhIrPQHb6LV-4W7TccQA1YQrZeyTOGHVVrysTu3GNClIYXMIv71mupW24PhGniSvAQJQOEwNqSrx' },
    { id: 2, name: 'Boho Dream', img: 'https://images.unsplash.com/photo-1594553501306-38f38f972b9a?q=80&w=500' },
]

const Provador = () => {
    const { selectedDress, setSelectedDress } = useApp()

    return (
        <div className="flex flex-col min-h-[70vh]">
            {/* Header Section */}
            <div className="px-6 py-8">
                <h2 className="text-3xl font-800 leading-tight">Provador <br /><span className="italic text-primary">Mágico</span></h2>
                <p className="text-sm opacity-60 mt-2">Veja como você ficaria no seu grande dia</p>
            </div>

            {/* Main Display */}
            <div className="flex-1 px-4 flex items-center justify-center">
                <div className="relative w-full max-w-[280px]">
                    {/* Polaroid Card */}
                    <motion.div
                        layoutId="preview"
                        className="p-3 pb-12 bg-white rounded-sm paper-shadow transform rotate-2 relative overflow-hidden"
                    >
                        <div className="aspect-[3/4] bg-[#fcf8f9] overflow-hidden rounded-sm relative">
                            {selectedDress ? (
                                <img src={selectedDress.img} className="w-full h-full object-cover" alt="Selected" />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-primary/30 p-8 text-center">
                                    <span className="material-symbols-outlined text-5xl mb-2">add_a_photo</span>
                                    <p className="text-xs font-bold uppercase tracking-widest leading-relaxed">Selecione um vestido abaixo</p>
                                </div>
                            )}
                        </div>
                        {/* Washi Tape */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 washi-tape opacity-50 rotate-3"></div>
                    </motion.div>
                </div>
            </div>

            {/* Selector Section */}
            <div className="bg-white/50 backdrop-blur-md rounded-t-[32px] p-6 mt-8 border-t border-primary/10">
                <h3 className="font-bold text-sm uppercase tracking-widest text-primary/60 mb-4">Opções Disponíveis</h3>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {dresses.map(dress => (
                        <button
                            key={dress.id}
                            onClick={() => setSelectedDress(dress)}
                            className={`flex-shrink-0 w-20 aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedDress?.id === dress.id ? 'border-primary scale-105 shadow-lg' : 'border-transparent opacity-60'
                                }`}
                        >
                            <img src={dress.img} className="w-full h-full object-cover" alt={dress.name} />
                        </button>
                    ))}
                    <button className="flex-shrink-0 w-20 aspect-square rounded-xl border-2 border-dashed border-primary/20 flex items-center justify-center text-primary/40">
                        <span className="material-symbols-outlined">add</span>
                    </button>
                </div>

                <button className="w-full bg-primary text-white py-4 rounded-xl font-bold mt-4 shadow-lg shadow-primary/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">magic_button</span>
                    Processar Look Mágico
                </button>
            </div>
        </div>
    )
}

export default Provador
