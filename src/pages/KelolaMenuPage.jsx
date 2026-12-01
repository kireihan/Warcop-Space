import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Edit2, Trash2, AlertCircle } from 'lucide-react'
import { formatRupiah } from '../data/helpers'
import Modal from '../components/Modal'
import { generateMenuId } from '../data/helpers'

const KATEGORI_OPTIONS = ['Kopi', 'Non-Kopi', 'Makanan Ringan']

function MenuFormModal({ isOpen, onClose, editMenu }) {
  const { state, dispatch } = useApp()
  const isEdit = !!editMenu

  const [form, setForm] = useState(() => editMenu || {
    namaMenu: '', kategori: 'Kopi', harga: '', stok: '', deskripsi: '', foto: '',
  })
  const [errors, setErrors] = useState({})

  // Sync when editMenu changes
  React.useEffect(() => {
    if (editMenu) setForm(editMenu)
    else setForm({ namaMenu: '', kategori: 'Kopi', harga: '', stok: '', deskripsi: '', foto: '' })
    setErrors({})
  }, [editMenu, isOpen])

  function validate() {
    const e = {}
    if (!form.namaMenu.trim()) e.namaMenu = 'Nama menu wajib diisi'
    if (!form.harga || isNaN(Number(form.harga)) || Number(form.harga) < 0) e.harga = 'Harga harus berupa angka positif'
    if (!form.stok && form.stok !== 0 || isNaN(Number(form.stok)) || Number(form.stok) < 0) e.stok = 'Stok harus berupa angka non-negatif'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    const menuData = {
      ...form,
      harga: Number(form.harga),
      stok: Number(form.stok),
      idMenu: isEdit ? form.idMenu : generateMenuId(state.menu),
    }
    if (isEdit) {
      dispatch({ type: 'EDIT_MENU', menu: menuData })
    } else {
      dispatch({ type: 'TAMBAH_MENU', menu: menuData })
    }
    onClose()
  }

  function field(name) {
    return {
      value: form[name] ?? '',
      onChange: e => { setForm(f => ({ ...f, [name]: e.target.value })); setErrors(er => ({ ...er, [name]: null })) },
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Menu' : 'Tambah Menu Baru'} size="md">
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-coffee-dark mb-1">Nama Menu *</label>
          <input className="input-field" placeholder="Contoh: Kopi Susu Gula Aren" {...field('namaMenu')} />
          {errors.namaMenu && <p className="text-red-500 text-xs mt-1">{errors.namaMenu}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-coffee-dark mb-1">Kategori *</label>
          <select className="input-field" {...field('kategori')}>
            {KATEGORI_OPTIONS.map(k => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-coffee-dark mb-1">Harga (Rp) *</label>
            <input className="input-field" type="number" placeholder="25000" min="0" {...field('harga')} />
            {errors.harga && <p className="text-red-500 text-xs mt-1">{errors.harga}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-dark mb-1">Stok *</label>
            <input className="input-field" type="number" placeholder="10" min="0" {...field('stok')} />
            {errors.stok && <p className="text-red-500 text-xs mt-1">{errors.stok}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-coffee-dark mb-1">Deskripsi</label>
          <textarea className="input-field resize-none h-20" placeholder="Deskripsi menu..." {...field('deskripsi')} />
        </div>

        <div>
          <label className="block text-sm font-medium text-coffee-dark mb-1">URL Foto</label>
          <input className="input-field" placeholder="https://..." {...field('foto')} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" className="btn-primary flex-1">{isEdit ? 'Simpan Perubahan' : 'Tambah Menu'}</button>
        </div>
      </form>
    </Modal>
  )
}

function HapusKonfirmasiModal({ isOpen, menu, onClose, onConfirm }) {
  if (!menu) return null
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Konfirmasi Hapus" size="sm">
      <div className="p-5">
        <div className="flex gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-coffee-dark">Hapus menu ini?</p>
            <p className="text-sm text-gray-500 mt-1">Menu <strong>{menu.namaMenu}</strong> akan dihapus secara permanen dan tidak dapat dipulihkan.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button onClick={onConfirm} className="btn-danger flex-1">Hapus</button>
        </div>
      </div>
    </Modal>
  )
}

export default function KelolaMenuPage() {
  const { state, dispatch } = useApp()
  const [formModal, setFormModal] = useState({ open: false, menu: null })
  const [hapusModal, setHapusModal] = useState({ open: false, menu: null })

  function handleHapus() {
    dispatch({ type: 'HAPUS_MENU', idMenu: hapusModal.menu.idMenu })
    setHapusModal({ open: false, menu: null })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-coffee-dark">Kelola Menu</h1>
          <p className="text-gray-500 text-sm">{state.menu.length} menu terdaftar</p>
        </div>
        <button
          onClick={() => setFormModal({ open: true, menu: null })}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Menu
        </button>
      </div>

      {/* Tabel */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-coffee-cream/60 text-left">
                <th className="px-4 py-3 font-semibold text-coffee-dark">ID</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark">Nama Menu</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark hidden md:table-cell">Kategori</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark">Harga</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark text-center">Stok</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark text-center">Status</th>
                <th className="px-4 py-3 font-semibold text-coffee-dark text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {state.menu.map(menu => (
                <tr key={menu.idMenu} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-400 font-mono text-xs">{menu.idMenu}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-coffee-dark">{menu.namaMenu}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs bg-coffee-cream px-2 py-0.5 rounded-full text-coffee-medium">
                      {menu.kategori}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-coffee-medium font-medium">{formatRupiah(menu.harga)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`font-medium ${menu.stok === 0 ? 'text-red-500' : 'text-green-600'}`}>
                      {menu.stok}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      menu.tersedia ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {menu.tersedia ? 'Aktif' : 'Tidak Aktif'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setFormModal({ open: true, menu })}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setHapusModal({ open: true, menu })}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <MenuFormModal
        isOpen={formModal.open}
        onClose={() => setFormModal({ open: false, menu: null })}
        editMenu={formModal.menu}
      />

      <HapusKonfirmasiModal
        isOpen={hapusModal.open}
        menu={hapusModal.menu}
        onClose={() => setHapusModal({ open: false, menu: null })}
        onConfirm={handleHapus}
      />
    </div>
  )
}
