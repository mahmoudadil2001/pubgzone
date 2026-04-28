const SettingsPage = {
  render() {
    const c = MockData.clinic;
    return `
      <div class="settings-section">
        <h3>🏥 معلومات العيادة</h3>
        <div class="card">
          <div class="form-row">
            <div class="form-group"><label class="form-label">اسم العيادة</label><input type="text" class="form-input" value="${c.name}"></div>
            <div class="form-group"><label class="form-label">العنوان</label><input type="text" class="form-input" value="${c.address}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">رقم الهاتف</label><input type="text" class="form-input" value="${c.phone}" style="direction:ltr;text-align:right"></div>
            <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input type="email" class="form-input" value="${c.email}" style="direction:ltr;text-align:right"></div>
          </div>
          <button class="btn btn-primary" style="margin-top:8px">حفظ التغييرات</button>
        </div>
      </div>

      <div class="settings-section">
        <h3>🎨 المظهر</h3>
        <div class="settings-grid">
          <div class="setting-item"><div class="setting-info"><h4>الوضع الداكن</h4><p>تفعيل المظهر الداكن</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
          <div class="setting-item"><div class="setting-info"><h4>التنبيهات الصوتية</h4><p>تشغيل صوت عند وصول تنبيه</p></div><div class="toggle" onclick="this.classList.toggle('active')"></div></div>
          <div class="setting-item"><div class="setting-info"><h4>إشعارات المواعيد</h4><p>تذكير قبل الموعد بـ 30 دقيقة</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
          <div class="setting-item"><div class="setting-info"><h4>النسخ الاحتياطي التلقائي</h4><p>نسخ احتياطي يومي</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
        </div>
      </div>

      <div class="settings-section">
        <h3>👥 المستخدمون</h3>
        <div id="users-list"></div>
        <button class="btn btn-secondary" style="margin-top:12px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          إضافة مستخدم
        </button>
      </div>

      <div class="settings-section">
        <h3>ℹ️ عن البرنامج</h3>
        <div class="card">
          <p style="color:var(--text-secondary);margin-bottom:8px"><strong style="color:var(--text-primary)">Dentalic</strong> - نظام إدارة عيادات الأسنان</p>
          <p style="color:var(--text-muted);font-size:0.85rem">الإصدار: 1.0.0</p>
          <p style="color:var(--text-muted);font-size:0.85rem">تطوير: فريق Dentalic</p>
        </div>
      </div>
    `;
  },

  init() {
    this.renderUsers();
  },

  renderUsers() {
    const container = document.getElementById('users-list');
    if (!container) return;
    container.innerHTML = MockData.users.map(u => `
      <div class="user-card">
        <div class="uc-avatar" style="background:${u.color}">${u.name.charAt(0)}</div>
        <div class="uc-info"><h4>${u.name}</h4><p>${u.role}</p></div>
        <span class="badge ${u.status === 'متصل' ? 'badge-success' : 'badge-danger'}">${u.status}</span>
      </div>
    `).join('');
  },

  destroy() {}
};
