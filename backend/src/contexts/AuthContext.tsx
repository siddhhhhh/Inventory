"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import toast from "react-hot-toast"

type User = {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "staff"
  avatar: string
}

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  hasRole: (roles: string[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demo
const mockUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@doraemon.com",
    password: "password",
    role: "admin",
    avatar: "/avatars/admin.png",
  },
  {
    id: "2",
    name: "Manager User",
    email: "manager@doraemon.com",
    password: "password",
    role: "manager",
    avatar: "/avatars/manager.png",
  },
  {
    id: "3",
    name: "Staff User",
    email: "staff@doraemon.com",
    password: "password",
    role: "staff",
    avatar: "/avatars/staff.png",
  },
]

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem("doraemon_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser
      setUser(userWithoutPassword as User)
      localStorage.setItem("doraemon_user", JSON.stringify(userWithoutPassword))
      toast.success(`Welcome back, ${userWithoutPassword.name}!`)
    } else {
      toast.error("Invalid email or password")
    }

    setLoading(false)
  }

  const register = async (name: string, email: string, password: string) => {
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const existingUser = mockUsers.find((u) => u.email === email)

    if (existingUser) {
      toast.error("Email already in use")
      setLoading(false)
      return
    }

    const newUser = {
      id: (mockUsers.length + 1).toString(),
      name,
      email,
      role: "staff" as const,
      avatar: "/avatars/default.png",
    }

    setUser(newUser)
    localStorage.setItem("doraemon_user", JSON.stringify(newUser))
    toast.success("Registration successful!")

    setLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("doraemon_user")
    toast.success("Logged out successfully")
  }

  const hasRole = (roles: string[]) => {
    if (!user) return false
    return roles.includes(user.role)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
