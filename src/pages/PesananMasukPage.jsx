import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Clock, Loader, ChevronRight, AlertCircle, Printer } from 'lucide-react'
import { formatRupiah, formatTanggal } from '../data/helpers'
import Modal from '../components/Modal'
import StrukModal from '../components/StrukModal'

function StatusBadge({ status }) {
  if (status === 'Menunggu') return <span className="badge-menunggu">{status}</span>
  if (status === 'Diproses') return <span className="badge-diproses">{status}</span>
  if (status === 'Selesai') return <span className="badge-selesai">{status}</span>
  return null
}

function PesananDetailModal({ isOpen, onClose, pesanan }) {
  const { state, dispatch } = useApp()
  const [strukModal, setStrukModal] = useState(false)

  if (!pesanan) return null

  const pelanggan = state.pengguna.find(u => u.idPengguna === pesanan.idPengguna)

  function handleNext() {
    const nextMap = { 'Menunggu': 'Diproses', 'Diproses': 'Selesai' }
    const next = nextMap[pesanan.status]
    if (next) dispatch({ type: 'UPDATE_STATUS_PESANAN', idPesanan: pesanan.idPesanan, status: next })
    if (next === 'Selesai') onClose()
  }

  const nextLabel = { 'Menunggu': 'Proses Pesanan', 'Diproses': 'Tandai Selesai' }[pesanan.status]

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={`Detail Pesanan ${pesanan.idPesanan}`} size="md">
        <div className="p-5 space-y-4">
          {/* Info */}
          <div className="bg-coffee-cream/40 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Pelanggan</span>
              <span className="font-medium text-coffee-dark">{pelanggan?.nama || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">No. Meja</span>
              <span className="font-medium text-coffee-dark">{pesanan.noMeja}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal</span>
              <span className="font-medium text-coffee-dark">{formatTanggal(pesanan.tanggal)} · {pesanan.waktu}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Status</span>
              <StatusBadge status={pesanan.status} />
            </div>
          </div>

          {/* Items */}
          <div>
            <h4 className="font-medium text-coffee-dark mb-2 text-sm">Item Pesanan</h4>
            <div className="space-y-2">
              {pesanan.detailPesanan.map((detail, idx) => {
                const menuItem = state.menu.find(m => m.idMenu === detail.idMenu)
                return (
                  <div key={idx} className="flex justify-between items-start text-sm border-b border-gray-100 pb-2">
                    <div>
                      <span className="font-medium">{detail.jumlah}× {menuItem?.namaMenu || detail.idMenu}</span>
                      {detail.catatan && (
                        <p className="text-xs text-gray-400 italic mt-0.5">Catatan: {detail.catatan}</p>
                      )}
                    </div>
                    <span className="text-coffee-medium font-medium shrink-0 ml-2">{formatRupiah(detail.subtotal)}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center border-t border-gray-200 pt-3">
            <span className="font-heading font-bold text-coffee-dark">Total</span>
            <span className="font-heading font-bold text-xl text-coffee-dark">{formatRupiah(pesanan.totalHarga)}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setStrukModal(true)}
              className="btn-secondary flex items-center gap-1 text-sm"
            >
              <Printer className="w-4 h-4" /> Struk
            </button>
            {nextLabel && (
              <button onClick={handleNext} className="btn-primary flex-1 flex items-center justify-center gap-2">
                {nextLabel} <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </Modal>

      <StrukModal
        isOpen={strukModal}
        onClose={() => setStrukModal(false)}
        idPesanan={pesanan.idPesanan}
      />
    </>
  )
}

export default function PesananMasukPage() {
  const { state } = useApp()
  const [selected, setSelected] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const aktifPesanan = state.pesanan
    .filter(p => p.status === 'Menunggu' || p.status === 'Diproses')
    .sort((a, b) => (a.tanggal + a.waktu).localeCompare(b.tanggal + b.waktu))

  function handleSelect(pesanan) {
    setSelected(pesanan)
    setDetailOpen(true)
  }

  // Refresh selected when state changes
  const selectedUpdated = selected
    ? state.pesanan.find(p => p.idPesanan === selected.idPesanan) || selected
    : null

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-coffee-dark">Pesanan Masuk</h1>
        <p className="text-gray-500 text-sm">{aktifPesanan.length} pesanan aktif</p>
      </div>

      {aktifPesanan.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-16 text-center">
          <Clock className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">Belum ada pesanan masuk</p>
          <p className="text-gray-300 text-sm mt-1">Pesanan baru akan muncul di sini</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {aktifPesanan.map(pesanan => {
            const pelanggan = state.pengguna.find(u => u.idPengguna === pesanan.idPengguna)
            return (
              <div
                key={pesanan.idPesanan}
                onClick={() => handleSelect(pesanan)}
                className={`bg-white rounded-xl shadow-sm p-4 cursor-pointer hover:shadow-md transition-all border-l-4 ${
                  pesanan.status === 'Menunggu' ? 'border-l-yellow-400' : 'border-l-blue-400'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-heading font-bold text-coffee-dark">{pesanan.idPesanan}</span>
                      <StatusBadge status={pesanan.status} />
                    </div>
                    <p className="text-xs text-gray-400">{pelanggan?.nama} · Meja {pesanan.noMeja}</p>
                    <p className="text-xs text-gray-400">{formatTanggal(pesanan.tanggal)} · {pesanan.waktu}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 mt-1" />
                </div>

                <div className="space-y-1 mb-3">
                  {pesanan.detailPesanan.map((d, idx) => {
                    const menuItem = state.menu.find(m => m.idMenu === d.idMenu)
                    return (
                      <div key={idx} className="text-xs text-gray-600 flex gap-1">
                        <span className="text-coffee-medium font-medium">{d.jumlah}×</span>
                        <span>{menuItem?.namaMenu || d.idMenu}</span>
                        {d.catatan && <span className="text-gray-400 italic">· {d.catatan}</span>}
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-xs text-gray-400">{pesanan.detailPesanan.length} item</span>
                  <span className="font-semibold text-coffee-dark text-sm">{formatRupiah(pesanan.totalHarga)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <PesananDetailModal
        isOpen={detailOpen}
        onClose={() => setDetailOpen(false)}
        pesanan={selectedUpdated}
      />
    </div>
  )
}
