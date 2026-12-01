import React, { useRef } from 'react'
import { useApp } from '../context/AppContext'
import { formatRupiah, formatTanggal } from '../data/helpers'
import Modal from './Modal'
import { Printer, Coffee } from 'lucide-react'

export default function StrukModal({ isOpen, onClose, idPesanan }) {
  const { state, dispatch } = useApp()
  const printRef = useRef(null)

  if (!isOpen || !idPesanan) return null

  const pesanan = state.pesanan.find(p => p.idPesanan === idPesanan)
  if (!pesanan) return null

  let struk = state.struk.find(s => s.idPesanan === idPesanan)
  if (!struk) {
    // Auto-create struk if doesn't exist
    dispatch({ type: 'BUAT_STRUK', idPesanan })
    struk = { noStruk: 'STR-...', idPesanan, tanggalCetak: new Date().toISOString().slice(0, 10), total: pesanan.totalHarga }
  }

  const pelanggan = state.pengguna.find(u => u.idPengguna === pesanan.idPengguna)

  function handleCetak() {
    window.print()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pratinjau Struk" size="sm">
      {/* Print area */}
      <div className="print-struk" ref={printRef}>
        <div className="p-5" id="struk-content">
          {/* Header */}
          <div className="text-center border-b border-dashed border-gray-300 pb-4 mb-4">
            <div className="flex justify-center mb-2">
              <Coffee className="w-8 h-8 text-coffee-medium" />
            </div>
            <h2 className="font-heading text-xl font-bold text-coffee-dark">Warcop Space</h2>
            <p className="text-xs text-gray-500">Kedai Kopi UMKM</p>
            <p className="text-xs text-gray-400 mt-1">Jl. Kopi Nusantara No. 7</p>
          </div>

          {/* Info Struk */}
          <div className="text-sm space-y-1 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-500">No. Struk</span>
              <span className="font-medium">{struk.noStruk}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">ID Pesanan</span>
              <span className="font-medium">{pesanan.idPesanan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Pelanggan</span>
              <span className="font-medium">{pelanggan?.nama || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">No. Meja</span>
              <span className="font-medium">{pesanan.noMeja || '-'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tanggal</span>
              <span className="font-medium">{formatTanggal(pesanan.tanggal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Waktu</span>
              <span className="font-medium">{pesanan.waktu}</span>
            </div>
          </div>

          {/* Daftar Item */}
          <div className="border-t border-dashed border-gray-300 pt-4 mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="text-gray-500 font-medium pb-2">Item</th>
                  <th className="text-gray-500 font-medium pb-2 text-center">Qty</th>
                  <th className="text-gray-500 font-medium pb-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pesanan.detailPesanan.map((detail, idx) => {
                  const menuItem = state.menu.find(m => m.idMenu === detail.idMenu)
                  return (
                    <tr key={idx}>
                      <td className="py-1.5">
                        <div>{menuItem?.namaMenu || detail.idMenu}</div>
                        {detail.catatan && (
                          <div className="text-xs text-gray-400 italic">*{detail.catatan}</div>
                        )}
                      </td>
                      <td className="py-1.5 text-center">{detail.jumlah}</td>
                      <td className="py-1.5 text-right">{formatRupiah(detail.subtotal)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Total */}
          <div className="border-t-2 border-coffee-dark pt-3 mb-4">
            <div className="flex justify-between items-center">
              <span className="font-heading text-lg font-bold text-coffee-dark">TOTAL</span>
              <span className="font-heading text-lg font-bold text-coffee-dark">{formatRupiah(pesanan.totalHarga)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 border-t border-dashed border-gray-300 pt-4">
            <p>Terima kasih sudah berkunjung!</p>
            <p className="mt-1">Sampai jumpa lagi di Warcop Space ☕</p>
          </div>
        </div>
      </div>

      {/* Tombol Cetak */}
      <div className="p-5 border-t border-gray-100 no-print">
        <button
          onClick={handleCetak}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <Printer className="w-4 h-4" />
          Cetak Struk
        </button>
      </div>
    </Modal>
  )
}
