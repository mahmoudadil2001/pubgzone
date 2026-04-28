const DashboardPage = {
  render() {
    const s = MockData.stats;
    const revenueChange = ((s.monthlyRevenue - s.lastMonthRevenue) / s.lastMonthRevenue * 100).toFixed(1);
    return `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: var(--gradient-primary)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div class="stat-info">
            <div class="stat-label">إجمالي المرضى</div>
            <div class="stat-value">${s.totalPatients.toLocaleString('ar')}</div>
            <div class="stat-change positive">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>
              +${s.newPatientsThisMonth} هذا الشهر
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: var(--gradient-accent)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <div class="stat-info">
            <div class="stat-label">مواعيد اليوم</div>
            <div class="stat-value">${s.todayAppointments}</div>
            <div class="stat-change positive">${s.completedToday} مكتملة</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: var(--gradient-success)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div class="stat-info">
            <div class="stat-label">إيرادات الشهر</div>
            <div class="stat-value">${s.monthlyRevenue.toLocaleString('ar')} <span style="font-size:0.8rem;color:var(--text-muted)">ر.س</span></div>
            <div class="stat-change ${revenueChange > 0 ? 'positive' : 'negative'}">
              ${revenueChange > 0 ? '+' : ''}${revenueChange}% عن الشهر السابق
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: var(--gradient-violet)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C8 2 4 6 4 10c0 2.5 1 4 2 5.5L12 22l6-6.5c1-1.5 2-3 2-5.5 0-4-4-8-8-8z"/><circle cx="12" cy="10" r="2"/></svg>
          </div>
          <div class="stat-info">
            <div class="stat-label">علاجات نشطة</div>
            <div class="stat-value">${s.activeTreatments}</div>
            <div class="stat-change positive">${s.pendingPayments.toLocaleString('ar')} ر.س متبقية</div>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="card chart-container">
          <div class="chart-header">
            <h3>📊 الإيرادات الشهرية</h3>
            <span style="font-size:0.82rem;color:var(--text-muted)">2026</span>
          </div>
          <div class="chart-body">
            <div class="bar-chart" id="revenue-chart"></div>
          </div>
        </div>

        <div class="card">
          <div class="section-header">
            <h3>📅 مواعيد اليوم</h3>
            <button class="btn btn-sm btn-secondary" onclick="App.navigateTo('appointments')">عرض الكل</button>
          </div>
          <div id="today-appointments"></div>
        </div>

        <div class="card">
          <div class="section-header">
            <h3>⚡ إجراءات سريعة</h3>
          </div>
          <div class="quick-actions">
            <button class="quick-action-btn" onclick="App.navigateTo('patients'); setTimeout(()=>PatientsPage.openAddModal(),100)">
              <div class="action-icon" style="background:var(--gradient-primary)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
              </div>
              إضافة مريض
            </button>
            <button class="quick-action-btn" onclick="App.navigateTo('appointments'); setTimeout(()=>AppointmentsPage.openAddModal(),100)">
              <div class="action-icon" style="background:var(--gradient-accent)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/></svg>
              </div>
              حجز موعد
            </button>
            <button class="quick-action-btn" onclick="App.navigateTo('finance')">
              <div class="action-icon" style="background:var(--gradient-success)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              </div>
              إنشاء فاتورة
            </button>
            <button class="quick-action-btn" onclick="App.navigateTo('reports')">
              <div class="action-icon" style="background:var(--gradient-violet)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              </div>
              عرض التقارير
            </button>
          </div>
        </div>

        <div class="card">
          <div class="section-header">
            <h3>🕐 آخر النشاطات</h3>
          </div>
          <div class="activity-list">
            <div class="activity-item"><div class="activity-dot" style="background:var(--success-500)"></div><div class="activity-content"><p>تم إكمال علاج <strong>ريم السبيعي</strong> - تبييض أسنان</p><span>منذ ساعة</span></div></div>
            <div class="activity-item"><div class="activity-dot" style="background:var(--primary-500)"></div><div class="activity-content"><p>تم تسجيل مريض جديد: <strong>منال الغامدي</strong></p><span>منذ 3 ساعات</span></div></div>
            <div class="activity-item"><div class="activity-dot" style="background:var(--warning-500)"></div><div class="activity-content"><p>فاتورة جديدة بقيمة <strong>5,000 ر.س</strong> - عبدالرحمن الشهري</p><span>منذ 5 ساعات</span></div></div>
            <div class="activity-item"><div class="activity-dot" style="background:var(--danger-500)"></div><div class="activity-content"><p>تم إلغاء موعد <strong>فاطمة الزهراني</strong></p><span>أمس</span></div></div>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    this.renderChart();
    this.renderTodayAppointments();
  },

  renderChart() {
    const chart = document.getElementById('revenue-chart');
    if (!chart) return;
    const data = MockData.monthlyRevenue;
    const max = Math.max(...data.map(d => d.amount)) || 1;
    chart.innerHTML = data.map(d => {
      const h = d.amount > 0 ? (d.amount / max * 160) : 4;
      return `<div class="bar-item"><div class="bar-fill" style="height:${h}px" data-value="${d.amount > 0 ? d.amount.toLocaleString('ar') + ' ر.س' : '-'}"></div><div class="bar-label">${d.month}</div></div>`;
    }).join('');
  },

  renderTodayAppointments() {
    const container = document.getElementById('today-appointments');
    if (!container) return;
    const today = MockData.appointments.filter(a => a.date === '2026-04-28').slice(0, 5);
    container.innerHTML = today.map(a => {
      const statusClass = a.status === 'مؤكد' ? 'badge-success' : a.status === 'قيد الانتظار' ? 'badge-warning' : 'badge-danger';
      return `<div class="mini-appointment"><div class="time">${a.time}</div><div class="appt-info"><div class="name">${a.patientName}</div><div class="type">${a.type}</div></div><span class="badge ${statusClass}">${a.status}</span></div>`;
    }).join('');
  },

  destroy() {}
};
