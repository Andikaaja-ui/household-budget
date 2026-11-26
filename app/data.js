// data.js — Seed data + penyimpanan localStorage untuk Keluarga Wijaya.
// Satu-satunya sumber data aplikasi. Semua mutasi lewat fungsi di sini
// dan selalu disimpan ke localStorage.

const STORAGE_KEY = 'kwijaya-budget-v1';

const CATEGORIES = [
  { name: 'Belanja Harian', color: '#2563eb', type: 'expense' },
  { name: 'Makan & Minum', color: '#f59e0b', type: 'expense' },
  { name: 'Transportasi', color: '#0ea5e9', type: 'expense' },
  { name: 'Tagihan', color: '#8b5cf6', type: 'expense' },
  { name: 'Hiburan', color: '#ec4899', type: 'expense' },
  { name: 'Kesehatan', color: '#10b981', type: 'expense' },
  { name: 'Pendidikan', color: '#f97316', type: 'expense' },
  { name: 'Gaji', color: '#16a34a', type: 'income' },
  { name: 'Bonus', color: '#84cc16', type: 'income' }
];

const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => c.type === 'expense').map((c) => c.name);
const INCOME_CATEGORIES = CATEGORIES.filter((c) => c.type === 'income').map((c) => c.name);

function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.color : '#64748b';
}

