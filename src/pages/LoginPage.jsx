import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Coffee, User, Lock, ChevronRight } from 'lucide-react'

export default function LoginPage() {
  const { state, dispatch } = useApp()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin(e) {
    e.preventDefault()
    dispatch({ type: 'LOGIN', username: username.trim(), password: password.trim() })
  }

  function handleQuickLogin(role) {
    dispatch({ type: 'LOGIN_QUICK', role })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-dark via-coffee-medium to-coffee-dark flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-coffee-cream mb-4">
            <Coffee className="w-10 h-10 text-coffee-dark" />
          </div>
          <h1 className="font-heading text-4xl text-coffee-cream font-bold">Warcop Space</h1>
          <p className="text-coffee-accent mt-1 text-sm">Sistem Self-Order Digital</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <h2 className="font-heading text-xl text-coffee-dark font-semibold mb-5 text-center">Masuk ke Akun</h2>

          {state.loginError && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4 text-sm text-center">
              {state.loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-coffee-accent" />
              <input
                className="input-field pl-9"
                type="text"
                placeholder="Username"
                value={username}
                onChange={e => { setUsername(e.target.value); dispatch({ type: 'CLEAR_LOGIN_ERROR' }) }}
                autoComplete="username"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-coffee-accent" />
              <input
                className="input-field pl-9"
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => { setPassword(e.target.value); dispatch({ type: 'CLEAR_LOGIN_ERROR' }) }}
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
              Masuk <ChevronRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs text-gray-400">
              <span className="bg-white px-2">atau masuk cepat</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('pelanggan')}
              className="flex flex-col items-center gap-1 p-3 rounded-xl border-2 border-coffee-cream hover:border-coffee-accent hover:bg-coffee-cream transition-all"
            >
              <User className="w-5 h-5 text-coffee-medium" />
              <span className="text-xs font-medium text-coffee-dark">Pelanggan</span>
            </button>
            <button
              onClick={() => handleQuickLogin('staff')}
              className="flex flex-col items-center gap-1 p-3 rounded-xl border-2 border-coffee-cream hover:border-coffee-accent hover:bg-coffee-cream transition-all"
            >
              <Coffee className="w-5 h-5 text-coffee-medium" />
              <span className="text-xs font-medium text-coffee-dark">Staff</span>
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            Demo: pelanggan/pelanggan123 · staff/staff123
          </p>
        </div>
      </div>
    </div>
  )
}
