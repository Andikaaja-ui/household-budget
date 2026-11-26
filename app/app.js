// app.js — Routing hash + logika UI untuk semua halaman.
// Halaman: #/ Dashboard, #/transactions, #/budgets, #/goals, #/reports.

let state = loadState();
let editingId = null;
let reportMonth = state.currentMonth;

const PAGES = ['dashboard', 'transactions', 'budgets', 'goals', 'reports'];

function $(sel) {
  return document.querySelector(sel);
}

function esc(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function save() {
  saveState(state);
}

// ---------- Routing ----------

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  return PAGES.includes(hash) ? hash : 'dashboard';
}

function route() {
  const page = currentRoute();
  document.querySelectorAll('.page').forEach((el) => {
    el.classList.toggle('active', el.id === 'page-' + page);
  });
  document.querySelectorAll('.nav-link').forEach((el) => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  render(page);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

// ---------- Dashboard ----------

function renderDashboard() {
  const month = state.currentMonth;
  const totals = totalsForMonth(state, month);
  const spent = spentByCategory(state, month);

  $('#stat-income').textContent = formatIDR(totals.income);
  $('#stat-spending').textContent = formatIDR(totals.spending);
  $('#stat-remaining').textContent = formatIDR(totals.remaining);
  $('#stat-rate').textContent = formatPercent(totals.savingsRate);
  $('#dash-month').textContent = formatMonth(month);

  const rows = EXPENSE_CATEGORIES.map((name) => {
    const value = spent[name] || 0;
    const pct = totals.spending > 0 ? value / totals.spending : 0;
    return { name, value, pct };
  }).sort((a, b) => b.value - a.value);

  $('#category-bars').innerHTML = rows
    .map(
      (r) => `
    <div class="bar-row">
      <div class="bar-label"><span class="dot" style="background:${categoryColor(r.name)}"></span>${esc(r.name)}</div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round(r.pct * 100)}%;background:${categoryColor(r.name)}"></div></div>
      <div class="bar-value">${formatIDR(r.value)} · ${formatPercent(r.pct)}</div>
    </div>`
    )
    .join('');

  const recent = [...state.transactions]
    .filter((t) => monthOf(t.date) === month)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 6);
  $('#recent-list').innerHTML = recent
    .map(
      (t) => `
    <li class="tx-item">
      <span class="dot" style="background:${categoryColor(t.category)}"></span>
      <span class="tx-desc">${esc(t.description)}<small>${formatDate(t.date)} · ${esc(t.category)}</small></span>
      <span class="tx-amount ${t.type === 'income' ? 'in' : 'out'}">${t.type === 'income' ? '+' : '-'} ${formatIDR(t.amount)}</span>
    </li>`
    )
    .join('');

  $('#bill-list').innerHTML = state.bills
    .map(
      (b) => `
    <li class="bill-item">
      <span class="bill-name">${esc(b.name)}<small>Jatuh tempo ${formatDate(b.due)}</small></span>
      <span class="bill-amount">${formatIDR(b.amount)}</span>
      <span class="badge ${b.status === 'Lunas' ? 'ok' : 'due'}">${esc(b.status)}</span>
    </li>`
    )
    .join('');
}

// ---------- Transaksi ----------

function transactionFilters() {
  return {
    month: $('#f-month').value,
    category: $('#f-category').value,
    type: $('#f-type').value,
    search: ($('#f-search').value || '').trim().toLowerCase()
  };
}

function filteredTransactions() {
  const f = transactionFilters();
  return state.transactions
    .filter((t) => (f.month === 'all' ? true : monthOf(t.date) === f.month))
    .filter((t) => (f.category === 'all' ? true : t.category === f.category))
    .filter((t) => (f.type === 'all' ? true : t.type === f.type))
    .filter((t) =>
      f.search === '' ||
      t.description.toLowerCase().includes(f.search) ||
      t.category.toLowerCase().includes(f.search)
    )
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function renderTransactions() {
  const list = filteredTransactions();
  const body = $('#tx-table tbody');
  if (list.length === 0) {
    body.innerHTML = '<tr><td colspan="5" class="empty">Tidak ada transaksi yang cocok dengan filter.</td></tr>';
  } else {
    body.innerHTML = list
      .map(
        (t) => `
      <tr>
        <td>${formatDate(t.date)}</td>
        <td>${esc(t.description)}<br><small class="muted">${esc(t.category)}</small></td>
        <td><span class="badge ${t.type === 'income' ? 'ok' : 'due'}">${t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
        <td class="num ${t.type === 'income' ? 'in' : 'out'}">${t.type === 'income' ? '+' : '-'} ${formatIDR(t.amount)}</td>
        <td class="actions">
          <button class="btn small" data-edit="${t.id}">Ubah</button>
          <button class="btn small danger" data-del="${t.id}">Hapus</button>
        </td>
      </tr>`
      )
      .join('');
  }
  const inc = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const exp = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  $('#tx-summary').textContent =
    list.length + ' transaksi · Pemasukan ' + formatIDR(inc) + ' · Pengeluaran ' + formatIDR(exp);
}

function fillCategoryOptions(select, categories, includeAll) {
  const current = select.value;
  select.innerHTML =
    (includeAll ? '<option value="all">Semua kategori</option>' : '') +
    categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  if (current && [...select.options].some((o) => o.value === current)) select.value = current;
}

function resetTxForm() {
  editingId = null;
  $('#tx-form-title').textContent = 'Tambah Transaksi';
  $('#tx-submit').textContent = 'Tambah';
  $('#tx-id').value = '';
  $('#tx-date').value = new Date().toISOString().slice(0, 10);
  $('#tx-desc').value = '';
  $('#tx-amount').value = '';
  $('#tx-type').value = 'expense';
  fillCategoryOptions($('#tx-category'), EXPENSE_CATEGORIES, false);
}

function onTxTypeChange() {
  const type = $('#tx-type').value;
  fillCategoryOptions($('#tx-category'), type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES, false);
}

function submitTxForm(event) {
  event.preventDefault();
  const date = $('#tx-date').value;
  const description = $('#tx-desc').value.trim();
  const category = $('#tx-category').value;
  const type = $('#tx-type').value;
  const amount = Math.round(Number($('#tx-amount').value));
  if (!date || !description || !category || !amount || amount <= 0) {
    $('#tx-form-msg').textContent = 'Lengkapi semua isian dengan benar: tanggal, keterangan, kategori, dan jumlah lebih dari 0.';
    return;
  }
  $('#tx-form-msg').textContent = '';
  if (editingId) {
    const t = state.transactions.find((x) => x.id === editingId);
    if (t) {
      t.date = date;
      t.description = description;
      t.category = category;
      t.type = type;
      t.amount = amount;
    }
  } else {
    state.transactions.push({
      id: 't' + Date.now().toString(36),
      date,
      description,
      category,
      type,
      amount
    });
  }
  save();
  resetTxForm();
  renderTransactions();
  renderDashboard();
}

function startEditTx(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  editingId = id;
  $('#tx-form-title').textContent = 'Ubah Transaksi';
  $('#tx-submit').textContent = 'Simpan Perubahan';
  $('#tx-id').value = id;
  $('#tx-date').value = t.date;
  $('#tx-desc').value = t.description;
  $('#tx-type').value = t.type;
  fillCategoryOptions($('#tx-category'), t.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES, false);
  $('#tx-category').value = t.category;
  $('#tx-amount').value = t.amount;
  $('#tx-form-msg').textContent = '';
  document.getElementById('tx-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function deleteTx(id) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return;
  if (!window.confirm('Hapus transaksi "' + t.description + '" (' + formatIDR(t.amount) + ')?')) return;
  state.transactions = state.transactions.filter((x) => x.id !== id);
  save();
  renderTransactions();
  renderDashboard();
}

// ---------- Anggaran ----------

function renderBudgets() {
  const month = state.currentMonth;
  const spent = spentByCategory(state, month);
  const totalBudget = state.budgets.reduce((s, b) => s + b.amount, 0);
  const totalSpent = EXPENSE_CATEGORIES.reduce((s, c) => s + (spent[c] || 0), 0);
  $('#budget-total').textContent =
    'Total anggaran ' + formatIDR(totalBudget) + ' · Terpakai ' + formatIDR(totalSpent) +
    ' (' + formatPercent(totalBudget > 0 ? totalSpent / totalBudget : 0) + ') · Sisa ' + formatIDR(totalBudget - totalSpent);

  $('#budget-list').innerHTML = state.budgets
    .map((b) => {
      const used = spent[b.category] || 0;
      const pct = b.amount > 0 ? used / b.amount : 0;
      const over = used > b.amount;
      const stateLabel = over
        ? 'Melebihi ' + formatIDR(used - b.amount)
        : 'Sisa ' + formatIDR(b.amount - used);
      const stateClass = over ? 'over' : pct >= 0.9 ? 'warn' : 'ok';
      return `
      <article class="card budget-card">
        <div class="card-head">
          <h3><span class="dot" style="background:${categoryColor(b.category)}"></span>${esc(b.category)}</h3>
          <span class="badge ${stateClass}">${stateLabel}</span>
        </div>
        <div class="progress"><div class="progress-fill ${stateClass}" style="width:${Math.min(100, Math.round(pct * 100))}%"></div></div>
        <p class="budget-numbers">${formatIDR(used)} dari ${formatIDR(b.amount)} · ${formatPercent(pct)}</p>
        <label class="inline-edit">Anggaran (Rp)
          <input type="number" min="0" step="1000" value="${b.amount}" data-budget="${esc(b.category)}">
          <button class="btn small" data-save-budget="${esc(b.category)}">Simpan</button>
        </label>
      </article>`;
    })
    .join('');
}

function saveBudget(category) {
  const input = document.querySelector('input[data-budget="' + category + '"]');
  if (!input) return;
  const value = Math.round(Number(input.value));
  if (Number.isNaN(value) || value < 0) {
    alert('Jumlah anggaran harus angka 0 atau lebih.');
    return;
  }
  const b = state.budgets.find((x) => x.category === category);
  if (b) b.amount = value;
  save();
  renderBudgets();
}

// ---------- Tujuan ----------

function renderGoals() {
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  $('#goals-total').textContent =
    'Total terkumpul ' + formatIDR(totalSaved) + ' dari target ' + formatIDR(totalTarget) +
    ' (' + formatPercent(totalTarget > 0 ? totalSaved / totalTarget : 0) + ')';

  $('#goal-list').innerHTML = state.goals
    .map((g) => {
      const pct = g.target > 0 ? g.saved / g.target : 0;
      const done = g.saved >= g.target;
      return `
      <article class="card goal-card">
        <div class="card-head">
          <h3>${esc(g.name)}</h3>
          <span class="badge ${done ? 'ok' : 'due'}">${done ? 'Tercapai' : formatPercent(pct)}</span>
        </div>
        <p class="muted">${esc(g.note)}</p>
        <div class="progress"><div class="progress-fill ok" style="width:${Math.min(100, Math.round(pct * 100))}%"></div></div>
        <p class="budget-numbers">${formatIDR(g.saved)} dari ${formatIDR(g.target)} · Kurang ${formatIDR(Math.max(0, g.target - g.saved))}</p>
        <label class="inline-edit">Tambah dana (Rp)
          <input type="number" min="1000" step="1000" placeholder="cth 100000" data-goal="${g.id}">
          <button class="btn small" data-add-goal="${g.id}">Tambah</button>
        </label>
      </article>`;
    })
    .join('');
}

function addToGoal(id) {
  const input = document.querySelector('input[data-goal="' + id + '"]');
  if (!input) return;
  const value = Math.round(Number(input.value));
  if (Number.isNaN(value) || value <= 0) {
    alert('Masukkan jumlah dana lebih dari 0.');
    return;
  }
  const g = state.goals.find((x) => x.id === id);
  if (!g) return;
  g.saved += value;
  save();
  renderGoals();
}

// ---------- Laporan ----------

function renderReports() {
  const summary = monthlySummary(state, reportMonth);
  if (!summary) return;
  $('#report-month-label').textContent = formatMonth(reportMonth);
  $('#report-income').textContent = formatIDR(summary.income);
  $('#report-spending').textContent = formatIDR(summary.spending);
  $('#report-remaining').textContent = formatIDR(summary.income - summary.spending);
  $('#report-rate').textContent = formatPercent(
    summary.income > 0 ? (summary.income - summary.spending) / summary.income : 0
  );
  const months = state.monthly;
  drawBarChart($('#chart-bars'), months, reportMonth);
  const slices = EXPENSE_CATEGORIES.map((name) => ({
    name,
    value: (summary.byCategory && summary.byCategory[name]) || 0,
    color: categoryColor(name)
  })).filter((s) => s.value > 0);
  drawDonut($('#chart-donut'), slices);
  $('#donut-legend').innerHTML = slices
    .map((s) => {
      const pct = summary.spending > 0 ? s.value / summary.spending : 0;
      return `<li><span class="dot" style="background:${s.color}"></span>${esc(s.name)} — ${formatIDR(s.value)} (${formatPercent(pct)})</li>`;
    })
    .join('');
}

// ---------- Render dispatcher ----------

function render(page) {
  if (page === 'dashboard') renderDashboard();
  else if (page === 'transactions') renderTransactions();
  else if (page === 'budgets') renderBudgets();
  else if (page === 'goals') renderGoals();
  else if (page === 'reports') renderReports();
}

function renderAll() {
  renderDashboard();
  renderTransactions();
  renderBudgets();
  renderGoals();
  renderReports();
}

// ---------- Init ----------

function initFilters() {
  const months = [...new Set(state.transactions.map((t) => monthOf(t.date)))].sort().reverse();
  $('#f-month').innerHTML =
    '<option value="all">Semua bulan</option>' +
    months.map((m) => `<option value="${m}">${formatMonth(m)}</option>`).join('');
  $('#f-month').value = state.currentMonth;
  fillCategoryOptions($('#f-category'), CATEGORIES.map((c) => c.name), true);

  const reportSelect = $('#report-month');
  reportSelect.innerHTML = state.monthly
    .map((m) => `<option value="${m.month}">${formatMonth(m.month)}</option>`)
    .join('');
  reportSelect.value = reportMonth;
}

function initEvents() {
  $('#f-month').addEventListener('change', renderTransactions);
  $('#f-category').addEventListener('change', renderTransactions);
  $('#f-type').addEventListener('change', renderTransactions);
  $('#f-search').addEventListener('input', renderTransactions);
  $('#tx-form').addEventListener('submit', submitTxForm);
  $('#tx-type').addEventListener('change', onTxTypeChange);
  $('#tx-cancel').addEventListener('click', () => {
    resetTxForm();
    $('#tx-form-msg').textContent = '';
  });
  $('#tx-reset').addEventListener('click', () => {
    if (!window.confirm('Kembalikan semua data ke data awal Keluarga Wijaya?')) return;
    state = resetState();
    reportMonth = state.currentMonth;
    initFilters();
    resetTxForm();
    renderAll();
  });
  $('#tx-table').addEventListener('click', (event) => {
    const editBtn = event.target.closest('[data-edit]');
    const delBtn = event.target.closest('[data-del]');
    if (editBtn) startEditTx(editBtn.dataset.edit);
    if (delBtn) deleteTx(delBtn.dataset.del);
  });
  $('#budget-list').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-save-budget]');
    if (btn) saveBudget(btn.dataset.saveBudget);
  });
  $('#goal-list').addEventListener('click', (event) => {
    const btn = event.target.closest('[data-add-goal]');
    if (btn) addToGoal(btn.dataset.addGoal);
  });
  $('#report-month').addEventListener('change', (event) => {
    reportMonth = event.target.value;
    renderReports();
  });
  window.addEventListener('resize', () => {
    if (currentRoute() === 'reports') renderReports();
  });
}

initFilters();
initEvents();
resetTxForm();
route();
