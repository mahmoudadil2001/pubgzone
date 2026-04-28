const TreatmentsPage = {
  render() {
    return `
      <div class="section-header">
        <h3>خطط العلاج (${MockData.treatments.length})</h3>
        <button class="btn btn-primary" id="add-treatment-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          خطة علاج جديدة
        </button>
      </div>
      <div class="tabs">
        <button class="tab-btn active" onclick="TreatmentsPage.filter('all')">الكل</button>
        <button class="tab-btn" onclick="TreatmentsPage.filter('جاري')">جاري</button>
        <button class="tab-btn" onclick="TreatmentsPage.filter('جديد')">جديد</button>
        <button class="tab-btn" onclick="TreatmentsPage.filter('مكتمل')">مكتمل</button>
      </div>
      <div id="treatments-list"></div>
      <div class="modal-overlay" id="treatment-modal">
        <div class="modal">
          <div class="modal-header"><h2>خطة علاج جديدة</h2><button class="modal-close" id="close-treatment-modal">✕</button></div>
          <div class="modal-body">
            <div class="form-group"><label class="form-label">المريض</label><select class="form-select" id="t-patient">${MockData.patients.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select></div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">نوع العلاج</label><select class="form-select" id="t-type">${MockData.treatmentTypes.map(t => `<option>${t}</option>`).join('')}</select></div>
              <div class="form-group"><label class="form-label">عدد الجلسات</label><input type="number" class="form-input" id="t-sessions" value="1"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">التكلفة (ر.س)</label><input type="number" class="form-input" id="t-cost" placeholder="0"></div>
              <div class="form-group"><label class="form-label">تاريخ البدء</label><input type="date" class="form-input" id="t-start"></div>
            </div>
            <div class="form-group"><label class="form-label">ملاحظات</label><textarea class="form-textarea" id="t-notes" placeholder="تفاصيل إضافية..."></textarea></div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="save-treatment-btn">حفظ الخطة</button>
            <button class="btn btn-secondary" id="cancel-treatment-btn">إلغاء</button>
          </div>
        </div>
      </div>
    `;
  },

  init() {
    this.renderTreatments(MockData.treatments);
    document.getElementById('add-treatment-btn')?.addEventListener('click', () => this.openModal());
    document.getElementById('close-treatment-modal')?.addEventListener('click', () => this.closeModal());
    document.getElementById('cancel-treatment-btn')?.addEventListener('click', () => this.closeModal());
    document.getElementById('save-treatment-btn')?.addEventListener('click', () => this.saveTreatment());
    document.getElementById('treatment-modal')?.addEventListener('click', (e) => { if (e.target.id === 'treatment-modal') this.closeModal(); });
  },

  filter(status) {
    document.querySelectorAll('.tabs .tab-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    const filtered = status === 'all' ? MockData.treatments : MockData.treatments.filter(t => t.status === status);
    this.renderTreatments(filtered);
  },

  renderTreatments(treatments) {
    const container = document.getElementById('treatments-list');
    if (!container) return;
    const statusBadge = { 'جاري': 'badge-info', 'مكتمل': 'badge-success', 'جديد': 'badge-warning' };
    const colors = ['var(--gradient-primary)', 'var(--gradient-accent)', 'var(--gradient-success)', 'var(--gradient-violet)', 'var(--gradient-warning)'];
    container.innerHTML = treatments.map((t, i) => {
      const progress = Math.round(t.completedSessions / t.totalSessions * 100);
      const remaining = t.cost - t.paid;
      return `
        <div class="treatment-card">
          <div class="treatment-card-header">
            <div class="treatment-patient">
              <div class="avatar-sm" style="background:${colors[i % colors.length]}">${t.patientName.charAt(0)}</div>
              <div><h4>${t.patientName}</h4><span>${t.type}</span></div>
            </div>
            <span class="badge ${statusBadge[t.status] || 'badge-info'}">${t.status}</span>
          </div>
          <div class="treatment-progress">
            <div class="progress-header"><span>التقدم</span><strong>${progress}% (${t.completedSessions}/${t.totalSessions} جلسات)</strong></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
          </div>
          <div class="treatment-footer">
            <div class="treatment-meta">
              <div class="meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> التكلفة: <strong>${t.cost.toLocaleString('ar')} ر.س</strong></div>
              <div class="meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> المدفوع: <strong>${t.paid.toLocaleString('ar')} ر.س</strong></div>
              ${remaining > 0 ? `<div class="meta-item" style="color:var(--danger-400)">المتبقي: <strong>${remaining.toLocaleString('ar')} ر.س</strong></div>` : ''}
            </div>
            <div class="table-actions">
              <button class="btn btn-sm btn-secondary">تفاصيل</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  openModal() { document.getElementById('treatment-modal')?.classList.add('active'); },
  closeModal() { document.getElementById('treatment-modal')?.classList.remove('active'); },

  saveTreatment() {
    const patientId = parseInt(document.getElementById('t-patient')?.value);
    const patient = MockData.patients.find(p => p.id === patientId);
    if (!patient) return;
    MockData.treatments.unshift({
      id: MockData.treatments.length + 1, patientId, patientName: patient.name,
      type: document.getElementById('t-type')?.value || 'فحص دوري',
      totalSessions: parseInt(document.getElementById('t-sessions')?.value) || 1,
      completedSessions: 0,
      startDate: document.getElementById('t-start')?.value || new Date().toISOString().split('T')[0],
      nextSession: document.getElementById('t-start')?.value || null,
      cost: parseInt(document.getElementById('t-cost')?.value) || 0, paid: 0, status: 'جديد',
      notes: document.getElementById('t-notes')?.value || ''
    });
    this.renderTreatments(MockData.treatments);
    this.closeModal();
  },

  destroy() {}
};