function seedTransactions() {
  return [
    { id: 't01', date: '2026-11-01', description: 'Gaji bulanan — PT Nusantara Jaya', category: 'Gaji', type: 'income', amount: 12500000 },
    { id: 't02', date: '2026-11-01', description: 'Belanja mingguan — Super Indo', category: 'Belanja Harian', type: 'expense', amount: 485000 },
    { id: 't03', date: '2026-11-02', description: 'Bensin — Pertamina', category: 'Transportasi', type: 'expense', amount: 150000 },
    { id: 't04', date: '2026-11-02', description: 'Makan siang — Warung Bu Sari', category: 'Makan & Minum', type: 'expense', amount: 45000 },
    { id: 't05', date: '2026-11-03', description: 'Listrik PLN', category: 'Tagihan', type: 'expense', amount: 612000 },
    { id: 't06', date: '2026-11-04', description: 'Kopi & sarapan', category: 'Makan & Minum', type: 'expense', amount: 38000 },
    { id: 't07', date: '2026-11-05', description: 'Sayur & buah — Pasar Tradisional', category: 'Belanja Harian', type: 'expense', amount: 220000 },
    { id: 't08', date: '2026-11-05', description: 'Langganan Netflix', category: 'Hiburan', type: 'expense', amount: 186000 },
    { id: 't09', date: '2026-11-06', description: 'Tol & parkir', category: 'Transportasi', type: 'expense', amount: 85000 },
    { id: 't10', date: '2026-11-07', description: 'Makan malam keluarga', category: 'Makan & Minum', type: 'expense', amount: 320000 },
    { id: 't11', date: '2026-11-08', description: 'Obat & vitamin — Apotek', category: 'Kesehatan', type: 'expense', amount: 145000 },
    { id: 't12', date: '2026-11-09', description: 'Belanja harian — Indomaret', category: 'Belanja Harian', type: 'expense', amount: 178000 },
    { id: 't13', date: '2026-11-10', description: 'Internet IndiHome', category: 'Tagihan', type: 'expense', amount: 385000 },
    { id: 't14', date: '2026-11-11', description: 'Les matematika anak', category: 'Pendidikan', type: 'expense', amount: 500000 },
    { id: 't15', date: '2026-11-12', description: 'Ojek online', category: 'Transportasi', type: 'expense', amount: 62000 },
    { id: 't16', date: '2026-11-13', description: 'GoFood — makan malam', category: 'Makan & Minum', type: 'expense', amount: 95000 },
    { id: 't17', date: '2026-11-14', description: 'Belanja mingguan — Super Indo', category: 'Belanja Harian', type: 'expense', amount: 540000 },
    { id: 't18', date: '2026-11-15', description: 'Air PDAM', category: 'Tagihan', type: 'expense', amount: 128000 },
    { id: 't19', date: '2026-11-16', description: 'Bioskop keluarga', category: 'Hiburan', type: 'expense', amount: 240000 },
    { id: 't20', date: '2026-11-17', description: 'Dokter gigi — kontrol', category: 'Kesehatan', type: 'expense', amount: 350000 },
    { id: 't21', date: '2026-11-18', description: 'Makan siang kantor', category: 'Makan & Minum', type: 'expense', amount: 52000 },
    { id: 't22', date: '2026-11-19', description: 'Sayur & lauk — Pasar Tradisional', category: 'Belanja Harian', type: 'expense', amount: 195000 },
    { id: 't23', date: '2026-11-20', description: 'Bensin — Pertamina', category: 'Transportasi', type: 'expense', amount: 150000 },
    { id: 't24', date: '2026-11-21', description: 'BPJS Kesehatan', category: 'Tagihan', type: 'expense', amount: 210000 },
    { id: 't25', date: '2026-11-22', description: 'Buku & alat sekolah', category: 'Pendidikan', type: 'expense', amount: 275000 },
    { id: 't26', date: '2026-11-23', description: 'Makan di restoran keluarga', category: 'Makan & Minum', type: 'expense', amount: 410000 },
    { id: 't27', date: '2026-11-24', description: 'Langganan Spotify', category: 'Hiburan', type: 'expense', amount: 54000 },
    { id: 't28', date: '2026-11-25', description: 'Belanja mingguan — Super Indo', category: 'Belanja Harian', type: 'expense', amount: 462000 },
    { id: 't29', date: '2026-11-26', description: 'Servis motor', category: 'Transportasi', type: 'expense', amount: 380000 },
    { id: 't30', date: '2026-10-01', description: 'Gaji bulanan — PT Nusantara Jaya', category: 'Gaji', type: 'income', amount: 12500000 },
    { id: 't31', date: '2026-10-25', description: 'Bonus proyek', category: 'Bonus', type: 'income', amount: 700000 },
    { id: 't32', date: '2026-10-28', description: 'Belanja mingguan — Super Indo', category: 'Belanja Harian', type: 'expense', amount: 430000 },
    { id: 't33', date: '2026-10-29', description: 'Makan malam keluarga', category: 'Makan & Minum', type: 'expense', amount: 285000 },
    { id: 't34', date: '2026-10-30', description: 'Bensin — Pertamina', category: 'Transportasi', type: 'expense', amount: 150000 },
    { id: 't35', date: '2026-10-31', description: 'Listrik PLN', category: 'Tagihan', type: 'expense', amount: 598000 }
  ];
}

function seedBudgets() {
  return [
    { category: 'Belanja Harian', amount: 2500000 },
    { category: 'Makan & Minum', amount: 1200000 },
    { category: 'Transportasi', amount: 900000 },
    { category: 'Tagihan', amount: 1500000 },
    { category: 'Hiburan', amount: 400000 },
    { category: 'Kesehatan', amount: 600000 },
    { category: 'Pendidikan', amount: 800000 }
  ];
}

function seedGoals() {
  return [
    { id: 'g1', name: 'Dana Darurat', target: 20000000, saved: 12500000, note: 'Target 6 bulan biaya hidup' },
    { id: 'g2', name: 'Liburan Keluarga', target: 8000000, saved: 3200000, note: 'Bali, Desember 2026' },
    { id: 'g3', name: 'DP Motor', target: 15000000, saved: 6750000, note: 'Motor baru untuk Ayah' }
  ];
}

function seedBills() {
  return [
    { name: 'Listrik PLN', amount: 612000, due: '2026-11-03', status: 'Lunas' },
    { name: 'Internet IndiHome', amount: 385000, due: '2026-11-10', status: 'Lunas' },
    { name: 'Air PDAM', amount: 128000, due: '2026-11-15', status: 'Lunas' },
    { name: 'BPJS Kesehatan', amount: 210000, due: '2026-11-21', status: 'Lunas' },
    { name: 'Cicilan Motor', amount: 1150000, due: '2026-11-28', status: 'Belum dibayar' },
    { name: 'Iuran RT', amount: 50000, due: '2026-11-30', status: 'Belum dibayar' }
  ];
}

