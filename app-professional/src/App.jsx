import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Provador from './pages/Provador'
import Chat from './pages/Chat'

import Moodboard from './pages/Moodboard'
import Decorador from './pages/Decorador'

import Perfil from './pages/Perfil'

function App() {
    return (
        <AppProvider>
            <Router>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/moodboard" element={<Moodboard />} />
                        <Route path="/provador" element={<Provador />} />
                        <Route path="/chat" element={<Chat />} />
                        <Route path="/decorador" element={<Decorador />} />
                        <Route path="/perfil" element={<Perfil />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </Layout>
            </Router>
        </AppProvider>
    )
}

export default App
