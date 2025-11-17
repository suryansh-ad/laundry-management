import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authenticate, registerUser, findUserByEmail } from '../db.js'

const STORAGE_KEY = 'auth_current_user_email'

const AuthContext = createContext({
  user: null,
  login: async (_email, _password) => {},
  register: async (_payload) => {},
  logout: () => {}
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // Restore session from localStorage on first load
  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem(STORAGE_KEY)
      if (!savedEmail) return
      const existing = findUserByEmail(savedEmail)
      if (existing) {
        setUser(existing)
      } else {
        localStorage.removeItem(STORAGE_KEY)
        setUser(null)
      }
    } catch {
      // ignore restoration errors and start fresh
      setUser(null)
    }
  }, [])

  async function login(email, password) {
    const authed = authenticate(email, password)
    if (!authed) {
      throw new Error('Invalid email or password')
    }
    setUser(authed)
    localStorage.setItem(STORAGE_KEY, authed.email)
  }

  async function register(payload) {
    const created = registerUser(payload)
    setUser(created)
    localStorage.setItem(STORAGE_KEY, created.email)
  }

  function logout() {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = useMemo(
    () => ({ user, login, register, logout }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}



