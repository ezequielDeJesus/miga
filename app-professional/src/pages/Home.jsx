import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
    return (
        <div className="px-6 py-8 relative">
            {/* Hero / Countdown */}
            <div className="text-center relative mb-12">
                <div className="absolute top-0 left-0 opacity-30 rotate-12">
                    <span className="material-symbols-outlined text-4xl text-primary">auto_awesome</span>
                </div>
                <h2 className="font-handwritten text-3xl text-primary mb-1">150 dias para o grande dia</h2>
                <p className="font-sketch text-xl">Oi, Beatriz! O que vamos planejar hoje?</p>
            </div>

            {/* Main Feature Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-24 relative mt-4">
                {/* Card 1: Provador Mágico */}
                <motion.div
                    whileHover={{ rotate: 0 }}
                    initial={{ rotate: -3 }}
                    className="relative z-20"
                >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-5 washi-tape z-10 opacity-70 rotate-3"></div>
                    <Link to="/provador" className="block p-2 pb-4 rounded-sm paper-shadow border-b-2 border-r border-black/5 bg-[#ffeaea]">
                        <div className="aspect-square bg-[#fcf8f9] mb-2 overflow-hidden rounded-sm">
                            <img
                                alt="Bridal Dress"
                                className="w-full h-full object-cover grayscale-[10%]"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcf4pEzkWLXxNIPmB4pZcQeWJRahfsFWgt7lQ8yF_olgPFsiRbBbCb7hSZvxYyZP8bhzUe_Hr9lIpVzMDw4rDhZ7uO_m7vQKN8HGWMYbW3G-SF7DDo-46WlGiw5UrlQME2pRlRtAwGyIeDrv300hyMZzqRhle2YNEvVliHFRwTHiJeDeOTrwGPC2Z7AK5QSpnDRhIrPQHb6LV-4W7TccQA1YQrZeyTOGHVVrysTu3GNClIYXMIv71mupW24PhGniSvAQJQOEwNqSrx"
                            />
                        </div>
                        <h3 className="font-sketch text-base font-bold text-center leading-tight">Provador Mágico</h3>
                    </Link>
                </motion.div>

                {/* Card 2: Chat com a Miga */}
                <motion.div
                    whileHover={{ rotate: 0 }}
                    initial={{ rotate: 6 }}
                    className="relative z-10"
                >
                    <Link to="/chat" className="block p-2 pb-4 rounded-sm paper-shadow border-b-2 border-r border-black/5 bg-[#ffeaea]">
                        <div className="aspect-square bg-primary/10 mb-2 overflow-hidden rounded-sm flex flex-col items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-4xl mb-1">forum</span>
                            <span className="text-[8px] font-bold uppercase tracking-widest">Always Here</span>
                        </div>
                        <h3 className="font-sketch text-base font-bold text-center leading-tight text-primary">Chat com a Miga</h3>
                    </Link>
                    <div className="absolute -top-2 -right-2 bg-primary text-white p-1.5 rounded-full shadow-md scale-90">
                        <span className="material-symbols-outlined text-[10px] block">favorite</span>
                    </div>
                </motion.div>

                {/* Card 3: Decorador de Sonhos */}
                <motion.div
                    whileHover={{ rotate: 0 }}
                    initial={{ rotate: 2 }}
                    className="relative z-30"
                >
                    <Link to="/decorador" className="block p-2 pb-4 rounded-sm paper-shadow border-b-2 border-r border-black/5 bg-[#ffeaea]">
                        <div className="aspect-square bg-[#fcf8f9] mb-2 overflow-hidden rounded-sm">
                            <img
                                alt="Wedding Flowers"
                                className="w-full h-full object-cover grayscale-[15%]"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs8JoTSQZqHfvQidUVq4CsXNqUWS1PJPLBbs9EYDeXXdVnn_9iTXv6zxFSoegCta_rYR7GtAEsj-ZT68GqkoCV6_eauElbVB3j1jli4RxPvyWpfrKHg0vtcvtgvmdodAz4akUIUfPYS-H2B3MtfF8PSkX-WOxqf1f9AI3gmK_lfsjdv5fOB_uJLjMnVetkHH9Hu9kSN7TOVqwtmI0bj63KG_-ft3ejdx4LLSuJkKPWAWELQRqsHY6-VRqXJ9Q0pSBqkt6lXluS3j8N"
                            />
                        </div>
                        <h3 className="font-sketch text-base font-bold text-center leading-tight">Decorador de Sonhos</h3>
                    </Link>
                    <div className="absolute -bottom-2 -left-3 text-primary/40 rotate-12">
                        <span className="material-symbols-outlined text-3xl">favorite</span>
                    </div>
                </motion.div>

                {/* Card 4: Guia da Noiva */}
                <motion.div
                    whileHover={{ rotate: 0 }}
                    initial={{ rotate: -4 }}
                    className="relative z-20"
                >
                    <div className="absolute -top-1 -right-4 w-10 h-4 bg-blue-300/40 transform rotate-45 z-10"></div>
                    <div className="p-2 pb-4 rounded-sm paper-shadow border-b-2 border-r border-black/5 bg-[#ffeaea]">
                        <div className="aspect-square bg-primary/5 mb-2 overflow-hidden rounded-sm flex flex-col items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-4xl">auto_stories</span>
                        </div>
                        <h3 className="font-sketch text-base font-bold text-center leading-tight">Guia da Noiva</h3>
                    </div>
                </motion.div>
            </div>

            {/* Decorative elements to fill space */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-[120px] text-[#6b5e4c]">auto_awesome_motion</span>
            </div>
        </div>
    )
}

export default Home
