import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState({ name: 'Beatriz', daysToWedding: 150 })
    const [selectedDress, setSelectedDress] = useState(null)
    const [moodboardAnswers, setMoodboardAnswers] = useState({})

    // Persistence
    useEffect(() => {
        const saved = localStorage.getItem('miga_state')
        if (saved) {
            const parsed = JSON.parse(saved)
            if (parsed.selectedDress) setSelectedDress(parsed.selectedDress)
            if (parsed.moodboardAnswers) setMoodboardAnswers(parsed.moodboardAnswers)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('miga_state', JSON.stringify({ selectedDress, moodboardAnswers }))
    }, [selectedDress, moodboardAnswers])

    return (
        <AppContext.Provider value={{
            user,
            selectedDress,
            setSelectedDress,
            moodboardAnswers,
            setMoodboardAnswers
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => useContext(AppContext)
