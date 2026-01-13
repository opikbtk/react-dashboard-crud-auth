import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check for token on mount
        const token = localStorage.getItem('token')
        if (token) {
            // Logic to validate token could go here. For now we just mock it.
            setUser({ name: 'Admin User', email: 'admin@example.com' })
        }
        setLoading(false)
    }, [])

    const login = async (email, password) => {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'admin@example.com' && password === 'password') {
                    const token = 'mock-jwt-token-123456'
                    localStorage.setItem('token', token)
                    setUser({ name: 'Admin User', email: 'admin@example.com' })
                    resolve(true)
                } else {
                    reject(new Error('Invalid credentials'))
                }
            }, 1000)
        })
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
    }

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
