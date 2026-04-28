const FinancePage = {
  render() {
    const totalRevenue = MockData.invoices.reduce((s, i) => s + i.paid, 0);
    const totalDue = MockData.invoices.reduce((s, i) => s + (i.amount - i.paid), 0);
    const totalAmount = MockData.invoices.reduce((s, i) => s + i.amount, 0);
    return `
      <div class="finance-summary">
        <div class="finance-card revenue"><div class="fc-label">إجمالي الإيرادات</div><div class="fc-value">${totalRevenue.toLocaleString('ar')} <small>ر.س</small></div><div class="fc-sub">${MockData.invoices.filter(i => i.status === 'مدفوع').length} فاتورة مدفوعة</div></div>
        <div class="finance-card expenses"><div class="fc-label">المبالغ المتبقية</div><div class="fc-value">${totalDue.toLocaleString('ar')} <small>ر.س</small></div><div class="fc-sub">${MockData.invoices.filter(i => i.status !== 'مدفوع').length} فاتورة معلقة</div></div>
        <div class="finance-card net"><div class="fc-label">إجمالي الفواتير</div><div class="fc-value">${totalAmount.toLocaleString('ar')} <small>ر.س</small></div><div class="fc-sub">${MockData.invoices.length} فاتورة</div></div>
      </div>
      <div class="section-header">
        <h3>الفواتير</h3>
        <button class="btn btn-primary" id="add-invoice-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          فاتورة جديدة
        </button>
      </div>
      <div class="filter-bar">
        <input type="text" class="search-input" id="invoice-search" placeholder="🔍 بحث بالاسم أو رقم الفاتورة...">
        <select class="filter-select" id="invoice-status-filter">
          <option value="">كل الحالات</option>
          <option value="مدفوع">مدفوع</option>
          <option value="جزئي">جزئي</option>
          <option value="غير مدفوع">غير مدفوع</option>
        </select>
      </div>
      <div class="card">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead><tr><th>رقم الفاتورة</th><th>المريض</th><th>التاريخ</th><th>نوع العلاج</th><th>المبلغ</th><th>المدفوع</th><th>الحالة</th><th>طريقة الدفع</th></tr></thead>
            <tbody id="invoices-table-body"></tbody>
          </table>
        </div>
      </div>
    `;
  },

  init() {
    this.renderTable(MockData.invoices);
    document.getElementById('invoice-search')?.addEventListener('input', () => this.filterInvoices());
    document.getElementById('invoice-status-filter')?.addEventListener('change', () => this.filterInvoices());
  },

  renderTable(invoices) {
    const tbody = document.getElementById('invoices-table-body');
    if (!tbody) return;
    const badgeMap = { 'مدفوع': 'badge-success', 'جزئي': 'badge-warning', 'غير مدفوع': 'badge-danger' };
    tbody.innerHTML = invoices.map(inv => `
      <tr>
        <td><strong style="color:var(--primary-400)">${inv.id}</strong></td>
        <td><strong style="color:var(--text-primary)">${inv.patientName}</strong></td>
        <td>${inv.date}</td>
        <td>${inv.type}</td>
        <td style="font-weight:600">${inv.amount.toLocaleString('ar')} ر.س</td>
        <td style="color:var(--success-400);font-weight:600">${inv.paid.toLocaleString('ar')} ر.س</td>
        <td><span class="badge ${badgeMap[inv.status]}">${inv.status}</span></td>
        <td>${inv.method}</td>
      </tr>
    `).join('');
  },

  filterInvoices() {
    const search = (document.getElementById('invoice-search')?.value || '').toLowerCase();
    const status = document.getElementById('invoice-status-filter')?.value || '';
    const filtered = MockData.invoices.filter(inv => {
      return (!search || inv.patientName.toLowerCase().includes(search) || inv.id.toLowerCase().includes(search))
        && (!status || inv.status === status);
    });
    this.renderTable(filtered);
  },

  destroy() {}
};
