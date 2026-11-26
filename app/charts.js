// charts.js — Grafik canvas tanpa pustaka eksternal.
// drawBarChart: pemasukan vs pengeluaran per bulan.
// drawDonut: pembagian pengeluaran per kategori.

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(280, Math.round(rect.width));
  const height = Math.round(canvas.getAttribute('data-height') || 260);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function drawBarChart(canvas, months, highlightMonth) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padL = 64;
  const padR = 12;
  const padT = 18;
  const padB = 28;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;
  let maxVal = 0;
  for (const m of months) {
    maxVal = Math.max(maxVal, m.income, m.spending);
  }
  maxVal = Math.ceil(maxVal / 5000000) * 5000000 || 5000000;

  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const v = (maxVal * i) / 4;
    const y = padT + chartH - (chartH * i) / 4;
    ctx.strokeStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillText(formatIDRShort(v), padL - 8, y);
  }

  const groupW = chartW / months.length;
  const barW = Math.min(26, (groupW - 16) / 2);
  months.forEach((m, i) => {
    const cx = padL + groupW * i + groupW / 2;
    const incomeH = (m.income / maxVal) * chartH;
    const spendH = (m.spending / maxVal) * chartH;
    const isHi = highlightMonth && m.month === highlightMonth;
    ctx.fillStyle = isHi ? '#16a34a' : '#86efac';
    ctx.fillRect(cx - barW - 2, padT + chartH - incomeH, barW, incomeH);
    ctx.fillStyle = isHi ? '#dc2626' : '#fca5a5';
    ctx.fillRect(cx + 2, padT + chartH - spendH, barW, spendH);
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(formatMonthShort(m.month), cx, padT + chartH + 8);
  });

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(padL, 2, 10, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Pemasukan', padL + 14, 11);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(padL + 96, 2, 10, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Pengeluaran', padL + 110, 11);
}

function drawDonut(canvas, slices) {
  const { ctx, width, height } = setupCanvas(canvas);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 14;
  const inner = outer * 0.58;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) {
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Belum ada pengeluaran', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(formatIDRShort(total), cx, cy - 8);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('Total belanja', cx, cy + 10);
}
