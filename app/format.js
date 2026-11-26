// format.js — Format mata uang Rupiah dan tanggal (Indonesia).

function formatIDR(amount) {
  const n = Math.round(Number(amount) || 0);
  const sign = n < 0 ? '-' : '';
  const digits = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return sign + 'Rp ' + digits;
}

function formatIDRShort(amount) {
  const n = Math.abs(Number(amount) || 0);
  if (n >= 1000000000) return 'Rp ' + (n / 1000000000).toFixed(1).replace('.', ',') + ' M';
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return formatIDR(amount);
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

function formatDate(dateStr) {
  // dateStr: '2026-11-03'
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const day = parseInt(parts[2], 10);
  const month = MONTH_NAMES[parseInt(parts[1], 10) - 1] || '';
  return day + ' ' + month + ' ' + parts[0];
}

function formatMonth(monthStr) {
  // monthStr: '2026-11'
  const parts = monthStr.split('-');
  if (parts.length !== 2) return monthStr;
  const month = MONTH_NAMES[parseInt(parts[1], 10) - 1] || '';
  return month + ' ' + parts[0];
}

function formatMonthShort(monthStr) {
  const parts = monthStr.split('-');
  if (parts.length !== 2) return monthStr;
  const full = MONTH_NAMES[parseInt(parts[1], 10) - 1] || '';
  return full.slice(0, 3);
}

function formatPercent(value) {
  return (Math.round(value * 1000) / 10).toString().replace('.', ',') + '%';
}
