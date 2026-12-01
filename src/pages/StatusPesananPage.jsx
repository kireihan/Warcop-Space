import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { ClipboardList, Clock, CheckCircle, Loader } from 'lucide-react'
import { formatRupiah, formatTanggal } from '../data/helpers'
import StrukModal from '../components/StrukModal'

function StatusBadge({ status }) {
  if (status === 'Menunggu') return <span className="badge-menunggu flex items-center gap-1"><Clock className="w-3 h-3" />{status}</span>
  if (status === 'Diproses') return <span className="badge-diproses flex items-center gap-1"><Loader className="w-3 h-3 animate-spin" />{status}</span>
  if (status === 'Selesai') return <span className="badge-selesai flex items-center gap-1"><CheckCircle className="w-3 h-3" />{status}</span>
  return <span className="text-xs">{status}</span>
}

export default function StatusPesananPage() {
  const { state } = useApp()
  const [strukModal, setStrukModal] = useState({ open: false, idPesanan: null })

  const myPesanan = state.pesanan
    .filter(p => p.idPengguna === state.currentUser?.idPengguna)
    .sort((a, b) => (b.tanggal + b.waktu).localeCompare(a.tanggal + a.waktu))

  return (
    <div className="max-w-2xl mx-auto px-4 py-5">
      <div className="mb-5">
        <h1 className="font-heading text-2xl font-bold text-coffee-dark">Status Pesanan</h1>
        <p className="text-gray-500 text-sm mt-0.5">Pantau pesananmu di sini</p>
      </div>

      {myPesanan.length === 0 ? (
        <div className="text-center py-16">
          <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">Belum ada pesanan</p>
          <p className="text-gray-300 text-sm mt-1">Pesan sekarang dari katalog menu</p>
        </div>
      ) : (
        <div className="space-y-4">
          {myPesanan.map(pesanan => (
            <div key={pesanan.idPesanan} className="card border-l-4 border-l-coffee-accent">
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-heading font-bold text-coffee-dark">{pesanan.idPesanan}</span>
                      <StatusBadge status={pesanan.status} />
                    </div>
                    <p className="text-xs text-gray-400">
                      {formatTanggal(pesanan.tanggal)} · {pesanan.waktu} · Meja {pesanan.noMeja}
                    </p>
                  </div>
                  <span className="font-semibold text-coffee-dark text-sm">{formatRupiah(pesanan.totalHarga)}</span>
                </div>

                {/* Detail Items */}
                <div className="space-y-1 mb-3">
                  {pesanan.detailPesanan.map((detail, idx) => {
                    const menuItem = state.menu.find(m => m.idMenu === detail.idMenu)
                    return (
                      <div key={idx} className="flex justify-between text-sm text-gray-600">
                        <span>
                          {detail.jumlah}× {menuItem?.namaMenu || detail.idMenu}
                          {detail.catatan && <span className="text-xs text-gray-400 ml-1 italic">({detail.catatan})</span>}
                        </span>
                        <span>{formatRupiah(detail.subtotal)}</span>
                      </div>
                    )
                  })}
                </div>

                {/* Lihat Struk */}
                {(pesanan.status === 'Selesai' || state.struk.find(s => s.idPesanan === pesanan.idPesanan)) && (
                  <button
                    onClick={() => setStrukModal({ open: true, idPesanan: pesanan.idPesanan })}
                    className="btn-secondary text-xs py-1.5 px-3"
                  >
                    Lihat Struk
                  </button>
                )}

                {/* Progress Indicator */}
                <div className="mt-3 flex items-center gap-2">
                  {['Menunggu', 'Diproses', 'Selesai'].map((step, idx) => {
                    const steps = ['Menunggu', 'Diproses', 'Selesai']
                    const currentIdx = steps.indexOf(pesanan.status)
                    const isActive = idx <= currentIdx
                    return (
                      <React.Fragment key={step}>
                        <div className={`flex items-center gap-1`}>
                          <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-coffee-medium' : 'bg-gray-200'}`} />
                          <span className={`text-xs ${isActive ? 'text-coffee-medium font-medium' : 'text-gray-300'}`}>{step}</span>
                        </div>
                        {idx < 2 && <div className={`flex-1 h-px ${idx < currentIdx ? 'bg-coffee-medium' : 'bg-gray-200'}`} />}
                      </React.Fragment>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <StrukModal
        isOpen={strukModal.open}
        onClose={() => setStrukModal({ open: false, idPesanan: null })}
        idPesanan={strukModal.idPesanan}
      />
    </div>
  )
}
