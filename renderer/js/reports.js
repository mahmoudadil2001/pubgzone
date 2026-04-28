const ReportsPage = {
  render() {
    const s = MockData.stats;
    const totalTreatments = MockData.treatmentStats.reduce((sum, t) => sum + t.count, 0);
    return `
      <div class="report-cards">
        <div class="report-stat"><div class="rs-icon" style="background:var(--gradient-primary)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><div class="rs-value" style="color:var(--primary-400)">${s.totalPatients.toLocaleString('ar')}</div><div class="rs-label">إجمالي المرضى</div></div>
        <div class="report-stat"><div class="rs-icon" style="background:var(--gradient-accent)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div><div class="rs-value" style="color:var(--accent-400)">${totalTreatments}</div><div class="rs-label">إجمالي العلاجات</div></div>
        <div class="report-stat"><div class="rs-icon" style="background:var(--gradient-success)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="rs-value" style="color:var(--success-400)">${s.monthlyRevenue.toLocaleString('ar')}</div><div class="rs-label">إيرادات هذا الشهر (ر.س)</div></div>
        <div class="report-stat"><div class="rs-icon" style="background:var(--gradient-danger)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div><div class="rs-value" style="color:var(--danger-400)">${s.pendingPayments.toLocaleString('ar')}</div><div class="rs-label">مدفوعات معلقة (ر.س)</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-header"><h3>🦷 أكثر العلاجات طلباً</h3></div>
          <div class="h-bar-chart" id="treatment-chart"></div>
        </div>
        <div class="card">
          <div class="section-header"><h3>📈 الإيرادات الشهرية</h3></div>
          <div class="bar-chart" id="report-revenue-chart" style="height:220px"></div>
        </div>
      </div>

      <div class="card" style="margin-top:20px">
        <div class="section-header"><h3>📋 ملخص الفواتير</h3></div>
        <div class="stats-grid" style="margin-top:16px">
          <div class="stat-card"><div class="stat-icon" style="background:var(--gradient-success)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div><div class="stat-info"><div class="stat-label">مدفوعة</div><div class="stat-value" style="font-size:1.4rem">${MockData.invoices.filter(i => i.status === 'مدفوع').length}</div></div></div>
          <div class="stat-card"><div class="stat-icon" style="background:var(--gradient-warning)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><div class="stat-info"><div class="stat-label">جزئية</div><div class="stat-value" style="font-size:1.4rem">${MockData.invoices.filter(i => i.status === 'جزئي').length}</div></div></div>
          <div class="stat-card"><div class="stat-icon" style="background:var(--gradient-danger)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></div><div class="stat-info"><div class="stat-label">غير مدفوعة</div><div class="stat-value" style="font-size:1.4rem">${MockData.invoices.filter(i => i.status === 'غير مدفوع').length}</div></div></div>
        </div>
      </div>
    `;
  },

  init() {
    this.renderTreatmentChart();
    this.renderRevenueChart();
  },

  renderTreatmentChart() {
    const container = document.getElementById('treatment-chart');
    if (!container) return;
    const maxCount = Math.max(...MockData.treatmentStats.map(t => t.count));
    container.innerHTML = MockData.treatmentStats.map(t => {
      const width = (t.count / maxCount * 100);
      return `<div class="h-bar-item"><div class="h-bar-label">${t.name}</div><div class="h-bar-track"><div class="h-bar-fill" style="width:${width}%;background:${t.color}">${t.count}</div></div><div class="h-bar-count">${t.count}</div></div>`;
    }).join('');
  },

  renderRevenueChart() {
    const chart = document.getElementById('report-revenue-chart');
    if (!chart) return;
    const data = MockData.monthlyRevenue;
    const max = Math.max(...data.map(d => d.amount)) || 1;
    chart.innerHTML = data.map(d => {
      const h = d.amount > 0 ? (d.amount / max * 180) : 4;
      return `<div class="bar-item"><div class="bar-fill" style="height:${h}px;background:var(--gradient-accent)" data-value="${d.amount > 0 ? d.amount.toLocaleString('ar') : '-'}"></div><div class="bar-label">${d.month}</div></div>`;
    }).join('');
  },

  destroy() {}
};
