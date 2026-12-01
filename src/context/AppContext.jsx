import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { seedPengguna, seedMenu, seedPesanan, seedStruk } from '../data/seedData'

const AppContext = createContext(null)

const STORAGE_KEY = 'warcop_state'

function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    // ignore
  }
  return {
    pengguna: seedPengguna,
    menu: seedMenu,
    pesanan: seedPesanan,
    struk: seedStruk,
    currentUser: null,
    keranjang: [],
    pesananCounter: 7,
    strukCounter: 5,
  }
}

function formatPesananId(n) {
  return `WC-${String(n).padStart(3, '0')}`
}
function formatStrukId(n) {
  return `STR-${String(n).padStart(3, '0')}`
}

function appReducer(state, action) {
  switch (action.type) {
    // AUTH
    case 'LOGIN': {
      const user = state.pengguna.find(
        p => p.username === action.username && p.password === action.password
      )
      if (!user) return { ...state, loginError: 'Username atau password salah' }
      return { ...state, currentUser: user, loginError: null, keranjang: [] }
    }
    case 'LOGIN_QUICK': {
      const user = state.pengguna.find(p => p.role === action.role)
      return { ...state, currentUser: user, loginError: null, keranjang: [] }
    }
    case 'LOGOUT':
      return { ...state, currentUser: null, keranjang: [], loginError: null }
    case 'CLEAR_LOGIN_ERROR':
      return { ...state, loginError: null }

    // KERANJANG
    case 'TAMBAH_KERANJANG': {
      const { menu, jumlah } = action
      const existing = state.keranjang.find(k => k.idMenu === menu.idMenu)
      if (existing) {
        const newJumlah = existing.jumlah + jumlah
        if (newJumlah > menu.stok) return { ...state, keranjangError: 'Stok tidak mencukupi' }
        return {
          ...state,
          keranjangError: null,
          keranjang: state.keranjang.map(k =>
            k.idMenu === menu.idMenu ? { ...k, jumlah: newJumlah, subtotal: newJumlah * menu.harga } : k
          ),
        }
      }
      if (jumlah > menu.stok) return { ...state, keranjangError: 'Stok tidak mencukupi' }
      return {
        ...state,
        keranjangError: null,
        keranjang: [
          ...state.keranjang,
          { idMenu: menu.idMenu, namaMenu: menu.namaMenu, harga: menu.harga, jumlah, catatan: '', subtotal: jumlah * menu.harga },
        ],
      }
    }
    case 'UBAH_QTY_KERANJANG': {
      const { idMenu, delta } = action
      const item = state.keranjang.find(k => k.idMenu === idMenu)
      if (!item) return state
      const menuItem = state.menu.find(m => m.idMenu === idMenu)
      const newQty = item.jumlah + delta
      if (newQty <= 0) {
        return { ...state, keranjang: state.keranjang.filter(k => k.idMenu !== idMenu) }
      }
      if (newQty > menuItem.stok) return { ...state, keranjangError: 'Stok tidak mencukupi' }
      return {
        ...state,
        keranjangError: null,
        keranjang: state.keranjang.map(k =>
          k.idMenu === idMenu ? { ...k, jumlah: newQty, subtotal: newQty * k.harga } : k
        ),
      }
    }
    case 'SET_CATATAN_KERANJANG': {
      const { idMenu, catatan } = action
      return {
        ...state,
        keranjang: state.keranjang.map(k => (k.idMenu === idMenu ? { ...k, catatan } : k)),
      }
    }
    case 'HAPUS_DARI_KERANJANG':
      return { ...state, keranjang: state.keranjang.filter(k => k.idMenu !== action.idMenu) }
    case 'KOSONGKAN_KERANJANG':
      return { ...state, keranjang: [] }
    case 'CLEAR_KERANJANG_ERROR':
      return { ...state, keranjangError: null }

    // CHECKOUT
    case 'CHECKOUT': {
      const { noMeja } = action
      const now = new Date()
      const tanggal = now.toISOString().slice(0, 10)
      const waktu = now.toTimeString().slice(0, 5)
      const counter = state.pesananCounter + 1
      const idPesanan = formatPesananId(counter)
      const detailPesanan = state.keranjang.map(k => ({
        idMenu: k.idMenu,
        jumlah: k.jumlah,
        catatan: k.catatan,
        subtotal: k.subtotal,
      }))
      const totalHarga = detailPesanan.reduce((s, d) => s + d.subtotal, 0)
      const newPesanan = {
        idPesanan,
        idPengguna: state.currentUser.idPengguna,
        noMeja,
        tanggal,
        waktu,
        status: 'Menunggu',
        totalHarga,
        detailPesanan,
      }
      // Kurangi stok
      const newMenu = state.menu.map(m => {
        const item = state.keranjang.find(k => k.idMenu === m.idMenu)
        if (item) {
          const newStok = m.stok - item.jumlah
          return { ...m, stok: newStok, tersedia: newStok > 0 }
        }
        return m
      })
      return {
        ...state,
        pesananCounter: counter,
        pesanan: [...state.pesanan, newPesanan],
        menu: newMenu,
        keranjang: [],
        keranjangError: null,
      }
    }

    // MENU MANAGEMENT (Staff)
    case 'TAMBAH_MENU': {
      const newMenu = {
        ...action.menu,
        tersedia: action.menu.stok > 0,
      }
      return { ...state, menu: [...state.menu, newMenu] }
    }
    case 'EDIT_MENU': {
      return {
        ...state,
        menu: state.menu.map(m =>
          m.idMenu === action.menu.idMenu
            ? { ...action.menu, tersedia: action.menu.stok > 0 }
            : m
        ),
      }
    }
    case 'HAPUS_MENU':
      return { ...state, menu: state.menu.filter(m => m.idMenu !== action.idMenu) }

    // PESANAN MANAGEMENT (Staff)
    case 'UPDATE_STATUS_PESANAN': {
      const { idPesanan, status } = action
      const updated = state.pesanan.map(p =>
        p.idPesanan === idPesanan ? { ...p, status } : p
      )
      let newStruk = state.struk
      let newStrukCounter = state.strukCounter
      if (status === 'Selesai') {
        const existing = state.struk.find(s => s.idPesanan === idPesanan)
        if (!existing) {
          newStrukCounter = state.strukCounter + 1
          const pesanan = state.pesanan.find(p => p.idPesanan === idPesanan)
          newStruk = [
            ...state.struk,
            {
              noStruk: formatStrukId(newStrukCounter),
              idPesanan,
              tanggalCetak: new Date().toISOString().slice(0, 10),
              total: pesanan.totalHarga,
            },
          ]
        }
      }
      return { ...state, pesanan: updated, struk: newStruk, strukCounter: newStrukCounter }
    }

    // BUAT STRUK MANUAL
    case 'BUAT_STRUK': {
      const { idPesanan } = action
      const existing = state.struk.find(s => s.idPesanan === idPesanan)
      if (existing) return state
      const pesanan = state.pesanan.find(p => p.idPesanan === idPesanan)
      const counter = state.strukCounter + 1
      return {
        ...state,
        strukCounter: counter,
        struk: [
          ...state.struk,
          {
            noStruk: formatStrukId(counter),
            idPesanan,
            tanggalCetak: new Date().toISOString().slice(0, 10),
            total: pesanan.totalHarga,
          },
        ],
      }
    }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, getInitialState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (e) {
      // ignore
    }
  }, [state])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
