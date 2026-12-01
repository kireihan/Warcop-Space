import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Coffee, Menu as MenuIcon, ClipboardList, History, LogOut, X, ChevronRight } from 'lucide-react'

const navItems = [
  { to: '/staff/menu', icon: MenuIcon, label: 'Kelola Menu' },
  { to: '/staff/pesanan', icon: ClipboardList, label: 'Pesanan Masuk' },
  { to: '/staff/riwayat', icon: History, label: 'Riwayat Pesanan' },
]

export default function StaffLayout({ children }) {
  const { dispatch } = useApp()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleLogout() {
    dispatch({ type: 'LOGOUT' })
    navigate('/')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-coffee-medium/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-coffee-cream flex items-center justify-center">
            <Coffee className="w-5 h-5 text-coffee-dark" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-coffee-cream">Warcop Space</h1>
            <p className="text-coffee-accent text-xs">Staff Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-coffee-cream text-coffee-dark font-semibold shadow-sm'
                  : 'text-coffee-cream hover:bg-coffee-medium/50'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span>{label}</span>
            <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-coffee-medium/30">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-coffee-cream hover:bg-coffee-medium/50 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-coffee-dark flex-col shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile: Top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-coffee-dark text-coffee-cream h-14 flex items-center justify-between px-4 shadow-md">
        <div className="flex items-center gap-2">
          <Coffee className="w-6 h-6 text-coffee-accent" />
          <span className="font-heading font-bold">Warcop Space Staff</span>
        </div>
        <button onClick={() => setMobileOpen(true)} className="p-2 hover:bg-coffee-medium rounded-lg transition-colors">
          <MenuIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-50" onClick={() => setMobileOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-72 bg-coffee-dark z-50 flex flex-col">
            <div className="flex justify-end p-3">
              <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-coffee-medium rounded-full transition-colors text-coffee-cream">
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto lg:pt-0 pt-14">
        <div className="max-w-5xl mx-auto p-4 lg:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
