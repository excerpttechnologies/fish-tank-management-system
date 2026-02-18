'use client'

import { useState } from 'react'

interface EmployeeLoginPageProps {
  onLogin?: (employeeId: string) => void
}

export function EmployeeLoginPage({ onLogin }: EmployeeLoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }

    if (email === 'john@aquatic.com' && password === 'password') {
      setLoggedIn(true)
      onLogin?.('EMP001')
    } else if (email === 'sarah@aquatic.com' && password === 'password') {
      setLoggedIn(true)
      onLogin?.('EMP002')
    } else if (email === 'mike@aquatic.com' && password === 'password') {
      setLoggedIn(true)
      onLogin?.('EMP003')
    } else {
      setError('Invalid credentials')
    }
  }

  if (loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md w-full">
          <div className="text-5xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-green-600 mb-2">Login Successful!</h1>
          <p className="text-gray-600 mb-6">Welcome back! You can now access your assigned tanks and maintenance tasks.</p>
          <button
            onClick={() => {
              setLoggedIn(false)
              setEmail('')
              setPassword('')
            }}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
          >
            Log Out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-900 mb-2 text-center">Employee Login</h1>
        <p className="text-gray-600 text-center mb-6">Access your tank management tools</p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs font-semibold text-blue-900 mb-2">Demo Credentials:</p>
          <p className="text-xs text-blue-800 mb-1">Email: john@aquatic.com</p>
          <p className="text-xs text-blue-800 mb-1">Email: sarah@aquatic.com</p>
          <p className="text-xs text-blue-800">Password: password (for all)</p>
        </div>
      </div>
    </div>
  )
}