// Ringkasan bulanan Jul–Nov 2026 (angka agregat bulanan penuh).
// November dihitung dari transaksi di atas (pemasukan 12.500.000,
// pengeluaran 6.952.000) dan cocok dengan total transaksi.
const MONTHLY = [
  { month: '2026-07', income: 12500000, spending: 7850000, byCategory: { 'Belanja Harian': 2350000, 'Makan & Minum': 1100000, 'Transportasi': 950000, 'Tagihan': 1400000, 'Hiburan': 520000, 'Kesehatan': 480000, 'Pendidikan': 1050000 } },
  { month: '2026-08', income: 12500000, spending: 7420000, byCategory: { 'Belanja Harian': 2180000, 'Makan & Minum': 980000, 'Transportasi': 880000, 'Tagihan': 1380000, 'Hiburan': 460000, 'Kesehatan': 390000, 'Pendidikan': 1150000 } },
  { month: '2026-09', income: 12500000, spending: 8150000, byCategory: { 'Belanja Harian': 2450000, 'Makan & Minum': 1250000, 'Transportasi': 1020000, 'Tagihan': 1450000, 'Hiburan': 610000, 'Kesehatan': 540000, 'Pendidikan': 830000 } },
  { month: '2026-10', income: 13200000, spending: 7980000, byCategory: { 'Belanja Harian': 2300000, 'Makan & Minum': 1180000, 'Transportasi': 970000, 'Tagihan': 1420000, 'Hiburan': 580000, 'Kesehatan': 510000, 'Pendidikan': 1020000 } },
  { month: '2026-11', income: 12500000, spending: 6952000, byCategory: { 'Belanja Harian': 2080000, 'Makan & Minum': 960000, 'Transportasi': 827000, 'Tagihan': 1335000, 'Hiburan': 480000, 'Kesehatan': 495000, 'Pendidikan': 775000 } }
];

const CURRENT_MONTH = '2026-11';

function seedState() {
  return {
    household: 'Keluarga Wijaya',
    transactions: seedTransactions(),
    budgets: seedBudgets(),
    goals: seedGoals(),
    bills: seedBills(),
    monthly: MONTHLY,
    currentMonth: CURRENT_MONTH
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.budgets)) {
        return parsed;
      }
    }
  } catch (e) {
    // Data rusak: kembali ke data awal.
  }
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetState() {
  const fresh = seedState();
  saveState(fresh);
  return fresh;
}

// --- Perhitungan (selalu dari state, bukan angka hardcode di UI) ---

function monthOf(dateStr) {
  return dateStr.slice(0, 7);
}

function transactionsInMonth(state, month) {
  return state.transactions.filter((t) => monthOf(t.date) === month);
}

function totalsForMonth(state, month) {
  const list = transactionsInMonth(state, month);
  let income = 0;
  let spending = 0;
  for (const t of list) {
    if (t.type === 'income') income += t.amount;
    else spending += t.amount;
  }
  return { income, spending, remaining: income - spending, savingsRate: income > 0 ? (income - spending) / income : 0 };
}

function spentByCategory(state, month) {
  const out = {};
  for (const name of EXPENSE_CATEGORIES) out[name] = 0;
  for (const t of transactionsInMonth(state, month)) {
    if (t.type === 'expense' && Object.prototype.hasOwnProperty.call(out, t.category)) {
      out[t.category] += t.amount;
    }
  }
  return out;
}

function budgetFor(state, category) {
  const b = state.budgets.find((x) => x.category === category);
  return b ? b.amount : 0;
}

function monthlySummary(state, month) {
  return state.monthly.find((m) => m.month === month) || null;
}
