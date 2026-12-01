import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Search, Filter, Coffee, Star } from 'lucide-react'
import { formatRupiah } from '../data/helpers'
import Modal from '../components/Modal'
import { Plus, ShoppingCart } from 'lucide-react'

const KATEGORI = ['Semua', 'Kopi', 'Non-Kopi', 'Makanan Ringan']

function MenuCard({ menu, onSelect }) {
  const [imgError, setImgError] = useState(false)

  const gradients = {
    'Kopi': 'from-coffee-dark to-coffee-medium',
    'Non-Kopi': 'from-emerald-700 to-emerald-500',
    'Makanan Ringan': 'from-amber-700 to-amber-500',
  }

  return (
    <div
      className={`card cursor-pointer hover:shadow-xl transition-all duration-200 hover:-translate-y-1 ${!menu.tersedia ? 'opacity-60' : ''}`}
      onClick={() => onSelect(menu)}
    >
      <div className="relative h-40 overflow-hidden">
        {!imgError ? (
          <img
            src={menu.foto}
            alt={menu.namaMenu}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradients[menu.kategori] || 'from-gray-600 to-gray-400'} flex items-center justify-center`}>
            <Coffee className="w-12 h-12 text-white/60" />
          </div>
        )}
        <div className="absolute top-2 left-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            menu.tersedia ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {menu.tersedia ? 'Tersedia' : 'Habis'}
          </span>
        </div>
        <div className="absolute top-2 right-2">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-coffee-cream/90 text-coffee-dark">
            {menu.kategori}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-heading font-semibold text-coffee-dark text-sm leading-tight mb-1 line-clamp-2">
          {menu.namaMenu}
        </h3>
        <p className="text-coffee-accent font-semibold text-sm">{formatRupiah(menu.harga)}</p>
      </div>
    </div>
  )
}

function MenuDetailModal({ menu, isOpen, onClose }) {
  const { state, dispatch } = useApp()
  const [imgError, setImgError] = useState(false)
  const [jumlah, setJumlah] = useState(1)
  const [added, setAdded] = useState(false)

  if (!menu) return null

  const inKeranjang = state.keranjang.find(k => k.idMenu === menu.idMenu)
  const totalInKeranjang = inKeranjang ? inKeranjang.jumlah : 0

  function handleTambah() {
    dispatch({ type: 'TAMBAH_KERANJANG', menu, jumlah })
    setAdded(true)
    setTimeout(() => { setAdded(false); onClose() }, 1000)
  }

  const gradients = {
    'Kopi': 'from-coffee-dark to-coffee-medium',
    'Non-Kopi': 'from-emerald-700 to-emerald-500',
    'Makanan Ringan': 'from-amber-700 to-amber-500',
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={menu.namaMenu} size="sm">
      <div>
        <div className="relative h-48 overflow-hidden">
          {!imgError ? (
            <img src={menu.foto} alt={menu.namaMenu} className="w-full h-full object-cover" onError={() => setImgError(true)} />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${gradients[menu.kategori] || 'from-gray-600 to-gray-400'} flex items-center justify-center`}>
              <Coffee className="w-16 h-16 text-white/60" />
            </div>
          )}
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs bg-coffee-cream text-coffee-medium px-2 py-0.5 rounded-full border border-coffee-accent/30">
              {menu.kategori}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${menu.tersedia ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {menu.tersedia ? `Tersedia (Stok: ${menu.stok})` : 'Habis'}
            </span>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">{menu.deskripsi}</p>

          <div className="flex items-center justify-between">
            <span className="font-heading text-2xl font-bold text-coffee-dark">{formatRupiah(menu.harga)}</span>
          </div>

          {menu.tersedia && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-coffee-dark">Jumlah</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setJumlah(j => Math.max(1, j - 1))}
                    className="w-8 h-8 rounded-full bg-coffee-medium text-white flex items-center justify-center hover:bg-coffee-dark transition-colors"
                  >
                    <span className="text-lg leading-none">−</span>
                  </button>
                  <span className="w-8 text-center font-semibold">{jumlah}</span>
                  <button
                    onClick={() => setJumlah(j => Math.min(menu.stok - totalInKeranjang, j + 1))}
                    disabled={jumlah + totalInKeranjang >= menu.stok}
                    className="w-8 h-8 rounded-full bg-coffee-medium text-white flex items-center justify-center hover:bg-coffee-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="text-lg leading-none">+</span>
                  </button>
                </div>
              </div>

              <button
                onClick={handleTambah}
                disabled={!menu.tersedia || added}
                className={`btn-primary w-full flex items-center justify-center gap-2 py-3 ${added ? 'bg-green-600' : ''}`}
              >
                {added ? (
                  <><Star className="w-4 h-4" /> Ditambahkan!</>
                ) : (
                  <><ShoppingCart className="w-4 h-4" /> Tambah ke Keranjang</>
                )}
              </button>
            </div>
          )}

          {!menu.tersedia && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center text-sm text-red-600">
              Menu ini sedang tidak tersedia
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default function KatalogPage() {
  const { state } = useApp()
  const [search, setSearch] = useState('')
  const [kategori, setKategori] = useState('Semua')
  const [selectedMenu, setSelectedMenu] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = state.menu.filter(m => {
    const matchSearch = m.namaMenu.toLowerCase().includes(search.toLowerCase())
    const matchKategori = kategori === 'Semua' || m.kategori === kategori
    return matchSearch && matchKategori
  })

  function handleSelect(menu) {
    setSelectedMenu(menu)
    setModalOpen(true)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-coffee-dark">Katalog Menu</h1>
        <p className="text-gray-500 text-sm mt-0.5">Pilih menu favoritmu</p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Cari menu..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-9"
        />
      </div>

      {/* Filter Kategori */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-none">
        {KATEGORI.map(k => (
          <button
            key={k}
            onClick={() => setKategori(k)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              kategori === k
                ? 'bg-coffee-dark text-white'
                : 'bg-white border border-coffee-accent text-coffee-medium hover:bg-coffee-cream'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      {/* Grid Menu */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Coffee className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">Menu tidak ditemukan</p>
          <p className="text-gray-300 text-sm mt-1">Coba kata kunci lain</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filtered.map(menu => (
            <MenuCard key={menu.idMenu} menu={menu} onSelect={handleSelect} />
          ))}
        </div>
      )}

      <MenuDetailModal
        menu={selectedMenu}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}
