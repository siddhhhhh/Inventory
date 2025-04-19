"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Link, Navigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const { login, isAuthenticated, loading } = useAuth()
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Demo account credentials based on role
  const roleCredentials = {
    Admin: { email: "admin@doraemon.com", password: "password" },
    Manager: { email: "manager@doraemon.com", password: "password" },
    Staff: { email: "staff@doraemon.com", password: "password" }
  }

  // Handle role selection
  const handleRoleSelect = (role: string) => {
    setSelectedRole(role)
    setEmail(roleCredentials[role as keyof typeof roleCredentials].email)
    setPassword(roleCredentials[role as keyof typeof roleCredentials].password)
  }

  // Handle theme toggle
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(email, password)
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated 3D Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-950">
        {/* Animated floating shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full bg-blue-500 opacity-10 animate-float-${(i % 5) + 1}`}
              style={{
                width: `${Math.random() * 200 + 50}px`,
                height: `${Math.random() * 200 + 50}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 20 + 15}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Theme toggle */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/30 dark:bg-slate-800/40 backdrop-blur-sm z-50 shadow-lg"
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>

      {/* Doraemon Logo */}
      <div className="absolute top-8 left-8 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 rounded-full p-2 shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-white"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Doraemon IMS
          </span>
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-12 z-10">
        {/* Main content area */}
        <div className="w-full max-w-4xl flex flex-col items-center">
          
          {/* Doraemon Character and Role Selection */}
          <div className="relative w-full flex justify-center items-end mb-8">
            {/* Doraemon Character */}
            <div className="relative mr-4 transform hover:scale-105 transition-transform duration-300">
              <div className="doraemon-character">
                {/* Doraemon Head - Blue circle with white face */}
                <div className="relative w-32 h-32 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-bounce-slow">
                  {/* White face area */}
                  <div className="absolute w-24 h-24 bg-white rounded-full top-4 left-4"></div>
                  
                  {/* Eyes */}
                  <div className="absolute top-8 left-8 w-16 flex justify-between">
                    <div className="w-5 h-6 bg-white rounded-full border-2 border-black">
                      <div className="w-2 h-2 bg-black rounded-full absolute top-2 right-0.5"></div>
                    </div>
                    <div className="w-5 h-6 bg-white rounded-full border-2 border-black">
                      <div className="w-2 h-2 bg-black rounded-full absolute top-2 right-0.5"></div>
                    </div>
                  </div>
                  
                  {/* Nose */}
                  <div className="absolute w-4 h-4 bg-red-500 rounded-full top-16 left-14 border border-black"></div>
                  
                  {/* Mouth */}
                  <div className="absolute w-20 h-px bg-black top-20 left-6 transform rotate-[-5deg]"></div>
                  <div className="absolute w-0.5 h-6 bg-black top-20 left-16"></div>
                  
                  {/* Whiskers */}
                  <div className="absolute w-12 h-0.5 bg-black top-18 left-0 transform -rotate-12"></div>
                  <div className="absolute w-12 h-0.5 bg-black top-20 left-0 transform"></div>
                  <div className="absolute w-12 h-0.5 bg-black top-22 left-0 transform rotate-12"></div>
                  
                  <div className="absolute w-12 h-0.5 bg-black top-18 right-0 transform rotate-12"></div>
                  <div className="absolute w-12 h-0.5 bg-black top-20 right-0 transform"></div>
                  <div className="absolute w-12 h-0.5 bg-black top-22 right-0 transform -rotate-12"></div>
                </div>
                
                {/* Body */}
                <div className="w-40 h-24 bg-blue-500 mt-2 rounded-xl border-4 border-white shadow-lg relative">
                  {/* Bell */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full border-2 border-yellow-600 shadow-md flex items-center justify-center">
                      <div className="w-1 h-4 bg-black rounded-full"></div>
                    </div>
                    <div className="w-12 h-4 bg-red-500 rounded-full -mt-2 mx-auto border-2 border-white"></div>
                  </div>
                  
                  {/* Pocket */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-10 bg-white rounded-full border-2 border-gray-300"></div>
                </div>
                
                {/* Arms */}
                <div className="flex justify-between mt-1">
                  <div className="w-8 h-16 bg-blue-500 rounded-full border-2 border-white transform -rotate-12"></div>
                  <div className="w-8 h-16 bg-blue-500 rounded-full border-2 border-white transform rotate-12"></div>
                </div>
              </div>
              
              {/* Speech bubble pointing to Doraemon */}
              <div className="absolute -top-12 left-20 bg-white rounded-lg p-2 w-40 text-center shadow-lg border border-blue-300">
                <div className="text-sm font-medium text-blue-600">Select your role!</div>
                <div className="absolute -bottom-2 left-2 w-4 h-4 bg-white border-b border-r border-blue-300 transform rotate-45"></div>
              </div>
            </div>
            
            {/* Role Selection Buttons - Horizontal */}
            <div className="flex space-x-4 items-center">
              {["Staff", "Manager", "Admin"].map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role)}
                  className={`
                    backdrop-blur-md px-6 py-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 w-32
                    ${selectedRole === role 
                      ? 'bg-blue-600 text-white border-2 border-white/50 dark:border-blue-300/50 scale-105 translate-y-2' 
                      : 'bg-white/40 dark:bg-slate-800/40 text-slate-700 dark:text-white border border-white/30 dark:border-slate-600/50'}
                  `}
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className={`${selectedRole === role ? 'bg-white' : 'bg-blue-500'} p-3 rounded-full`}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`w-6 h-6 ${selectedRole === role ? 'text-blue-600' : 'text-white'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        {role === "Admin" && (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        )}
                        {role === "Manager" && (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        )}
                        {role === "Staff" && (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        )}
                      </svg>
                    </div>
                    <span className="text-lg font-semibold">{role}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <div className="relative z-10 max-w-md w-full bg-white/90 dark:bg-slate-800/90 p-8 rounded-xl shadow-xl backdrop-blur-md border border-white/50 dark:border-slate-700/50 transition-all duration-300">
            <div className="text-center">
              <div className="flex justify-center">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full p-3 shadow-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-white"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                </div>
              </div>
              <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {selectedRole 
                  ? `Sign in as ${selectedRole}` 
                  : "Please select a role above or sign in directly"}
              </p>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-all duration-300"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                
                <div className="group">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-700 dark:text-white transition-all duration-300"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors duration-300">
                    Forgot password?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </div>
            </form>

            <div className="text-center mt-6">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Don't have an account?{" "}
                <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors duration-300">
                  Sign up
                </Link>
              </p>
            </div>

            {!selectedRole && (
              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  <p className="font-medium mb-1">Demo Accounts (Click role buttons above to autofill):</p>
                  <p>admin@doraemon.com / password</p>
                  <p>manager@doraemon.com / password</p>
                  <p>staff@doraemon.com / password</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login