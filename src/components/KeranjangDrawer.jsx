import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { X, Plus, Minus, Trash2, ShoppingBag, AlertCircle } from 'lucide-react'
import { formatRupiah } from '../data/helpers'

export default function KeranjangDrawer({ isOpen, onClose }) {
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [noMeja, setNoMeja] = useState('')
  const [mejaError, setMejaError] = useState('')

  const total = state.keranjang.reduce((s, k) => s + k.subtotal, 0)

  function handleQty(idMenu, delta) {
    dispatch({ type: 'UBAH_QTY_KERANJANG', idMenu, delta })
  }

  function handleCatatan(idMenu, catatan) {
    dispatch({ type: 'SET_CATATAN_KERANJANG', idMenu, catatan })
  }

  function handleHapus(idMenu) {
    dispatch({ type: 'HAPUS_DARI_KERANJANG', idMenu })
  }

  function handleCheckout() {
    if (!noMeja.trim()) {
      setMejaError('Nomor meja wajib diisi')
      return
    }
    setMejaError('')
    dispatch({ type: 'CHECKOUT', noMeja: noMeja.trim() })
    setNoMeja('')
    onClose()
    navigate('/status')
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-coffee-dark text-coffee-cream p-4 flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-heading text-lg font-semibold">Keranjang Pesanan</h2>
            <p className="text-xs text-coffee-accent">{state.keranjang.length} jenis item</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-coffee-medium rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error stok */}
        {state.keranjangError && (
          <div className="mx-4 mt-3 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{state.keranjangError}</span>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {state.keranjang.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">Keranjang masih kosong</p>
              <p className="text-gray-300 text-sm mt-1">Tambahkan menu favoritmu!</p>
            </div>
          ) : (
            state.keranjang.map(item => {
              const menuItem = state.menu.find(m => m.idMenu === item.idMenu)
              return (
                <div key={item.idMenu} className="bg-coffee-cream/40 rounded-xl p-3 border border-coffee-accent/20">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-coffee-dark text-sm truncate">{item.namaMenu}</p>
                      <p className="text-coffee-accent text-xs">{formatRupiah(item.harga)} / item</p>
                    </div>
                    <button onClick={() => handleHapus(item.idMenu)} className="text-red-400 hover:text-red-600 transition-colors shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQty(item.idMenu, -1)}
                        className="w-7 h-7 rounded-full bg-coffee-medium text-white flex items-center justify-center hover:bg-coffee-dark transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center font-medium text-sm">{item.jumlah}</span>
                      <button
                        onClick={() => handleQty(item.idMenu, 1)}
                        disabled={menuItem && item.jumlah >= menuItem.stok}
                        className="w-7 h-7 rounded-full bg-coffee-medium text-white flex items-center justify-center hover:bg-coffee-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-semibold text-coffee-dark text-sm">{formatRupiah(item.subtotal)}</span>
                  </div>

                  <input
                    type="text"
                    placeholder="Catatan (opsional)..."
                    value={item.catatan}
                    onChange={e => handleCatatan(item.idMenu, e.target.value)}
                    className="mt-2 w-full text-xs border border-coffee-accent/40 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-coffee-medium bg-white"
                  />
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {state.keranjang.length > 0 && (
          <div className="border-t border-gray-100 p-4 space-y-3 shrink-0">
            {/* Input Meja */}
            <div>
              <label className="block text-sm font-medium text-coffee-dark mb-1">Nomor Meja *</label>
              <input
                type="text"
                placeholder="Contoh: 5"
                value={noMeja}
                onChange={e => { setNoMeja(e.target.value); setMejaError('') }}
                className="input-field text-sm"
              />
              {mejaError && <p className="text-red-500 text-xs mt-1">{mejaError}</p>}
            </div>

            {/* Total */}
            <div className="flex items-center justify-between py-2 border-t border-gray-100">
              <span className="font-heading font-semibold text-coffee-dark">Total</span>
              <span className="font-heading font-bold text-xl text-coffee-dark">{formatRupiah(total)}</span>
            </div>

            <button onClick={handleCheckout} className="btn-primary w-full text-base py-3">
              Konfirmasi Pesanan
            </button>
          </div>
        )}
      </div>
    </>
  )
}
