import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { History, TrendingUp, Printer } from 'lucide-react'
import { formatRupiah, formatTanggal } from '../data/helpers'
import StrukModal from '../components/StrukModal'

export default function RiwayatPesananPage() {
  const { state } = useApp()
  const [filterDari, setFilterDari] = useState('')
  const [filterSampai, setFilterSampai] = useState('')
  const [strukModal, setStrukModal] = useState({ open: false, idPesanan: null })

  const selesaiPesanan = state.pesanan
    .filter(p => p.status === 'Selesai')
    .sort((a, b) => (b.tanggal + b.waktu).localeCompare(a.tanggal + a.waktu))

  const filtered = selesaiPesanan.filter(p => {
    if (filterDari && p.tanggal < filterDari) return false
    if (filterSampai && p.tanggal > filterSampai) return false
    return true
  })

  const totalPendapatan = filtered.reduce((s, p) => s + p.totalHarga, 0)

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-coffee-dark">Riwayat Pesanan</h1>
        <p className="text-gray-500 text-sm">Semua pesanan yang telah selesai</p>
      </div>

      {/* Filter Tanggal */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-5 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-coffee-dark mb-1">Dari Tanggal</label>
          <input
            type="date"
            value={filterDari}
            onChange={e => setFilterDari(e.target.value)}
            className="input-field text-sm w-auto"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-coffee-dark mb-1">Sampai Tanggal</label>
          <input
            type="date"
            value={filterSampai}
            onChange={e => setFilterSampai(e.target.value)}
            className="input-field text-sm w-auto"
          />
        </div>
        {(filterDari || filterSampai) && (
          <button
            onClick={() => { setFilterDari(''); setFilterSampai('') }}
            className="text-sm text-coffee-medium hover:text-coffee-dark underline"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-coffee-accent" />
            <span className="text-xs text-gray-500 font-medium">Total Pendapatan</span>
          </div>
          <p className="font-heading text-xl font-bold text-coffee-dark">{formatRupiah(totalPendapatan)}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center gap-2 mb-1">
            <History className="w-4 h-4 text-coffee-accent" />
            <span className="text-xs text-gray-500 font-medium">Jumlah Transaksi</span>
          </div>
          <p className="font-heading text-xl font-bold text-coffee-dark">{filtered.length}</p>
        </div>
      </div>

      {/* Tabel */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-16 text-center">
            <History className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">Data tidak ditemukan</p>
            <p className="text-gray-300 text-sm mt-1">Coba ubah rentang tanggal filter</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-coffee-cream/60 text-left">
                  <th className="px-4 py-3 font-semibold text-coffee-dark">ID Pesanan</th>
                  <th className="px-4 py-3 font-semibold text-coffee-dark hidden md:table-cell">Pelanggan</th>
                  <th className="px-4 py-3 font-semibold text-coffee-dark hidden sm:table-cell">Tanggal</th>
                  <th className="px-4 py-3 font-semibold text-coffee-dark text-center hidden sm:table-cell">Meja</th>
                  <th className="px-4 py-3 font-semibold text-coffee-dark text-right">Total</th>
                  <th className="px-4 py-3 font-semibold text-coffee-dark text-center">Struk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(pesanan => {
                  const pelanggan = state.pengguna.find(u => u.idPengguna === pesanan.idPengguna)
                  const hasStruk = state.struk.find(s => s.idPesanan === pesanan.idPesanan)
                  return (
                    <tr key={pesanan.idPesanan} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <span className="font-medium text-coffee-dark">{pesanan.idPesanan}</span>
                        <div className="text-xs text-gray-400 md:hidden">{pelanggan?.nama}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 hidden md:table-cell">{pelanggan?.nama}</td>
                      <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                        {formatTanggal(pesanan.tanggal)} · {pesanan.waktu}
                      </td>
                      <td className="px-4 py-3 text-center hidden sm:table-cell">
                        <span className="text-gray-600">{pesanan.noMeja}</span>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-coffee-dark">
                        {formatRupiah(pesanan.totalHarga)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => setStrukModal({ open: true, idPesanan: pesanan.idPesanan })}
                          className="p-1.5 text-coffee-medium hover:text-coffee-dark hover:bg-coffee-cream rounded-lg transition-colors"
                          title="Cetak Struk"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <StrukModal
        isOpen={strukModal.open}
        onClose={() => setStrukModal({ open: false, idPesanan: null })}
        idPesanan={strukModal.idPesanan}
      />
    </div>
  )
}
