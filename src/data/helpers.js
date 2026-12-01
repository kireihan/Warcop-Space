// Utility helpers

export function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString('id-ID')}`
}

export function formatTanggal(dateStr) {
  if (!dateStr) return '-'
  const [y, m, d] = dateStr.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des']
  return `${d} ${months[parseInt(m, 10) - 1]} ${y}`
}

export function generateMenuId(existingMenu) {
  const nums = existingMenu
    .map(m => parseInt(m.idMenu.replace('M', ''), 10))
    .filter(n => !isNaN(n))
  const max = nums.length ? Math.max(...nums) : 0
  return `M${String(max + 1).padStart(3, '0')}`
}
