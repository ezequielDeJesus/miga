import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Chat = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'miga', text: 'Oi, amiga! 💍✨ Pronta para transformar seus sonhos no casamento mais lindo de todos? Por onde você quer começar hoje?' }
    ])
    const [inputText, setInputText] = useState('')

    const handleSend = () => {
        if (!inputText.trim()) return
        const newUserMsg = { id: Date.now(), type: 'user', text: inputText }
        setMessages([...messages, newUserMsg])
        setInputText('')

        // Auto reply simulation
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                type: 'miga',
                text: 'Com certeza! Estou aqui para ajudar você com cada detalhe. O que acha de darmos uma olhada no seu Moodboard?'
            }])
        }, 1000)
    }

    return (
        <div className="flex flex-col h-[calc(100dvh-140px)]">
            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                        >
                            {msg.type === 'miga' && (
                                <div className="w-8 h-8 rounded-full bg-primary/20 shrink-0 overflow-hidden border border-primary/10">
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAaXlKw2gH7ccpXA4HxldNsq7S5cBLPKSHQ7P7-g1q0t2qCasDi6ncvrOx_lsyQR3h2SOUlhr-3VCulmwLULxq8gZw6Dt7VhSj_Xp6_wHfqWS5TVb8_5cs45W3-JvoL3RWg_bNMX-CdVJJbnsuP6EbIEhnjy_AczAobEqu85b8RTJ14DzepVdbgvUcm6AvAc-kk4UQcJnlP1U-MwxR0Y-AAxvnuGDHzhmRwRigjX8E18SeDgUCYQ8w5G-GQP2M2R2EVmgCQ598wf1r" className="w-full h-full object-cover" alt="Miga" />
                                </div>
                            )}
                            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.type === 'user'
                                    ? 'bg-white text-wedding-accent rounded-br-none border border-primary/10'
                                    : 'bg-[#e1f5fe] text-[#001f3f] rounded-bl-none border border-primary/10 shadow-sm'
                                } text-[14px] leading-relaxed shadow-sm`}>
                                {msg.text}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-background-light/80 backdrop-blur-md border-t border-primary/10">
                <div className="flex items-center gap-2 bg-white/50 p-2 rounded-2xl border border-primary/30">
                    <button className="p-2 text-primary">
                        <span className="material-symbols-outlined">add_circle</span>
                    </button>
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Mensagem para a Miga..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-primary/50"
                    />
                    <button
                        onClick={handleSend}
                        className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    >
                        <span className="material-symbols-outlined">send</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Chat
