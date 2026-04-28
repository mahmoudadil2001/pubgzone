const App = {
  currentPage: 'dashboard',
  pages: {},

  init() {
    this.pages = {
      dashboard: DashboardPage,
      patients: PatientsPage,
      appointments: AppointmentsPage,
      treatments: TreatmentsPage,
      finance: FinancePage,
      reports: ReportsPage,
      settings: SettingsPage
    };

    const pageTitles = {
      dashboard: { title: 'لوحة المعلومات', subtitle: 'نظرة عامة على العيادة' },
      patients: { title: 'إدارة المرضى', subtitle: 'عرض وإدارة بيانات المرضى' },
      appointments: { title: 'إدارة المواعيد', subtitle: 'جدولة ومتابعة المواعيد' },
      treatments: { title: 'خطط العلاج', subtitle: 'متابعة العلاجات والجلسات' },
      finance: { title: 'النظام المالي', subtitle: 'الفواتير والمدفوعات' },
      reports: { title: 'التقارير', subtitle: 'إحصائيات وتحليلات' },
      settings: { title: 'الإعدادات', subtitle: 'إعدادات النظام والعيادة' }
    };
    this.pageTitles = pageTitles;

    // Setup nav clicks
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
      item.addEventListener('click', () => {
        this.navigateTo(item.dataset.page);
      });
    });

    // Load default page
    this.navigateTo('dashboard');
  },

  navigateTo(pageName) {
    if (!this.pages[pageName]) return;

    // Destroy current page
    if (this.pages[this.currentPage]?.destroy) {
      this.pages[this.currentPage].destroy();
    }

    this.currentPage = pageName;

    // Update sidebar active
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === pageName);
    });

    // Update top bar
    const titles = this.pageTitles[pageName];
    if (titles) {
      const titleEl = document.querySelector('.page-title');
      const subtitleEl = document.querySelector('.page-subtitle');
      if (titleEl) titleEl.textContent = titles.title;
      if (subtitleEl) subtitleEl.textContent = titles.subtitle;
    }

    // Render page
    const contentArea = document.getElementById('content-area');
    if (contentArea) {
      contentArea.innerHTML = `<div class="page active">${this.pages[pageName].render()}</div>`;
      // Init page after render
      if (this.pages[pageName].init) {
        this.pages[pageName].init();
      }
    }
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
