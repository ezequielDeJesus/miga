import { useState } from 'react'
import { motion } from 'framer-motion'

const cards = [
    { id: 1, title: 'Qual imagem mais combina com o seu casamento?', icon: 'local_florist', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcf4pEzkWLXxNIPmB4pZcQeWJRahfsFWgt7lQ8yF_olgPFsiRbBbCb7hSZvxYyZP8bhzUe_Hr9lIpVzMDw4rDhZ7uO_m7vQKN8HGWMYbW3G-SF7DDo-46WlGiw5UrlQME2pRlRtAwGyIeDrv300hyMZzqRhle2YNEvVliHFRwTHiJeDeOTrwGPC2Z7AK5QSpnDRhIrPQHb6LV-4W7TccQA1YQrZeyTOGHVVrysTu3GNClIYXMIv71mupW24PhGniSvAQJQOEwNqSrx', size: 'tall' },
    { id: 2, title: 'Qual foto transmite mais a energia que você quer?', icon: 'lightbulb', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=500', size: 'standard' },
    { id: 3, title: 'Qual cenário você consegue se imaginar vivendo?', icon: 'location_on', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=500', size: 'square' },
    { id: 4, title: 'Qual composição te chama mais atenção?', icon: 'texture', img: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=500', size: 'extra-tall' },
]

const Moodboard = () => {
    const [flipped, setFlipped] = useState({})

    const toggleFlip = (id) => {
        setFlipped(prev => ({ ...prev, [id]: !prev[id] }))
    }

    return (
        <div className="pb-10">
            {/* Editorial Header Section */}
            <section className="text-center pt-8 pb-10 px-6">
                <h2 className="font-handwritten text-5xl text-primary mb-1">Moodboard</h2>
                <div className="overflow-hidden">
                    <h1 className="text-4xl font-black tracking-[0.2em] uppercase scale-x-125 inline-block">BRANDING</h1>
                </div>
                <div className="w-12 h-1 bg-primary mx-auto mt-6 rounded-full opacity-60"></div>
                <p className="mt-6 text-sm tracking-wide max-w-xs mx-auto opacity-70">
                    Inspire-se e defina cada detalhe estético do seu grande dia através das nossas curadorias.
                </p>
            </section>

            {/* Interactive Grid */}
            <section className="px-4 grid grid-cols-2 gap-4 max-w-3xl mx-auto">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className={`perspective-1000 cursor-pointer ${card.size === 'tall' ? 'aspect-[3/5]' :
                                card.size === 'extra-tall' ? 'aspect-[4/5] -mt-10' :
                                    card.size === 'square' ? 'aspect-square' : 'aspect-[3/4]'
                            }`}
                        onClick={() => toggleFlip(card.id)}
                    >
                        <motion.div
                            className="w-full h-full relative"
                            initial={false}
                            animate={{ rotateY: flipped[card.id] ? 180 : 0 }}
                            transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            {/* Front */}
                            <div
                                className="absolute inset-0 backface-hidden rounded-xl overflow-hidden shadow-lg bg-wedding-card"
                                style={{ backfaceVisibility: 'hidden' }}
                            >
                                <img src={card.img} className="w-full h-full object-cover" alt="Mood" />
                            </div>

                            {/* Back */}
                            <div
                                className="absolute inset-0 backface-hidden rounded-xl bg-primary flex flex-col items-center justify-center p-6 text-center shadow-lg"
                                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            >
                                <span className="material-symbols-outlined text-white/50 mb-4 scale-125">{card.icon}</span>
                                <p className="text-white font-semibold text-sm leading-snug">{card.title}</p>
                                <button className="mt-6 px-4 py-2 bg-white/20 rounded-full text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white/30 transition-colors">
                                    Responder
                                </button>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default Moodboard
