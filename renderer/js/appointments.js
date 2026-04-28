const AppointmentsPage = {
  currentView: 'list',
  render() {
    return `
      <div class="section-header">
        <div style="display:flex;align-items:center;gap:16px">
          <h3>إدارة المواعيد</h3>
          <div class="tabs">
            <button class="tab-btn active" data-view="list" onclick="AppointmentsPage.switchView('list')">قائمة</button>
            <button class="tab-btn" data-view="calendar" onclick="AppointmentsPage.switchView('calendar')">تقويم</button>
          </div>
        </div>
        <button class="btn btn-primary" id="add-appointment-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          حجز موعد
        </button>
      </div>
      <div class="filter-bar">
        <input type="text" class="search-input" id="appt-search" placeholder="🔍 بحث بالاسم...">
        <select class="filter-select" id="appt-status-filter">
          <option value="">كل الحالات</option>
          <option value="مؤكد">مؤكد</option>
          <option value="قيد الانتظار">قيد الانتظار</option>
          <option value="ملغي">ملغي</option>
        </select>
        <select class="filter-select" id="appt-doctor-filter">
          <option value="">كل الأطباء</option>
          ${MockData.doctors.map(d => `<option value="${d}">${d}</option>`).join('')}
        </select>
      </div>
      <div id="appointments-content"></div>
      <div class="modal-overlay" id="appointment-modal">
        <div class="modal">
          <div class="modal-header"><h2>حجز موعد جديد</h2><button class="modal-close" id="close-appt-modal">✕</button></div>
          <div class="modal-body">
            <div class="form-group"><label class="form-label">المريض</label><select class="form-select" id="a-patient">${MockData.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">التاريخ</label><input type="date" class="form-input" id="a-date"></div>
              <div class="form-group"><label class="form-label">الوقت</label><input type="time" class="form-input" id="a-time"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">نوع العلاج</label><select class="form-select" id="a-type">${MockData.treatmentTypes.map(t => `<option>${t}</option>`).join('')}</select></div>
              <div class="form-group"><label class="form-label">الطبيب</label><select class="form-select" id="a-doctor">${MockData.doctors.map(d => `<option>${d}</option>`).join('')}</select></div>
            </div>
            <div class="form-group"><label class="form-label">المدة (دقيقة)</label><input type="number" class="form-input" id="a-duration" value="30"></div>
            <div class="form-group"><label class="form-label">ملاحظات</label><textarea class="form-textarea" id="a-notes" placeholder="ملاحظات إضافية..."></textarea></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="save-appt-btn">حفظ الموعد</button>
            <button class="btn btn-secondary" id="cancel-appt-btn">إلغاء</button>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    this.renderList();
    document.getElementById('add-appointment-btn')?.addEventListener('click', () => this.openAddModal());
    document.getElementById('close-appt-modal')?.addEventListener('click', () => this.closeModal());
    document.getElementById('cancel-appt-btn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('save-appt-btn')?.addEventListener('click', () => this.saveAppointment());
    document.getElementById('appointment-modal')?.addEventListener('click', (e) => { if (e.target.id === 'appointment-modal') this.closeModal(); });
    document.getElementById('appt-search')?.addEventListener('input', () => this.filterAppointments());
    document.getElementById('appt-status-filter')?.addEventListener('change', () => this.filterAppointments());
    document.getElementById('appt-doctor-filter')?.addEventListener('change', () => this.filterAppointments());
  },

  switchView(view) {
    this.currentView = view;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
    if (view === 'list') this.renderList();
    else this.renderCalendar();
  },

  getFilteredAppointments() {
    const search = (document.getElementById('appt-search')?.value || '').toLowerCase();
    const status = document.getElementById('appt-status-filter')?.value || '';
    const doctor = document.getElementById('appt-doctor-filter')?.value || '';
    return MockData.appointments.filter(a => {
      return (!search || a.patientName.toLowerCase().includes(search))
        && (!status || a.status === status)
        && (!doctor || a.doctor === doctor);
    });
  },

  filterAppointments() {
    if (this.currentView === 'list') this.renderList();
  },

  renderList() {
    const container = document.getElementById('appointments-content');
    if (!container) return;
    const appts = this.getFilteredAppointments();
    const statusMap = { 'مؤكد': 'confirmed', 'قيد الانتظار': 'pending', 'ملغي': 'cancelled', 'مكتمل': 'completed' };
    const badgeMap = { 'مؤكد': 'badge-success', 'قيد الانتظار': 'badge-warning', 'ملغي': 'badge-danger', 'مكتمل': 'badge-info' };
    container.innerHTML = `<div class="appointments-list">${appts.map(a => `
      <div class="appointment-card status-${statusMap[a.status] || 'confirmed'}">
        <div class="appt-time-block"><div class="time">${a.time}</div><div class="duration">${a.duration} د</div></div>
        <div class="appt-details"><div class="patient-name">${a.patientName}</div><div class="treatment-type">${a.type}${a.notes ? ' - ' + a.notes : ''}</div></div>
        <div class="appt-doctor">${a.doctor}</div>
        <span class="badge ${badgeMap[a.status]}">${a.status}</span>
        <div class="table-actions">
          <button class="btn-icon" title="تأكيد" onclick="AppointmentsPage.changeStatus(${a.id},'مؤكد')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success-400)" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></button>
          <button class="btn-icon" title="إلغاء" onclick="AppointmentsPage.changeStatus(${a.id},'ملغي')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger-400)" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        </div>
      </div>
    `).join('')}</div>`;
  },

  renderCalendar() {
    const container = document.getElementById('appointments-content');
    if (!container) return;
    const days = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس'];
    const times = ['09:00','10:00','11:00','12:00','13:00','14:00','15:00'];
    let html = `<div class="weekly-calendar"><div class="cal-header-cell" style="background:var(--bg-secondary)"></div>`;
    days.forEach((d, i) => { html += `<div class="cal-header-cell ${i === 0 ? 'today' : ''}"><div class="day-name">${d}</div><div class="day-num">${28 + i}</div></div>`; });
    times.forEach(t => {
      html += `<div class="cal-time-cell">${t}</div>`;
      days.forEach((_, di) => {
        const dateStr = `2026-04-${28 + di}`;
        const appts = MockData.appointments.filter(a => a.date === dateStr && a.time === t);
        const statusMap = { 'مؤكد': 'confirmed', 'قيد الانتظار': 'pending', 'ملغي': 'cancelled' };
        html += `<div class="cal-slot">${appts.map(a => `<div class="cal-event ${statusMap[a.status] || 'confirmed'}"><div class="event-name">${a.patientName}</div><div class="event-type">${a.type}</div></div>`).join('')}</div>`;
      });
    });
    html += '</div>';
    container.innerHTML = html;
  },

  changeStatus(id, newStatus) {
    const appt = MockData.appointments.find(a => a.id === id);
    if (appt) { appt.status = newStatus; this.renderList(); }
  },

  openAddModal() { document.getElementById('appointment-modal')?.classList.add('active'); },
  closeModal() { document.getElementById('appointment-modal')?.classList.remove('active'); },

  saveAppointment() {
    const patientId = parseInt(document.getElementById('a-patient')?.value);
    const patient = MockData.patients.find(p => p.id === patientId);
    if (!patient) return;
    MockData.appointments.unshift({
      id: MockData.appointments.length + 1,
      patientId, patientName: patient.name,
      date: document.getElementById('a-date')?.value || '2026-04-28',
      time: document.getElementById('a-time')?.value || '09:00',
      duration: parseInt(document.getElementById('a-duration')?.value) || 30,
      type: document.getElementById('a-type')?.value || 'فحص دوري',
      doctor: document.getElementById('a-doctor')?.value || MockData.doctors[0],
      status: 'قيد الانتظار',
      notes: document.getElementById('a-notes')?.value || ''
    });
    this.renderList();
    this.closeModal();
  },

  destroy() {}
};
