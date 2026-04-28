const PatientsPage = {
  render() {
    return `
      <div class="section-header">
        <h3>قائمة المرضى (${MockData.patients.length})</h3>
        <button class="btn btn-primary" id="add-patient-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          إضافة مريض
        </button>
      </div>
      <div class="filter-bar">
        <input type="text" class="search-input" id="patient-search" placeholder="🔍 بحث بالاسم أو رقم الهاتف...">
        <select class="filter-select" id="patient-status-filter">
          <option value="">كل الحالات</option>
          <option value="نشط">نشط</option>
          <option value="غير نشط">غير نشط</option>
        </select>
        <select class="filter-select" id="patient-gender-filter">
          <option value="">كل الجنس</option>
          <option value="ذكر">ذكر</option>
          <option value="أنثى">أنثى</option>
        </select>
      </div>
      <div class="card">
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead><tr>
              <th>#</th><th>الاسم</th><th>العمر</th><th>الجنس</th><th>الهاتف</th><th>آخر زيارة</th><th>الحالة</th><th>الرصيد</th><th>إجراءات</th>
            </tr></thead>
            <tbody id="patients-table-body"></tbody>
          </table>
        </div>
      </div>
      <div class="modal-overlay" id="patient-modal">
        <div class="modal">
          <div class="modal-header"><h2 id="patient-modal-title">إضافة مريض جديد</h2><button class="modal-close" id="close-patient-modal">✕</button></div>
          <div class="modal-body">
            <div class="form-row">
              <div class="form-group"><label class="form-label">الاسم الكامل</label><input type="text" class="form-input" id="p-name" placeholder="أدخل اسم المريض"></div>
              <div class="form-group"><label class="form-label">رقم الهاتف</label><input type="text" class="form-input" id="p-phone" placeholder="05XXXXXXXX"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">العمر</label><input type="number" class="form-input" id="p-age" placeholder="العمر"></div>
              <div class="form-group"><label class="form-label">الجنس</label><select class="form-select" id="p-gender"><option value="ذكر">ذكر</option><option value="أنثى">أنثى</option></select></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">فصيلة الدم</label><select class="form-select" id="p-blood"><option value="">اختر</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>O+</option><option>O-</option><option>AB+</option><option>AB-</option></select></div>
              <div class="form-group"><label class="form-label">الحالة</label><select class="form-select" id="p-status"><option value="نشط">نشط</option><option value="غير نشط">غير نشط</option></select></div>
            </div>
            <div class="form-group"><label class="form-label">الأمراض المزمنة</label><input type="text" class="form-input" id="p-conditions" placeholder="مثال: سكري، ضغط (افصل بفاصلة)"></div>
            <div class="form-group"><label class="form-label">الحساسية</label><input type="text" class="form-input" id="p-allergies" placeholder="مثال: بنسلين (افصل بفاصلة)"></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="save-patient-btn">حفظ المريض</button>
            <button class="btn btn-secondary" id="cancel-patient-btn">إلغاء</button>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    this.renderTable(MockData.patients);
    document.getElementById('add-patient-btn')?.addEventListener('click', () => this.openAddModal());
    document.getElementById('close-patient-modal')?.addEventListener('click', () => this.closeModal());
    document.getElementById('cancel-patient-btn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('save-patient-btn')?.addEventListener('click', () => this.savePatient());
    document.getElementById('patient-search')?.addEventListener('input', () => this.filterPatients());
    document.getElementById('patient-status-filter')?.addEventListener('change', () => this.filterPatients());
    document.getElementById('patient-gender-filter')?.addEventListener('change', () => this.filterPatients());
    document.getElementById('patient-modal')?.addEventListener('click', (e) => { if (e.target.id === 'patient-modal') this.closeModal(); });
  },

  renderTable(patients) {
    const tbody = document.getElementById('patients-table-body');
    if (!tbody) return;
    tbody.innerHTML = patients.map((p, i) => {
      const statusBadge = p.status === 'نشط' ? 'badge-success' : 'badge-danger';
      const balanceColor = p.balance > 0 ? 'var(--danger-400)' : 'var(--success-400)';
      return `<tr>
        <td>${i + 1}</td>
        <td><strong style="color:var(--text-primary)">${p.name}</strong></td>
        <td>${p.age}</td>
        <td>${p.gender}</td>
        <td style="direction:ltr;text-align:right">${p.phone}</td>
        <td>${p.lastVisit}</td>
        <td><span class="badge ${statusBadge}">${p.status}</span></td>
        <td style="color:${balanceColor};font-weight:600">${p.balance > 0 ? p.balance.toLocaleString('ar') + ' ر.س' : 'لا يوجد'}</td>
        <td><div class="table-actions">
          <button class="btn-icon" title="عرض" onclick="PatientsPage.viewPatient(${p.id})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
          <button class="btn-icon" title="حذف" onclick="PatientsPage.deletePatient(${p.id})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger-400)" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
        </div></td>
      </tr>`;
    }).join('');
  },

  filterPatients() {
    const search = (document.getElementById('patient-search')?.value || '').toLowerCase();
    const status = document.getElementById('patient-status-filter')?.value || '';
    const gender = document.getElementById('patient-gender-filter')?.value || '';
    let filtered = MockData.patients.filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search) || p.phone.includes(search);
      const matchStatus = !status || p.status === status;
      const matchGender = !gender || p.gender === gender;
      return matchSearch && matchStatus && matchGender;
    });
    this.renderTable(filtered);
  },

  openAddModal() {
    document.getElementById('patient-modal-title').textContent = 'إضافة مريض جديد';
    document.getElementById('patient-modal')?.classList.add('active');
  },

  closeModal() {
    document.getElementById('patient-modal')?.classList.remove('active');
    ['p-name','p-phone','p-age','p-conditions','p-allergies'].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = '';
    });
  },

  savePatient() {
    const name = document.getElementById('p-name')?.value;
    if (!name) { alert('الرجاء إدخال اسم المريض'); return; }
    const newPatient = {
      id: MockData.patients.length + 1,
      name: name,
      age: parseInt(document.getElementById('p-age')?.value) || 0,
      gender: document.getElementById('p-gender')?.value || 'ذكر',
      phone: document.getElementById('p-phone')?.value || '',
      bloodType: document.getElementById('p-blood')?.value || '',
      registeredDate: new Date().toISOString().split('T')[0],
      lastVisit: '-',
      conditions: (document.getElementById('p-conditions')?.value || '').split('،').map(s => s.trim()).filter(Boolean),
      allergies: (document.getElementById('p-allergies')?.value || '').split('،').map(s => s.trim()).filter(Boolean),
      status: document.getElementById('p-status')?.value || 'نشط',
      totalVisits: 0,
      balance: 0
    };
    MockData.patients.unshift(newPatient);
    this.renderTable(MockData.patients);
    this.closeModal();
  },

  viewPatient(id) {
    const p = MockData.patients.find(x => x.id === id);
    if (!p) return;
    alert(`معلومات المريض:\nالاسم: ${p.name}\nالعمر: ${p.age}\nالهاتف: ${p.phone}\nفصيلة الدم: ${p.bloodType}\nالأمراض: ${p.conditions.join('، ') || 'لا يوجد'}\nالحساسية: ${p.allergies.join('، ') || 'لا يوجد'}\nعدد الزيارات: ${p.totalVisits}\nالرصيد: ${p.balance} ر.س`);
  },

  deletePatient(id) {
    if (!confirm('هل تريد حذف هذا المريض؟')) return;
    MockData.patients = MockData.patients.filter(p => p.id !== id);
    this.renderTable(MockData.patients);
  },

  destroy() {}
};
