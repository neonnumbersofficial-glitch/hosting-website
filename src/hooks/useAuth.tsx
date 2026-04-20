import React, { createContext, useContext, useState, useCallback } from 'react'

export interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  role: 'user' | 'admin'
  profilePic?: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isAdmin: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
  users: User[]
}

export interface RegisterData {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
  profilePic?: string
}

const DEMO_USERS: User[] = [
  {
    id: 'admin-1',
    firstName: 'Admin',
    lastName: 'User',
    username: 'admin',
    email: 'admin@nehost.pro',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'demo-1',
    firstName: 'John',
    lastName: 'Doe',
    username: 'johndoe',
    email: 'demo@nehost.pro',
    role: 'user',
    createdAt: '2024-03-15T10:30:00Z',
  },
  {
    id: 'demo-2',
    firstName: 'Jane',
    lastName: 'Smith',
    username: 'janesmith',
    email: 'jane@nehost.pro',
    role: 'user',
    createdAt: '2024-04-20T14:00:00Z',
  },
  {
    id: 'demo-3',
    firstName: 'Alex',
    lastName: 'Johnson',
    username: 'alexj',
    email: 'alex@nehost.pro',
    role: 'user',
    createdAt: '2024-05-10T09:15:00Z',
  },
]

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('nehost_user')
    return stored ? JSON.parse(stored) : null
  })
  const [users, setUsers] = useState<User[]>(() => {
    const stored = localStorage.getItem('nehost_users')
    return stored ? JSON.parse(stored) : DEMO_USERS
  })

  const login = useCallback(async (email: string, _password: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (found) {
      setUser(found)
      localStorage.setItem('nehost_user', JSON.stringify(found))
      return true
    }
    // Demo mode: accept any credentials by creating a new user on the fly
    const newUser: User = {
      id: `user-${Date.now()}`,
      firstName: email.split('@')[0],
      lastName: 'User',
      username: email.split('@')[0],
      email,
      role: 'user',
      createdAt: new Date().toISOString(),
    }
    setUser(newUser)
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('nehost_user', JSON.stringify(newUser))
    localStorage.setItem('nehost_users', JSON.stringify(updatedUsers))
    return true
  }, [users])

  const register = useCallback(async (data: RegisterData) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      email: data.email,
      role: data.email.toLowerCase() === 'admin@nehost.pro' ? 'admin' : 'user',
      profilePic: data.profilePic,
      createdAt: new Date().toISOString(),
    }
    setUser(newUser)
    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem('nehost_user', JSON.stringify(newUser))
    localStorage.setItem('nehost_users', JSON.stringify(updatedUsers))
    return true
  }, [users])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('nehost_user')
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', login, register, logout, users }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
