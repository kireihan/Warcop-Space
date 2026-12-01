import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Coffee, ShoppingCart, ClipboardList, LogOut, Menu as MenuIcon, X } from 'lucide-react'
import KeranjangDrawer from './KeranjangDrawer'

export default function CustomerNavbar() {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [keranjangOpen, setKeranjangOpen] = useState(false)
  const totalItems = state.keranjang.reduce((s, k) => s + k.jumlah, 0)

  function handleLogout() {
    dispatch({ type: 'LOGOUT' })
    navigate('/')
  }

  return (
    <>
      <nav className="bg-coffee-dark text-coffee-cream sticky top-0 z-40 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coffee className="w-6 h-6 text-coffee-accent" />
            <span className="font-heading font-bold text-lg">Warcop Space</span>
          </div>

          <div className="flex items-center gap-1">
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                `p-2 rounded-lg transition-colors ${isActive ? 'bg-coffee-medium' : 'hover:bg-coffee-medium/50'}`
              }
            >
              <MenuIcon className="w-5 h-5" />
            </NavLink>
            <NavLink
              to="/status"
              className={({ isActive }) =>
                `p-2 rounded-lg transition-colors ${isActive ? 'bg-coffee-medium' : 'hover:bg-coffee-medium/50'}`
              }
            >
              <ClipboardList className="w-5 h-5" />
            </NavLink>
            <button
              onClick={() => setKeranjangOpen(true)}
              className="relative p-2 rounded-lg hover:bg-coffee-medium/50 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
            <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-coffee-medium/50 transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom nav labels */}
        <div className="max-w-2xl mx-auto px-4 pb-1 flex justify-between text-[10px] text-coffee-accent">
          <span></span>
          <div className="flex gap-6">
            <NavLink to="/menu" className="hover:text-coffee-cream transition-colors">Katalog</NavLink>
            <NavLink to="/status" className="hover:text-coffee-cream transition-colors">Status</NavLink>
            <button onClick={() => setKeranjangOpen(true)} className="hover:text-coffee-cream transition-colors">Keranjang</button>
            <button onClick={handleLogout} className="hover:text-coffee-cream transition-colors">Keluar</button>
          </div>
        </div>
      </nav>

      <KeranjangDrawer isOpen={keranjangOpen} onClose={() => setKeranjangOpen(false)} />
    </>
  )
}
