/* eslint-disable */
const MockData = {
  clinic: {
    name: 'عيادة دنتاليك',
    subtitle: 'مركز متخصص في طب وتجميل الأسنان',
    address: 'شارع الملك فهد، حي العليا، الرياض',
    phone: '011-234-5678',
    email: 'info@dentalic.sa'
  },
  currentUser: {
    name: 'د. سارة المالكي',
    role: 'طبيب أسنان',
    avatar: 'س'
  },
  stats: {
    totalPatients: 1247,
    newPatientsThisMonth: 38,
    todayAppointments: 8,
    completedToday: 5,
    monthlyRevenue: 87500,
    lastMonthRevenue: 79200,
    activeTreatments: 43,
    pendingPayments: 15800
  },
  patients: [
    { id: 1, name: 'أحمد محمد العتيبي', age: 35, gender: 'ذكر', phone: '0551234567', bloodType: 'A+', registeredDate: '2025-01-15', lastVisit: '2026-04-20', conditions: ['سكري نوع 2'], allergies: ['بنسلين'], status: 'نشط', totalVisits: 12, balance: 0 },
    { id: 2, name: 'فاطمة علي الزهراني', age: 28, gender: 'أنثى', phone: '0559876543', bloodType: 'O+', registeredDate: '2025-03-22', lastVisit: '2026-04-25', conditions: [], allergies: [], status: 'نشط', totalVisits: 5, balance: 1500 },
    { id: 3, name: 'خالد عبدالله الدوسري', age: 42, gender: 'ذكر', phone: '0541112233', bloodType: 'B+', registeredDate: '2024-11-08', lastVisit: '2026-04-18', conditions: ['ضغط دم مرتفع'], allergies: ['أسبرين'], status: 'نشط', totalVisits: 8, balance: 3200 },
    { id: 4, name: 'نورة سعد القحطاني', age: 31, gender: 'أنثى', phone: '0567778899', bloodType: 'AB+', registeredDate: '2025-06-10', lastVisit: '2026-04-22', conditions: [], allergies: ['لاتكس'], status: 'نشط', totalVisits: 3, balance: 0 },
    { id: 5, name: 'عبدالرحمن يوسف الشهري', age: 55, gender: 'ذكر', phone: '0533344556', bloodType: 'O-', registeredDate: '2024-08-20', lastVisit: '2026-03-30', conditions: ['سكري', 'قلب'], allergies: [], status: 'نشط', totalVisits: 20, balance: 0 },
    { id: 6, name: 'منال حسن الغامدي', age: 24, gender: 'أنثى', phone: '0522233445', bloodType: 'A-', registeredDate: '2026-01-05', lastVisit: '2026-04-26', conditions: [], allergies: [], status: 'نشط', totalVisits: 2, balance: 800 },
    { id: 7, name: 'محمد فهد المطيري', age: 39, gender: 'ذكر', phone: '0511122334', bloodType: 'B-', registeredDate: '2025-09-14', lastVisit: '2026-04-10', conditions: ['حساسية موسمية'], allergies: ['بنسلين', 'سلفا'], status: 'غير نشط', totalVisits: 6, balance: 2100 },
    { id: 8, name: 'ريم عادل السبيعي', age: 33, gender: 'أنثى', phone: '0544455667', bloodType: 'O+', registeredDate: '2025-04-18', lastVisit: '2026-04-27', conditions: [], allergies: [], status: 'نشط', totalVisits: 9, balance: 0 }
  ],
  appointments: [
    { id: 1, patientId: 1, patientName: 'أحمد محمد العتيبي', date: '2026-04-28', time: '09:00', duration: 30, type: 'فحص دوري', doctor: 'د. سارة المالكي', status: 'مؤكد', notes: 'متابعة حشوة سابقة' },
    { id: 2, patientId: 2, patientName: 'فاطمة علي الزهراني', date: '2026-04-28', time: '09:30', duration: 60, type: 'تنظيف أسنان', doctor: 'د. سارة المالكي', status: 'مؤكد', notes: '' },
    { id: 3, patientId: 4, patientName: 'نورة سعد القحطاني', date: '2026-04-28', time: '10:30', duration: 45, type: 'حشوة تجميلية', doctor: 'د. عمر الحربي', status: 'قيد الانتظار', notes: 'سن أمامي علوي' },
    { id: 4, patientId: 6, patientName: 'منال حسن الغامدي', date: '2026-04-28', time: '11:30', duration: 30, type: 'فحص دوري', doctor: 'د. سارة المالكي', status: 'مؤكد', notes: '' },
    { id: 5, patientId: 3, patientName: 'خالد عبدالله الدوسري', date: '2026-04-28', time: '13:00', duration: 90, type: 'علاج عصب', doctor: 'د. عمر الحربي', status: 'مؤكد', notes: 'جلسة ثانية' },
    { id: 6, patientId: 8, patientName: 'ريم عادل السبيعي', date: '2026-04-28', time: '14:00', duration: 45, type: 'تبييض أسنان', doctor: 'د. سارة المالكي', status: 'قيد الانتظار', notes: '' },
    { id: 7, patientId: 5, patientName: 'عبدالرحمن يوسف الشهري', date: '2026-04-28', time: '15:00', duration: 60, type: 'زراعة سن', doctor: 'د. عمر الحربي', status: 'مؤكد', notes: 'متابعة الزراعة' },
    { id: 8, patientId: 7, patientName: 'محمد فهد المطيري', date: '2026-04-29', time: '09:00', duration: 30, type: 'فحص دوري', doctor: 'د. سارة المالكي', status: 'قيد الانتظار', notes: '' },
    { id: 9, patientId: 1, patientName: 'أحمد محمد العتيبي', date: '2026-04-29', time: '10:00', duration: 45, type: 'حشوة عادية', doctor: 'د. عمر الحربي', status: 'مؤكد', notes: '' },
    { id: 10, patientId: 2, patientName: 'فاطمة علي الزهراني', date: '2026-04-30', time: '11:00', duration: 60, type: 'تقويم أسنان', doctor: 'د. سارة المالكي', status: 'ملغي', notes: 'طلب المريض إلغاء' }
  ],
  treatments: [
    { id: 1, patientId: 5, patientName: 'عبدالرحمن يوسف الشهري', type: 'زراعة سن', totalSessions: 6, completedSessions: 4, startDate: '2025-12-01', nextSession: '2026-05-05', cost: 15000, paid: 12000, status: 'جاري', notes: 'زراعة ضرس سفلي' },
    { id: 2, patientId: 2, patientName: 'فاطمة علي الزهراني', type: 'تقويم أسنان', totalSessions: 24, completedSessions: 8, startDate: '2025-09-15', nextSession: '2026-05-01', cost: 12000, paid: 6000, status: 'جاري', notes: 'تقويم شفاف' },
    { id: 3, patientId: 3, patientName: 'خالد عبدالله الدوسري', type: 'علاج عصب', totalSessions: 3, completedSessions: 2, startDate: '2026-04-01', nextSession: '2026-04-28', cost: 3000, paid: 2000, status: 'جاري', notes: 'ضرس علوي يمين' },
    { id: 4, patientId: 8, patientName: 'ريم عادل السبيعي', type: 'تبييض أسنان', totalSessions: 2, completedSessions: 2, startDate: '2026-03-15', nextSession: null, cost: 2500, paid: 2500, status: 'مكتمل', notes: '' },
    { id: 5, patientId: 6, patientName: 'منال حسن الغامدي', type: 'حشوة تجميلية', totalSessions: 1, completedSessions: 0, startDate: '2026-04-28', nextSession: '2026-04-28', cost: 800, paid: 0, status: 'جديد', notes: 'سن أمامي' }
  ],
  invoices: [
    { id: 'INV-001', patientName: 'أحمد محمد العتيبي', date: '2026-04-20', amount: 500, paid: 500, status: 'مدفوع', type: 'فحص دوري', method: 'نقدي' },
    { id: 'INV-002', patientName: 'فاطمة علي الزهراني', date: '2026-04-22', amount: 3000, paid: 1500, status: 'جزئي', type: 'تقويم أسنان', method: 'تحويل بنكي' },
    { id: 'INV-003', patientName: 'خالد عبدالله الدوسري', date: '2026-04-18', amount: 1500, paid: 1500, status: 'مدفوع', type: 'علاج عصب', method: 'بطاقة' },
    { id: 'INV-004', patientName: 'نورة سعد القحطاني', date: '2026-04-22', amount: 800, paid: 800, status: 'مدفوع', type: 'حشوة تجميلية', method: 'نقدي' },
    { id: 'INV-005', patientName: 'عبدالرحمن يوسف الشهري', date: '2026-04-25', amount: 5000, paid: 3000, status: 'جزئي', type: 'زراعة سن', method: 'تحويل بنكي' },
    { id: 'INV-006', patientName: 'منال حسن الغامدي', date: '2026-04-26', amount: 300, paid: 0, status: 'غير مدفوع', type: 'فحص دوري', method: '-' },
    { id: 'INV-007', patientName: 'ريم عادل السبيعي', date: '2026-04-27', amount: 2500, paid: 2500, status: 'مدفوع', type: 'تبييض أسنان', method: 'بطاقة' },
    { id: 'INV-008', patientName: 'محمد فهد المطيري', date: '2026-04-10', amount: 1200, paid: 0, status: 'غير مدفوع', type: 'حشوة عادية', method: '-' }
  ],
  treatmentTypes: ['فحص دوري', 'تنظيف أسنان', 'حشوة عادية', 'حشوة تجميلية', 'علاج عصب', 'خلع سن', 'زراعة سن', 'تقويم أسنان', 'تبييض أسنان', 'تركيب طقم', 'علاج لثة'],
  doctors: ['د. سارة المالكي', 'د. عمر الحربي', 'د. ليلى الأحمد'],
  monthlyRevenue: [
    { month: 'يناير', amount: 65000 },
    { month: 'فبراير', amount: 72000 },
    { month: 'مارس', amount: 58000 },
    { month: 'أبريل', amount: 87500 },
    { month: 'مايو', amount: 0 },
    { month: 'يونيو', amount: 0 }
  ],
  treatmentStats: [
    { name: 'فحص دوري', count: 145, color: '#3b82f6' },
    { name: 'تنظيف أسنان', count: 98, color: '#06b6d4' },
    { name: 'حشوات', count: 87, color: '#10b981' },
    { name: 'علاج عصب', count: 45, color: '#f59e0b' },
    { name: 'تقويم', count: 32, color: '#8b5cf6' },
    { name: 'زراعة', count: 18, color: '#f43f5e' }
  ],
  users: [
    { id: 1, name: 'د. سارة المالكي', role: 'طبيب أسنان', status: 'متصل', color: '#3b82f6' },
    { id: 2, name: 'د. عمر الحربي', role: 'طبيب أسنان', status: 'متصل', color: '#10b981' },
    { id: 3, name: 'د. ليلى الأحمد', role: 'أخصائية تقويم', status: 'غير متصل', color: '#8b5cf6' },
    { id: 4, name: 'سلمان العنزي', role: 'موظف استقبال', status: 'متصل', color: '#f59e0b' }
  ]
};
