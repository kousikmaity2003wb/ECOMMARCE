/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)
const USER_KEY = 'zaptroDemoUser'

const readStoredUser = () => {
  try {
    // Remove credentials saved by the previous demo implementation.
    localStorage.removeItem('zaptroDemoAccounts')
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser)

  // Demo only: this creates a frontend profile and does not verify credentials.
  const signUp = async ({ name, email }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const nextUser = { name: name.trim(), email: normalizedEmail }
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
    return nextUser
  }

  // Demo only: any non-empty password is accepted. Replace with a backend API call.
  const signIn = async ({ email }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const nextUser = { name: normalizedEmail.split('@')[0], email: normalizedEmail }
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
    return nextUser
  }

  const signOut = () => {
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
