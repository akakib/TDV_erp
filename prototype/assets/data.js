/* Demo data for the TDV ERP clickable prototype. All names and figures are sample values. */
window.SEED = {
  users: {
    admin: { id: 'U-001', name: 'Afzalur Rahman', initials: 'AR', title: 'Management, Bangladesh Coordination Office', role: 'admin', email: 'admin@tdv.top5way.com', office: 'Bangladesh Coordination Office' },
    moderator: { id: 'U-014', name: 'Rafiqul Islam', initials: 'RI', title: 'Program Coordinator, Cox\'s Bazar', role: 'moderator', email: 'coordinator@tdv.top5way.com', office: 'Cox\'s Bazar Field Office' },
    finance: { id: 'U-002', name: 'Farhana Yasmin', initials: 'FY', title: 'Finance Manager, Bangladesh Coordination Office', role: 'finance', email: 'finance@tdv.top5way.com', office: 'Bangladesh Coordination Office, Dhaka' }
  },

  programs: [
    { id: 'PRG-01', dept: 'WFD', name: 'Ramadan & Qurban', lead: 'Shahadat Hossain', projects: 3, budget: 36700000, spent: 31930000 },
    { id: 'PRG-02', dept: 'CND', name: 'Construction & Water Wells', lead: 'Engr. Tariqul Alam', projects: 2, budget: 18600000, spent: 9100000 },
    { id: 'PRG-03', dept: 'EDU', name: 'Education & Scholarship', lead: 'Nusrat Jahan', projects: 2, budget: 12400000, spent: 7650000 },
    { id: 'PRG-04', dept: 'WFD', name: 'Emergency & Welfare', lead: 'Shahadat Hossain', projects: 6, budget: 25980000, spent: 11750000 },
    { id: 'PRG-05', dept: 'RAD', name: 'Religious Affairs', lead: 'Mawlana Abdul Karim', projects: 8, budget: 27160000, spent: 15040000 },
    { id: 'PRG-06', dept: 'SCD', name: 'Multipurpose Center & Skills', lead: 'Rokeya Begum', projects: 3, budget: 8750000, spent: 4550000 }
  ],

  projects: [
    { id: 'PRJ-2026-053', name: 'Winter Support for Host Community Elders', program: 'PRG-04', camps: ['Palong Khali', 'Whykong', 'Jaliapalong'], budget: 3258500, spent: 0, status: 'Pending approval', progress: 0, start: '2026-11-20', end: '2026-12-14', manager: 'Shahadat Hossain', beneficiaries: 0, target: 2000, risk: 'Low',
      ppf: { region: 'Cox\'s Bazar', type: 'Emergency / Relief',
      need: 'Night temperature in Ukhiya and Teknaf drops to 9°C in January. Elderly people and widows in host communities next to the camps have no warm bedding.',
      pressing: 'Blankets and warm clothes for people over 60, widows and people with disabilities.', aid: '2,000 double blankets and 2,000 shawls, one each per household, distributed with Union Parishad lists.', improve: 'Fewer cold-related illnesses among the elderly during the coldest 8 weeks.',
      cats: ['Local Community', 'Disabled'], bens: [{ t: 'Elders', pct: 60, q: 1200 }, { t: 'Widows', pct: 25, q: 500 }, { t: 'Disabled', pct: 15, q: 300 }], families: 2000, male: 900, female: 1100, children: 0,
      locations: [{ v: 'Palong Khali, Ukhiya', gps: '21.2105, 92.1450', date: '2026-12-10', n: 800 }, { v: 'Whykong, Teknaf', gps: '21.0601, 92.1680', date: '2026-12-12', n: 700 }, { v: 'Jaliapalong, Ukhiya', gps: '21.2950, 92.0610', date: '2026-12-14', n: 500 }],
      plan: [{ s: 'Beneficiary selection with the Union Parishad', from: '2026-11-20', to: '2026-11-30', e: 'Lists signed by the UP chairman' }, { s: 'Procurement (3 quotations)', from: '2026-11-25', to: '2026-12-05', e: '' }, { s: 'Distribution in 3 unions', from: '2026-12-10', to: '2026-12-14', e: 'Token system, fingerprint on list' }, { s: 'Feedback report and PCR', from: '2026-12-15', to: '2026-12-28', e: '' }],
      currency: 'USD', rate: 122.5,
      budget: [{ i: 'Blanket (double)', c: 'Direct', u: 9.5, q: 2000 }, { i: 'Shawl', c: 'Direct', u: 3.2, q: 2000 }, { i: 'Truck rent (3 unions)', c: 'Logistic', u: 120, q: 6 }, { i: 'Volunteers and printing', c: 'Admin', u: 480, q: 1 }],
      docs: { quotes: true, photos: true, design: false, boq: false, reg: false, accounts: false, trustees: false, bank: false },
      prepared: { n: 'Shahadat Hossain', p: 'Welfare Coordinator', d: '2026-11-02' } },
      history: [['2026-11-02', 'Project created', 'Shahadat Hossain'], ['2026-11-03', 'Submitted for approval', 'Shahadat Hossain']] },
    { id: 'PRJ-2026-054', name: 'Scholarship for CBIU / IIUC Students', program: 'PRG-03', camps: ['CBIU, Cox\'s Bazar', 'IIUC, Chattogram'], budget: 2660700, spent: 0, status: 'Deferred', progress: 0, start: '2027-01-01', end: '2027-12-31', manager: 'Nusrat Jahan', beneficiaries: 0, target: 40, risk: 'Low',
      ppf: { region: 'Cox\'s Bazar', type: 'University Scholarship',
      need: 'Students from poor families in Ukhiya drop out of university because of fees.', pressing: 'Semester fees and books.', aid: 'Monthly scholarship for 40 students for 12 months.', improve: 'Students finish their degree.',
      cats: ['Students'], bens: [{ t: 'Students', pct: 100, q: 40 }], families: 40, male: 22, female: 18, children: 0,
      locations: [{ v: 'CBIU, Cox\'s Bazar', gps: '21.4272, 92.0058', date: '2027-01-15', n: 25 }, { v: 'IIUC, Chattogram', gps: '22.4950, 91.7190', date: '2027-01-15', n: 15 }],
      plan: [{ s: 'Interview and selection', from: '2026-12-01', to: '2026-12-20', e: '' }, { s: 'Monthly payment', from: '2027-01-15', to: '2027-12-15', e: '' }],
      currency: 'USD', rate: 122.5,
      budget: [{ i: 'Scholarship (40 x 12 months)', c: 'Direct', u: 45, q: 480 }, { i: 'Bank charges', c: 'Admin', u: 120, q: 1 }],
      docs: { quotes: false, photos: false, design: false, boq: false, reg: true, accounts: true, trustees: false, bank: true },
      prepared: { n: 'Nusrat Jahan', p: 'Education Coordinator', d: '2026-10-10' } },
      history: [['2026-10-10', 'Project created', 'Nusrat Jahan'], ['2026-10-12', 'Submitted for approval', 'Nusrat Jahan'], ['2026-10-14', 'Approved by Program Coordinator', 'Rafiqul Islam'], ['2026-10-16', 'Deferred by Management: defer to the 2027 budget cycle', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-014', type: 'Ramadan Project', name: 'Ramadan Food Basket Distribution', program: 'PRG-01', camps: ['Camp 4', 'Camp 8E', 'Camp 13'], budget: 18500000, spent: 15900000, status: 'Ongoing', progress: 82, start: '2026-02-15', end: '2026-12-31', manager: 'Rafiqul Islam', beneficiaries: 12400, target: 15000, risk: 'Low' },
    { id: 'PRJ-2026-021', type: 'Water Well Project', name: 'Tube-well & Latrine Rehabilitation', program: 'PRG-02', camps: ['Camp 15', 'Camp 26'], budget: 11200000, spent: 5200000, status: 'Ongoing', progress: 46, start: '2026-04-01', end: '2027-03-31', manager: 'Kamal Hossain', beneficiaries: 6800, target: 9000, risk: 'Medium' },
    { id: 'PRJ-2026-027', type: 'Qurban Project', name: 'Application for Qurbani Meat Distribution Program in Camp 19', program: 'PRG-01', camps: ['Camp 19'], budget: 14000000, spent: 11900000, status: 'Completed', progress: 100, start: '2026-05-20', end: '2026-07-15', manager: 'Rafiqul Islam', beneficiaries: 21000, target: 20000, risk: 'Low' },
    { id: 'PRJ-2026-033', type: 'Education Project', name: 'Learning Centre Support', program: 'PRG-03', camps: ['Camp 8E'], budget: 7400000, spent: 4900000, status: 'Ongoing', progress: 64, start: '2026-01-10', end: '2026-12-20', manager: 'Nusrat Jahan', beneficiaries: 1850, target: 2000, risk: 'Low' },
    { id: 'PRJ-2026-038', type: 'Emergency / Relief', name: 'Winter Blanket & Kit Distribution', program: 'PRG-04', camps: ['Camp 13', 'Camp 26'], budget: 9800000, spent: 8900000, status: 'Ongoing', progress: 71, start: '2026-10-01', end: '2027-01-31', manager: 'Emre Kaya', beneficiaries: 5300, target: 8000, risk: 'High' },
    { id: 'PRJ-2026-041', type: 'Education Project', name: 'Child-Friendly Space Expansion', program: 'PRG-03', camps: ['Camp 1W'], budget: 5000000, spent: 0, status: 'Pending approval', progress: 0, start: '2026-12-01', end: '2027-11-30', manager: 'Nusrat Jahan', beneficiaries: 0, target: 1200, risk: 'Low',
      history: [['2026-11-01', 'Project created', 'Nusrat Jahan'], ['2026-11-02', 'Submitted for approval', 'Nusrat Jahan'], ['2026-11-03', 'Approved by Program Coordinator', 'Rafiqul Islam']] },
    { id: 'PRJ-2026-044', type: 'Health Project', name: 'Nutrition Screening for Under-5', program: 'PRG-04', camps: ['Camp 4', 'Camp 15'], budget: 10000000, spent: 0, status: 'Draft', progress: 0, start: '2027-01-01', end: '2027-12-31', manager: 'Rafiqul Islam', beneficiaries: 0, target: 4500, risk: 'Medium',
      history: [['2026-10-20', 'Project created', 'Rafiqul Islam'], ['2026-10-21', 'Submitted for approval', 'Rafiqul Islam'], ['2026-10-23', 'Approved by Program Coordinator', 'Rafiqul Islam'], ['2026-10-27', 'APR-1170 returned by Management: budget lines need more detail', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-045', type: 'Education Project', name: 'Mobile Library Van for the Camps', program: 'PRG-03', camps: ['Camp 1W', 'Camp 8E', 'Camp 13'], budget: 3850000, spent: 0, status: 'Rejected', progress: 0, start: '2027-02-01', end: '2027-11-30', manager: 'Nusrat Jahan', beneficiaries: 0, target: 3000, risk: 'Low',
      history: [['2026-09-15', 'Project created', 'Nusrat Jahan'], ['2026-09-16', 'Submitted for approval', 'Nusrat Jahan'], ['2026-09-18', 'Approved by Program Coordinator', 'Rafiqul Islam'], ['2026-09-24', 'APR-1152 rejected by Management: the learning centres already have libraries', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-019', type: 'Water Well Project', name: 'Water Network Extension', program: 'PRG-02', camps: ['Camp 13'], budget: 7400000, spent: 3900000, status: 'On hold', progress: 38, start: '2026-03-01', end: '2026-12-31', manager: 'Kamal Hossain', beneficiaries: 2100, target: 6000, risk: 'High' },
    { id: 'PRJ-2026-047', name: 'Mosque & Madrasah Repair (Camp 15, Teknaf)', program: 'PRG-05', camps: ['Camp 15', 'Teknaf'], budget: 6198500, spent: 2100000, status: 'Ongoing', progress: 35, start: '2026-09-01', end: '2027-02-28', manager: 'Mawlana Abdul Karim', beneficiaries: 3400, target: 9000, risk: 'Medium',
      ppf: { region: 'Cox\'s Bazar', type: 'Mosque Project',
      need: 'Eight mosques and two madrasahs were damaged by landslides and the October storm.', pressing: 'Roof and wall repair before the monsoon.', aid: 'Repair of 10 buildings with CI sheet, cement and rod.', improve: 'Safe prayer and learning space for around 9,000 people.',
      cats: ['Refugees', 'Local Community', 'Students'], bens: [{ t: 'Students', pct: 20, q: 1800 }, { t: 'Imams', pct: 1, q: 10 }, { t: 'Others', pct: 79, q: 7190 }], families: 1900, male: 4300, female: 3100, children: 1600,
      locations: [{ v: 'Camp 15 (blocks C, D, F)', gps: '21.1690, 92.1530', date: '2026-09-15', n: 5200 }, { v: 'Teknaf Sadar', gps: '20.8640, 92.2980', date: '2026-10-20', n: 3800 }],
      plan: [{ s: 'Camp permission (task)', from: '2026-08-01', to: '2026-08-31', e: 'TDF-RAD-20241124-001' }, { s: 'Repair works', from: '2026-09-01', to: '2027-02-15', e: '' }],
      currency: 'USD', rate: 122.5,
      budget: [{ i: 'Building materials', c: 'Direct', u: 38000, q: 1 }, { i: 'Labour', c: 'Direct', u: 9500, q: 1 }, { i: 'Transport', c: 'Logistic', u: 2100, q: 1 }, { i: 'Supervision', c: 'Admin', u: 1000, q: 1 }],
      docs: { quotes: true, photos: true, design: true, boq: true, reg: false, accounts: false, trustees: false, bank: false },
      prepared: { n: 'Mawlana Abdul Karim', p: 'Religious Affairs Coordinator', d: '2026-07-20' } },
      hq: { status: 'Approved', date: '2026-08-20', ref: 'TDV-HQ-2026-3318' },
      history: [['2026-07-20', 'Project created', 'Mawlana Abdul Karim'], ['2026-07-22', 'Submitted for approval', 'Mawlana Abdul Karim'], ['2026-07-23', 'Approved by Program Coordinator', 'Rafiqul Islam'], ['2026-07-25', 'Approved by Management', 'Afzalur Rahman'], ['2026-07-25', 'Sent to HQ (TDF-RAD-20260725-001)', 'Afzalur Rahman'], ['2026-08-20', 'HQ approved (TDV-HQ-2026-3318). Project is Ongoing', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-052', type: 'Religious Affairs', name: 'Imam & Muezzin Honorarium 2026', program: 'PRG-05', camps: ['All camps'], budget: 2880000, spent: 2200000, status: 'Ongoing', progress: 83, start: '2026-01-01', end: '2026-12-31', manager: 'Mawlana Abdul Karim', beneficiaries: 12, target: 12, risk: 'Low' },
    { id: 'PRJ-2026-049', type: 'Soap Workshop', name: 'Soap Training Center', program: 'PRG-06', camps: ['Ukhiya'], budget: 3600000, spent: 1450000, status: 'Ongoing', progress: 40, start: '2026-07-01', end: '2027-06-30', manager: 'Rokeya Begum', beneficiaries: 64, target: 120, risk: 'Low' },
    // Real projects from the client's 2026 reference list (name, department, reference number and status kept)
    { id: 'PRJ-2026-101', type: 'Orphan Project', name: 'Annual Stationery Support Program for Orphans 2026', program: 'PRG-05', camps: ['All camps'], budget: 1850000, spent: 1812000, status: 'Completed', progress: 100, start: '2026-01-19', end: '2026-03-15', manager: 'Mawlana Abdul Karim', beneficiaries: 1200, target: 1200, risk: 'Low',
      history: [['2026-01-19', 'Project created', 'Mawlana Abdul Karim'], ['2026-01-19', 'Submitted for approval (TDF-RAD-20260119-040)', 'Mawlana Abdul Karim'], ['2026-01-19', 'Approved by Management', 'Afzalur Rahman'], ['2026-03-15', 'Project implemented', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-102', type: 'Religious Affairs', name: 'Project Proposal for Eid Dress Distribution', program: 'PRG-05', camps: ['Camp 4', 'Camp 15', 'Camp 17'], budget: 2400000, spent: 2365000, status: 'Completed', progress: 100, start: '2026-01-22', end: '2026-03-25', manager: 'Mawlana Abdul Karim', beneficiaries: 2000, target: 2000, risk: 'Low',
      history: [['2026-01-22', 'Project created', 'Mawlana Abdul Karim'], ['2026-01-22', 'Submitted for approval (TDF-RAD-20260122-041)', 'Mawlana Abdul Karim'], ['2026-01-22', 'Approved by Management', 'Afzalur Rahman'], ['2026-03-25', 'Project implemented', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-103', type: 'Ramadan Project', name: 'Ramadan Cultural and Counseling Program for FDMN 2026', program: 'PRG-05', camps: ['Camp 5', 'Camp 17'], budget: 950000, spent: 921000, status: 'Completed', progress: 100, start: '2026-01-28', end: '2026-03-20', manager: 'Mawlana Abdul Karim', beneficiaries: 3500, target: 3000, risk: 'Low',
      history: [['2026-01-28', 'Project created', 'Mawlana Abdul Karim'], ['2026-01-28', 'Submitted for approval (TDF-RAD-20260128-042)', 'Mawlana Abdul Karim'], ['2026-01-28', 'Approved by Management', 'Afzalur Rahman'], ['2026-03-20', 'Project implemented', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-104', type: 'Soap Workshop', name: 'Liquid Soap Packages Distribution', program: 'PRG-04', camps: ['Camp 13', 'Camp 15', 'Camp 16'], budget: 1200000, spent: 640000, status: 'Ongoing', progress: 55, start: '2026-02-02', end: '2026-12-31', manager: 'Shahadat Hossain', beneficiaries: 2600, target: 5000, risk: 'Low',
      history: [['2026-02-02', 'Project created', 'Shahadat Hossain'], ['2026-02-02', 'Submitted for approval (TDF-WFD-20260202-045)', 'Shahadat Hossain'], ['2026-02-02', 'Approved by Management', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-105', type: 'Multipurpose Center Project', name: 'Project Proposal for Training Material Procurement for Multipurpose Training Center (6-Month)', program: 'PRG-06', camps: ['Camp 16'], budget: 1650000, spent: 0, status: 'Pending approval', progress: 0, start: '2026-12-01', end: '2027-05-31', manager: 'Rokeya Begum', beneficiaries: 0, target: 120, risk: 'Low',
      history: [['2026-04-01', 'Project created', 'Rokeya Begum'], ['2026-04-01', 'Submitted for approval (TDF-MPC-20260401-046)', 'Rokeya Begum']] },
    { id: 'PRJ-2026-106', type: 'Multipurpose Center Project', name: 'Permission for Approval to Construct a Movable-Structure Multipurpose Training Center in Camp 16', program: 'PRG-06', camps: ['Camp 16'], budget: 4800000, spent: 3100000, status: 'Ongoing', progress: 62, start: '2026-04-06', end: '2027-01-31', manager: 'Rokeya Begum', beneficiaries: 0, target: 300, risk: 'Medium',
      history: [['2026-04-06', 'Project created', 'Rokeya Begum'], ['2026-04-06', 'Submitted for approval (TDF-MPC-20260406-047)', 'Rokeya Begum'], ['2026-04-06', 'Approved by Management', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-107', type: 'Religious Affairs', name: 'Solar and Education Support for Two Female Madrasah', program: 'PRG-05', camps: ['Camp 5', 'Camp 17'], budget: 1380000, spent: 1342000, status: 'Completed', progress: 100, start: '2026-04-15', end: '2026-07-31', manager: 'Mawlana Abdul Karim', beneficiaries: 420, target: 400, risk: 'Low',
      history: [['2026-04-15', 'Project created', 'Mawlana Abdul Karim'], ['2026-04-15', 'Submitted for approval (TDF-RAD-20260415-048)', 'Mawlana Abdul Karim'], ['2026-04-15', 'Approved by Management', 'Afzalur Rahman'], ['2026-07-31', 'Project implemented', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-108', type: 'Mosque Project', name: 'New Mosque Construction at Camp 05 & 17', program: 'PRG-05', camps: ['Camp 5', 'Camp 17'], budget: 9600000, spent: 4300000, status: 'Ongoing', progress: 45, start: '2026-04-27', end: '2027-03-31', manager: 'Mawlana Abdul Karim', beneficiaries: 2800, target: 6000, risk: 'Medium',
      history: [['2026-04-27', 'Project created', 'Mawlana Abdul Karim'], ['2026-04-27', 'Submitted for approval (TDF-RAD-20260427-050)', 'Mawlana Abdul Karim'], ['2026-04-27', 'Approved by Management', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-109', type: 'Ramadan Project', name: 'Ramadan Iftar Package Distribution', program: 'PRG-01', camps: ['Camp 1W', 'Camp 4', 'Camp 8E', 'Camp 13'], budget: 4200000, spent: 4130000, status: 'Completed', progress: 100, start: '2026-02-02', end: '2026-03-20', manager: 'Shahadat Hossain', beneficiaries: 8000, target: 8000, risk: 'Low',
      history: [['2026-02-02', 'Project created', 'Shahadat Hossain'], ['2026-02-02', 'Submitted for approval (TDF-WFD-20260202-051)', 'Shahadat Hossain'], ['2026-02-02', 'Approved by Management', 'Afzalur Rahman'], ['2026-03-20', 'Project implemented', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-110', type: 'Camp Office Project', name: 'Boundary Installation and Warehouse Shed Construction in Camp Office at Camp 17', program: 'PRG-04', camps: ['Camp 17'], budget: 2750000, spent: 1950000, status: 'Ongoing', progress: 70, start: '2026-05-24', end: '2026-12-15', manager: 'Shahadat Hossain', beneficiaries: 45, target: 60, risk: 'Low',
      history: [['2026-05-24', 'Project created', 'Shahadat Hossain'], ['2026-05-24', 'Submitted for approval (TDF-WFD-20260524-054)', 'Shahadat Hossain'], ['2026-05-24', 'Approved by Management', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-111', type: 'Cox\'s Bazar Office Project', name: 'TDV Umbrella Distribution Project 2026', program: 'PRG-04', camps: ['Camp 4', 'Camp 8E', 'Camp 13', 'Camp 15'], budget: 780000, spent: 0, status: 'Ongoing', progress: 0, start: '2026-07-02', end: '2027-01-31', manager: 'Shahadat Hossain', beneficiaries: 0, target: 3000, risk: 'Low',
      history: [['2026-07-02', 'Project created', 'Shahadat Hossain'], ['2026-07-02', 'Submitted for approval (TDF-WFD-20260702-055)', 'Shahadat Hossain'], ['2026-07-02', 'Approved by Management', 'Afzalur Rahman'], ['2026-07-02', 'Permission requested from RRRC (TDF-WFD-20260702-055). Work starts when the letter comes', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-112', type: 'Multipurpose Center Project', name: 'Request for Permission to Use the Multipurpose Center for Multiple Humanitarian Activities in Camp 16', program: 'PRG-06', camps: ['Camp 16'], budget: 350000, spent: 0, status: 'Ongoing', progress: 0, start: '2026-07-05', end: '2027-06-30', manager: 'Rokeya Begum', beneficiaries: 0, target: 1500, risk: 'Low',
      history: [['2026-07-05', 'Project created', 'Rokeya Begum'], ['2026-07-05', 'Submitted for approval (TDF-MPC-20260705-056)', 'Rokeya Begum'], ['2026-07-05', 'Approved by Management', 'Afzalur Rahman'], ['2026-07-05', 'Permission requested from CiC (TDF-MPC-20260705-056). Work starts when the letter comes', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-113', type: 'University Scholarship', name: 'Request for Permission to Conduct Higher Education Courses at TDF Facilities in Camps 5 and 17', program: 'PRG-03', camps: ['Camp 5', 'Camp 17'], budget: 2100000, spent: 0, status: 'Pending approval', progress: 0, start: '2027-01-01', end: '2027-12-31', manager: 'Nusrat Jahan', beneficiaries: 0, target: 150, risk: 'Low',
      history: [['2026-08-12', 'Project created', 'Nusrat Jahan'], ['2026-08-12', 'Submitted for approval (TDF-EDU-20260812-058)', 'Nusrat Jahan']] },
    { id: 'PRJ-2026-114', type: 'Shelter Project', name: 'TDV Annual Shelter and WASH Repair, Maintenance and Management Project 2026–2027', program: 'PRG-04', camps: ['All camps'], budget: 12500000, spent: 0, status: 'Sent to HQ', progress: 0, start: '2026-12-01', end: '2027-11-30', manager: 'Shahadat Hossain', beneficiaries: 0, target: 10000, risk: 'Medium', hqReg: 'TDF-WFD-20260820-059',
      history: [['2026-08-20', 'Project created', 'Shahadat Hossain'], ['2026-08-20', 'Submitted for approval (TDF-WFD-20260820-059)', 'Shahadat Hossain'], ['2026-08-20', 'Approved by Management', 'Afzalur Rahman'], ['2026-08-20', 'Sent to HQ (TDF-WFD-20260820-059)', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-115', type: 'Playground Project', name: 'Children Playground Project at TDV Schools', program: 'PRG-04', camps: ['Camp 8E', 'Camp 13'], budget: 2200000, spent: 0, status: 'Pending approval', progress: 0, start: '2027-01-01', end: '2027-06-30', manager: 'Shahadat Hossain', beneficiaries: 0, target: 1800, risk: 'Low',
      history: [['2026-08-24', 'Project created', 'Shahadat Hossain'], ['2026-08-24', 'Submitted for approval (TDF-WFD-20260824-060)', 'Shahadat Hossain']] },
    { id: 'PRJ-2026-116', type: 'Ablution Facility Project', name: 'TDF Ablution Stand Renovation Project 2026', program: 'PRG-05', camps: ['Camp 4', 'Camp 15'], budget: 1900000, spent: 0, status: 'Ongoing', progress: 0, start: '2026-10-13', end: '2027-02-28', manager: 'Mawlana Abdul Karim', beneficiaries: 0, target: 5000, risk: 'Low',
      history: [['2026-10-13', 'Project created', 'Mawlana Abdul Karim'], ['2026-10-13', 'Submitted for approval (TDF-RAD-20261013-064)', 'Mawlana Abdul Karim'], ['2026-10-13', 'Approved by Management', 'Afzalur Rahman'], ['2026-10-13', 'Permission requested from CiC (TDF-RAD-20261013-064). Work starts when the letter comes', 'Afzalur Rahman']] },
    { id: 'PRJ-2026-117', type: 'Camp Office Project', name: 'Lunch for TDV Rohingya Volunteers and Camp Staff', program: 'PRG-04', camps: ['All camps'], budget: 1450000, spent: 260000, status: 'Ongoing', progress: 18, start: '2026-10-18', end: '2027-10-17', manager: 'Shahadat Hossain', beneficiaries: 85, target: 90, risk: 'Low',
      history: [['2026-10-18', 'Project created', 'Shahadat Hossain'], ['2026-10-18', 'Submitted for approval (TDF-WFD-20261018-065)', 'Shahadat Hossain'], ['2026-10-18', 'Approved by Management', 'Afzalur Rahman']] }
  ],

  activities: [
    { project: 'PRJ-2026-014', name: 'Beneficiary list verification with CIC', due: '2026-10-20', status: 'Done', owners: ['Sabina Akter'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-014', name: 'Procure 3,000 food baskets (lot 3)', due: '2026-11-05', status: 'Delayed', owners: ['Tanvir Ahmed'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-014', name: 'Distribution round 3 - Camp 13', due: '2026-11-18', status: 'Planned', owners: ['Rafiqul Islam'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-014', name: 'Post-distribution monitoring survey', due: '2026-12-10', status: 'Planned', owners: ['Nadia Rahman'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-038', name: 'Blanket quality inspection', due: '2026-11-02', status: 'Delayed', owners: ['Emre Kaya'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-038', name: 'Distribution - Camp 26', due: '2026-11-25', status: 'Planned', owners: ['Emre Kaya'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-021', name: 'Site survey for 12 tube-wells', due: '2026-09-30', status: 'Done', owners: ['Kamal Hossain'], by: 'Rafiqul Islam', at: '2026-10-01' },
    { project: 'PRJ-2026-021', name: 'Latrine rehabilitation batch 2', due: '2026-11-30', status: 'In progress', owners: ['Kamal Hossain'], by: 'Rafiqul Islam', at: '2026-10-01' }
  ],

  // Project remarks: anyone who can open a project can add one; no edit or delete. re = reply to.
  remarks: [
    { id: 'RM-001', project: 'PRJ-2026-014', re: null, by: 'Sabina Akter', title: 'Field Facilitator', role: 'Staff', at: '2026-11-03 16:40', text: 'Camp 13 block C has about 120 new households since the October list. We should add them before round 3.', file: 'Camp13-blockC-new-households.xlsx' },
    { id: 'RM-002', project: 'PRJ-2026-014', re: 'RM-001', by: 'Rafiqul Islam', title: 'Program Coordinator', role: 'Moderator (Coordinator)', at: '2026-11-04 09:15', text: 'Agreed. Please verify them with the CiC office first, then update the list.', file: '' },
    { id: 'RM-003', project: 'PRJ-2026-014', re: null, by: 'Farhana Yasmin', title: 'Finance & HR Manager', role: 'Finance Manager', at: '2026-11-06 11:02', text: 'Food items line is at 86% of budget. Lot 3 (PR-0457) fits, but any extra households need a budget revision.', file: '' },
    { id: 'RM-004', project: 'PRJ-2026-014', re: null, by: 'Afzalur Rahman', title: 'Management', role: 'Admin (Management)', at: '2026-11-07 10:30', text: 'Keep round 3 on 18 November. Extra households go into a small round 4 after HQ confirms the funds.', file: '' },
    { id: 'RM-005', project: 'PRJ-2026-047', re: null, by: 'Engr. Tariqul Alam', title: 'Civil Engineer', role: 'Staff', at: '2026-11-02 14:20', text: 'Roof repair at the Camp 15 mosque needs the storm-damaged beams replaced as well. Photos attached.', file: 'Camp15-mosque-roof-photos.zip' },
    { id: 'RM-006', project: 'PRJ-2026-038', re: null, by: 'Nadia Rahman', title: 'M&E Officer', role: 'Staff', at: '2026-11-05 15:45', text: 'Post-distribution survey in Camp 13: 94% received the full kit. A few families asked for a second blanket for children.', file: '' }
  ],

  distributions: [
    { id: 'DST-0311', project: 'PRJ-2026-014', camp: 'Camp 4', date: '2026-10-12', item: 'Food basket (25 kg)', qty: 2400, households: 2400, status: 'Completed' },
    { id: 'DST-0318', project: 'PRJ-2026-014', camp: 'Camp 8E', date: '2026-10-26', item: 'Food basket (25 kg)', qty: 2100, households: 2100, status: 'Completed' },
    { id: 'DST-0324', project: 'PRJ-2026-014', camp: 'Camp 13', date: '2026-11-18', item: 'Food basket (25 kg)', qty: 3000, households: 3000, status: 'Pending approval', apr: 'APR-1176' },
    { id: 'DST-0326', project: 'PRJ-2026-038', camp: 'Camp 13', date: '2026-11-04', item: 'Winter kit + 2 blankets', qty: 1800, households: 1800, status: 'Completed' },
    { id: 'DST-0331', project: 'PRJ-2026-038', camp: 'Camp 26', date: '2026-11-25', item: 'Winter kit + 2 blankets', qty: 2700, households: 2700, status: 'Scheduled' }
  ],

  approvals: [
    { id: 'APR-1199', type: 'Advance', adv: 'ADV-2026-013', title: 'ADV-2026-013: EDU regular expenses, Jan-Mar 2027', project: '-', requester: 'Mawlana Abdul Karim', amount: 2349000, date: '2026-11-08', chain: ['Finance Manager', 'Management'], step: 0, status: 'Pending', budgetLine: 'Education running costs', docs: [], priority: 'Normal' },
    { id: 'APR-1194', type: 'Advance', adv: 'ADV-2026-012', title: 'ADV-2026-012: RAD regular expenses, December 2026', project: '-', requester: 'Mawlana Abdul Karim', amount: 320000, date: '2026-11-07', chain: ['Finance Manager', 'Management'], step: 0, status: 'Pending', budgetLine: 'Religious Affairs running costs', docs: [], priority: 'Normal' },
    { id: 'APR-1191', type: 'Advance', adv: 'ADV-2026-011', title: 'ADV-2026-011: WFD regular expenses, December 2026', project: '-', requester: 'Shahadat Hossain', amount: 1920000, date: '2026-11-05', chain: ['Finance Manager', 'Management'], step: 2, status: 'Approved', budgetLine: 'Welfare running costs', docs: ['BD-WFD-20261105-002.pdf'], priority: 'Normal', log: [['Finance Manager', 'Farhana Yasmin', '2026-11-05'], ['Management', 'Afzalur Rahman', '2026-11-06']], hq: { status: 'Sent', reg: 'BD-WFD-20261105-002', sent: '2026-11-06', log: [['2026-11-06', 'Approved by Management. Needs to go to HQ', 'Afzalur Rahman', [], ''], ['2026-11-06', 'Sent to HQ under BD-WFD-20261105-002', 'Afzalur Rahman', ['ADV-2026-011.pdf'], 'Sent by email to the Ankara finance desk']] } },
    { id: 'APR-1158', type: 'Advance', adv: 'ADV-2026-009', title: 'ADV-2026-009: WFD regular expenses, November 2026', project: '-', requester: 'Shahadat Hossain', amount: 1850000, date: '2026-10-23', chain: ['Finance Manager', 'Management'], step: 2, status: 'Approved', budgetLine: 'Welfare running costs', docs: ['BD-WFD-20261023-001.pdf'], priority: 'Normal', log: [['Finance Manager', 'Farhana Yasmin', '2026-10-23'], ['Management', 'Afzalur Rahman', '2026-10-24']], hq: { status: 'Approved', reg: 'BD-WFD-20261023-001', sent: '2026-10-24', decided: { date: '2026-10-30', ref: 'TDV-MLY-2026-5521' }, log: [['2026-10-24', 'Approved by Management. Needs to go to HQ', 'Afzalur Rahman', [], ''], ['2026-10-24', 'Sent to HQ under BD-WFD-20261023-001', 'Afzalur Rahman', ['ADV-2026-009.pdf'], ''], ['2026-10-30', 'HQ approved (TDV-MLY-2026-5521)', 'Afzalur Rahman', ['HQ-approval-ADV-2026-009.pdf'], 'Funds transferred to the WFD account']] } },
    { id: 'APR-1154', type: 'Advance', adv: 'ADV-2026-008', title: 'ADV-2026-008: EDU regular expenses, November 2026', project: '-', requester: 'Nusrat Jahan', amount: 2415000, date: '2026-10-12', chain: ['Finance Manager', 'Management'], step: 2, status: 'Approved', budgetLine: 'Education running costs', docs: ['BD-EDU-20261012-001.pdf'], priority: 'Normal', log: [['Finance Manager', 'Farhana Yasmin', '2026-10-12'], ['Management', 'Afzalur Rahman', '2026-10-13']], hq: { status: 'Rejected', reg: 'BD-EDU-20261012-001', sent: '2026-10-13', decided: { date: '2026-10-21', ref: 'TDV-MLY-2026-5390' }, log: [['2026-10-13', 'Approved by Management. Needs to go to HQ', 'Afzalur Rahman', [], ''], ['2026-10-13', 'Sent to HQ under BD-EDU-20261012-001', 'Afzalur Rahman', ['ADV-2026-008.pdf'], ''], ['2026-10-21', 'HQ rejected (TDV-MLY-2026-5390)', 'Afzalur Rahman', ['HQ-letter-ADV-2026-008.pdf'], 'Scholarship payments move to the 2027 budget. Send regular costs only.']] } },
    { id: 'APR-1190', type: 'Requisition', req: 'REQ-2026-0041', title: 'REQ-2026-0041: Teaching materials for Learning Centre 3', project: 'PRJ-2026-033', requester: 'Abdul Hamid', amount: 0, date: '2026-11-06', chain: ['Coordinator / Asst. Coordinator', 'Program Coordinator', 'Management'], step: 1, status: 'Pending', budgetLine: 'Education materials', docs: [], priority: 'Normal', log: [['Coordinator / Asst. Coordinator', 'Nusrat Jahan', '2026-11-07']] },
    { id: 'APR-1189', type: 'Requisition', req: 'REQ-2026-0040', title: 'REQ-2026-0040: Repair materials for Camp 15 mosque roof', project: 'PRJ-2026-047', requester: 'Engr. Tariqul Alam', amount: 0, date: '2026-11-04', chain: ['Operation Coordinator', 'Management'], step: 1, status: 'Pending', budgetLine: 'Building materials', docs: ['RRRC-permission.pdf'], priority: 'High', log: [['Operation Coordinator', 'Hasan Mahmud', '2026-11-05']] },
    { id: 'APR-1201', type: 'Project', title: 'New project: Project Proposal for Training Material Procurement for Multipurpose Training Center (6-Month)', project: 'PRJ-2026-105', requester: 'Rokeya Begum', amount: 1650000, date: '2026-04-01', chain: ['Program Coordinator', 'Management'], step: 0, status: 'Pending', budgetLine: 'Program PRG-06 envelope', docs: ['PRJ-2026-105-PPF.pdf'], priority: 'Normal' },
    { id: 'APR-1202', type: 'Project', title: 'New project: Request for Permission to Conduct Higher Education Courses at TDF Facilities in Camps 5 and 17', project: 'PRJ-2026-113', requester: 'Nusrat Jahan', amount: 2100000, date: '2026-08-12', chain: ['Program Coordinator', 'Management'], step: 0, status: 'Pending', budgetLine: 'Program PRG-03 envelope', docs: ['PRJ-2026-113-PPF.pdf'], priority: 'Normal' },
    { id: 'APR-1203', type: 'Project', title: 'New project: Children Playground Project at TDV Schools', project: 'PRJ-2026-115', requester: 'Shahadat Hossain', amount: 2200000, date: '2026-08-24', chain: ['Program Coordinator', 'Management'], step: 0, status: 'Pending', budgetLine: 'Program PRG-04 envelope', docs: ['PRJ-2026-115-PPF.pdf'], priority: 'Normal' },
    { id: 'APR-1188', type: 'Project', title: 'New project: Winter Support for Host Community Elders', project: 'PRJ-2026-053', requester: 'Shahadat Hossain', amount: 3258500, date: '2026-11-03', chain: ['Program Coordinator', 'Management'], step: 0, status: 'Pending', budgetLine: 'USD 26,600 (project budget)', docs: ['PRJ-2026-053-PPF.pdf', 'Quotation-1.pdf', 'Quotation-2.pdf', 'Quotation-3.pdf'], priority: 'High' },
    { id: 'APR-1186', type: 'Requisition', req: 'REQ-2026-0038', title: 'REQ-2026-0038: Holy Qur\'an and prayer mats for 12 mosques', project: 'PRJ-2026-047', requester: 'Mawlana Abdul Karim', amount: 0, date: '2026-10-28', chain: ['Program Coordinator', 'Management'], step: 2, status: 'Approved', budgetLine: 'Religious materials', docs: [], priority: 'Normal', log: [['Program Coordinator', 'Rafiqul Islam', '2026-10-29'], ['Management', 'Afzalur Rahman', '2026-10-30']] },
    { id: 'APR-1185', type: 'Requisition', req: 'REQ-2026-0036', title: 'REQ-2026-0036: Blankets for widows and elders', project: 'PRJ-2026-038', requester: 'Shahadat Hossain', amount: 0, date: '2026-10-25', chain: ['Operation Coordinator', 'Management'], step: 0, status: 'Pending', budgetLine: 'NFI', docs: ['UP-list.xlsx'], priority: 'Normal' },
    { id: 'APR-1184', type: 'Requisition', req: 'REQ-2026-0033', title: 'REQ-2026-0033: Raw materials for Soap Training Center', project: 'PRJ-2026-049', requester: 'Jesmin Ara', amount: 0, date: '2026-10-20', chain: ['Social and Cultural Development Coordinator', 'Program Coordinator', 'Management'], step: 1, status: 'Returned', budgetLine: 'Training materials', docs: [], priority: 'Normal', remark: 'Please split coconut oil by supplier and add the trainee list.' },
    { id: 'APR-1172', type: 'Project', title: 'New project: Mosque & Madrasah Repair (Camp 15, Teknaf)', project: 'PRJ-2026-047', requester: 'Mawlana Abdul Karim', amount: 6198500, date: '2026-07-22', chain: ['Program Coordinator', 'Management'], step: 2, status: 'Approved', budgetLine: 'USD 50,600 (project budget)', docs: ['PRJ-2026-047-PPF.pdf', 'BOQ.xlsx', 'Architect-design.pdf'], priority: 'Normal', log: [['Program Coordinator', 'Rafiqul Islam', '2026-07-23'], ['Management', 'Afzalur Rahman', '2026-07-25']] },
    { id: 'APR-1166', type: 'Project', title: 'New project: Scholarship for CBIU / IIUC Students', project: 'PRJ-2026-054', requester: 'Nusrat Jahan', amount: 2660700, date: '2026-10-12', chain: ['Program Coordinator', 'Management'], step: 1, status: 'Deferred', budgetLine: 'USD 21,720 (project budget)', docs: ['PRJ-2026-054-PPF.pdf'], priority: 'Normal', remark: 'Defer to the 2027 budget cycle. Re-submit in January with the updated student list.', log: [['Program Coordinator', 'Rafiqul Islam', '2026-10-14']] },
    { id: 'APR-1151', type: 'Purchase', title: 'PR-0449: Rice and lentils for food baskets (lot 2)', project: 'PRJ-2026-014', requester: 'Tanvir Ahmed', amount: 2850000, date: '2026-10-20', chain: ['Program Coordinator', 'Finance Manager', 'Management'], step: 3, status: 'Approved', budgetLine: 'Food items', docs: ['PR-0449.pdf', 'Quotation-comparison-lot2.xlsx'], priority: 'Normal', log: [['Program Coordinator', 'Rafiqul Islam', '2026-10-21'], ['Finance Manager', 'Farhana Yasmin', '2026-10-22'], ['Management', 'Afzalur Rahman', '2026-10-23']], hq: { status: 'Sent', reg: 'BD-WFD-20261024-002', sent: '2026-10-24', log: [['2026-10-23', 'Approved by Management. Needs to go to HQ', 'Afzalur Rahman', [], ''], ['2026-10-24', 'Sent to HQ under BD-WFD-20261024-002', 'Afzalur Rahman', ['PR-0449.pdf', 'Quotation-comparison-lot2.xlsx'], 'Above 10 lakh, sent for HQ approval']] } },
    { id: 'APR-1182', type: 'Purchase', title: 'PR-0457: 3,000 food baskets (lot 3)', project: 'PRJ-2026-014', requester: 'Tanvir Ahmed', amount: 4650000, date: '2026-11-06', chain: ['Program Coordinator', 'Finance Manager', 'Management'], step: 0, status: 'Pending', budgetLine: 'Food items - 4,850,000 available', docs: ['PR-0457.pdf', 'Quotation-comparison.xlsx'], priority: 'High' },
    { id: 'APR-1179', type: 'Leave', title: 'Annual leave, 5 days (12-16 Nov)', project: '-', requester: 'Sabina Akter', amount: 0, date: '2026-11-05', chain: ['Program Coordinator', 'HR Manager'], step: 0, status: 'Pending', budgetLine: 'Leave balance: 11 days', docs: [], priority: 'Normal' },
    { id: 'APR-1176', type: 'Distribution', dist: 'DST-0324', title: 'DST-0324: Food basket (25 kg), Camp 13 (3,000 households)', project: 'PRJ-2026-014', requester: 'Nadia Rahman', amount: 0, date: '2026-11-05', chain: ['Program Coordinator', 'Management'], step: 1, status: 'Pending', budgetLine: '-', docs: ['Distribution-plan-R3.pdf', 'Beneficiary-list-C13.xlsx'], priority: 'High', log: [['Program Coordinator', 'Rafiqul Islam', '2026-11-06']] },
    { id: 'APR-1171', type: 'Payment', title: 'Payment to Karnaphuli Traders (INV-2231)', project: 'PRJ-2026-038', requester: 'Emre Kaya', amount: 2180000, date: '2026-11-04', chain: ['Program Coordinator', 'Finance Manager', 'Management'], step: 1, status: 'Pending', budgetLine: 'NFI - 2,600,000 available', docs: ['INV-2231.pdf', 'GRN-0912.pdf'], priority: 'Normal' },
    { id: 'APR-1170', type: 'Project', title: 'New project: Nutrition Screening for Under-5', project: 'PRJ-2026-044', requester: 'Rafiqul Islam', amount: 10000000, date: '2026-10-21', chain: ['Program Coordinator', 'Management'], step: 1, status: 'Returned', budgetLine: 'Program PRG-04 envelope', docs: ['PRJ-2026-044-PPF.pdf'], priority: 'Normal', remark: 'Budget lines need more detail. Show screening kits and staff costs as separate lines, and add the referral cost for children found malnourished.', log: [['Program Coordinator', 'Rafiqul Islam', '2026-10-23']] },
    { id: 'APR-1152', type: 'Project', title: 'New project: Mobile Library Van for the Camps', project: 'PRJ-2026-045', requester: 'Nusrat Jahan', amount: 3850000, date: '2026-09-16', chain: ['Program Coordinator', 'Management'], step: 1, status: 'Rejected', budgetLine: 'Program PRG-03 envelope', docs: ['PRJ-2026-045-PPF.pdf'], priority: 'Normal', remark: 'Not approved. The learning centres in these camps already have libraries, and the van running cost is too high for the 2027 budget.', log: [['Program Coordinator', 'Rafiqul Islam', '2026-09-18']] },
    { id: 'APR-1168', type: 'Project', title: 'New project: Child-Friendly Space Expansion', project: 'PRJ-2026-041', requester: 'Nusrat Jahan', amount: 5000000, date: '2026-11-02', chain: ['Program Coordinator', 'Management'], step: 1, status: 'Pending', budgetLine: 'Program PRG-03 envelope', docs: ['PRJ-2026-041-PPF.pdf', 'Budget-CFS.xlsx', 'Logframe.pdf'], priority: 'Normal', log: [['Program Coordinator', 'Rafiqul Islam', '2026-11-03']] },
    { id: 'APR-1163', type: 'Budget', title: 'Budget revision: Water Network Extension', project: 'PRJ-2026-019', requester: 'Kamal Hossain', amount: 850000, date: '2026-10-30', chain: ['Finance Manager', 'Management'], step: 1, status: 'Pending', budgetLine: 'Reallocation from Construction to Materials', docs: ['Budget-revision-v2.xlsx'], priority: 'Normal' },
    { id: 'APR-1159', type: 'Recruitment', title: 'Hire 2 Field Facilitators (CFS)', project: 'PRJ-2026-041', requester: 'Nusrat Jahan', amount: 720000, date: '2026-10-28', chain: ['HR Manager', 'Management'], step: 1, status: 'Pending', budgetLine: 'Staff cost - 12 months', docs: ['JD-Field-Facilitator.pdf'], priority: 'Normal' },
    { id: 'APR-1150', type: 'Purchase', title: 'PR-0449: Hygiene kits 1,500 pcs', project: 'PRJ-2026-021', requester: 'Kamal Hossain', amount: 1950000, date: '2026-10-22', chain: ['Program Coordinator', 'Finance Manager', 'Management'], step: 3, status: 'Approved', budgetLine: 'Hygiene items', docs: ['PR-0449.pdf'], priority: 'Normal' },
    { id: 'APR-1144', type: 'Leave', title: 'Sick leave, 2 days', project: '-', requester: 'Tanvir Ahmed', amount: 0, date: '2026-10-19', chain: ['Program Coordinator', 'HR Manager'], step: 2, status: 'Approved', budgetLine: '-', docs: [], priority: 'Normal' },
    { id: 'APR-1139', type: 'Payment', title: 'Advance for Camp 26 logistics', project: 'PRJ-2026-038', requester: 'Emre Kaya', amount: 350000, date: '2026-10-15', chain: ['Program Coordinator', 'Finance Manager'], step: 1, status: 'Returned', budgetLine: 'Logistics', docs: [], priority: 'Normal', remark: 'Please attach the vehicle requisition.' },
    { id: 'APR-1131', type: 'Purchase', title: 'PR-0438: Office furniture', project: '-', requester: 'Farhana Yasmin', amount: 640000, date: '2026-10-08', chain: ['Finance Manager', 'Management'], step: 1, status: 'Rejected', budgetLine: 'Admin overhead', docs: [], priority: 'Normal', remark: 'Not in this year\'s plan.' }
  ],

  tasks: [
    { id: 'T-301', title: 'Finalize Camp 13 beneficiary list', project: 'PRJ-2026-014', owners: ['Sabina Akter'], by: 'Afzalur Rahman', at: '2026-11-02', due: '2026-11-12', col: 'In progress', pri: 'High' },
    { id: 'T-302', title: 'Collect 3 quotations for food baskets', project: 'PRJ-2026-014', owners: ['Tanvir Ahmed'], by: 'Rafiqul Islam', at: '2026-11-03', due: '2026-11-08', col: 'Review', pri: 'High' },
    { id: 'T-303', title: 'Prepare October progress report', project: 'PRJ-2026-014', owners: ['Nadia Rahman'], by: 'Rafiqul Islam', at: '2026-11-04', due: '2026-11-15', col: 'To do', pri: 'Normal' },
    { id: 'T-304', title: 'Inspect blanket samples from supplier', project: 'PRJ-2026-038', owners: ['Emre Kaya'], by: 'Afzalur Rahman', at: '2026-11-05', due: '2026-11-02', col: 'In progress', pri: 'High' },
    { id: 'T-305', title: 'Book trucks for Camp 26 distribution', project: 'PRJ-2026-038', owners: ['Rafiqul Islam'], by: 'Afzalur Rahman', at: '2026-11-01', due: '2026-11-09', col: 'To do', pri: 'Normal' },
    { id: 'T-306', title: 'Tube-well water quality test (batch 1)', project: 'PRJ-2026-021', owners: ['Kamal Hossain'], by: 'Rafiqul Islam', at: '2026-11-02', due: '2026-10-28', col: 'Done', pri: 'Normal' },
    { id: 'T-307', title: 'Teacher attendance review', project: 'PRJ-2026-033', owners: ['Nusrat Jahan'], by: 'Afzalur Rahman', at: '2026-11-03', due: '2026-11-10', col: 'To do', pri: 'Low' },
    { id: 'T-309', title: 'CiC permission for DST-0324 (Camp 13)', type: 'CiC', project: 'PRJ-2026-014', owners: ['Sabina Akter'], by: 'Rafiqul Islam', at: '2026-11-05', due: '2026-11-15', col: 'Done', pri: 'High', files: ['CiC-permission-Camp13.pdf'], done: { by: 'Sabina Akter', at: '2026-11-07', note: 'Signed by the Camp-in-Charge' } },
    { id: 'T-310', title: 'RRRC permission for DST-0324 (Camp 13)', type: 'RRRC', project: 'PRJ-2026-014', owners: ['Mawlana Abdul Karim'], by: 'Rafiqul Islam', at: '2026-11-05', due: '2026-11-15', col: 'In progress', pri: 'High' },
    { id: 'T-308', title: 'Upload distribution photos (Camp 8E)', project: 'PRJ-2026-014', owners: ['Sabina Akter'], by: 'Rafiqul Islam', at: '2026-11-04', due: '2026-10-30', col: 'Done', pri: 'Low' }
  ],

  staff: [
    { id: 'EMP-001', name: 'Afzalur Rahman', dept: 'BCO', title: 'Management', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2023-03-01', salary: 0 },
    { id: 'EMP-007', name: 'Ayşe Demir', dept: 'Programs', title: 'Program Manager', location: 'Dhaka', type: 'Expat', status: 'Active', joined: '2024-01-15', salary: 0 },
    { id: 'EMP-012', name: 'Rafiqul Islam', dept: 'BCO', title: 'Program Coordinator', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2022-07-01', salary: 145000 },
    { id: 'EMP-015', name: 'Kamal Hossain', dept: 'CND', title: 'Site Engineer', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2023-02-10', salary: 120000 },
    { id: 'EMP-018', name: 'Nusrat Jahan', dept: 'EDU', title: 'Education Coordinator', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2023-09-01', salary: 95000 },
    { id: 'EMP-021', name: 'Farhana Yasmin', dept: 'BCO', title: 'Finance Manager', location: 'Dhaka', type: 'National', status: 'Active', joined: '2021-05-20', salary: 160000 },
    { id: 'EMP-024', name: 'Tanvir Ahmed', dept: 'BCO', title: 'Purchase & Procurement Officer', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2024-03-01', salary: 78000 },
    { id: 'EMP-027', name: 'Sabina Akter', dept: 'Programs', title: 'Field Facilitator', location: 'Camp 13', type: 'National', status: 'On leave', joined: '2024-06-15', salary: 42000 },
    { id: 'EMP-030', name: 'Nadia Rahman', dept: 'M&E', title: 'M&E Officer', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2025-01-05', salary: 72000 },
    { id: 'EMP-033', name: 'Emre Kaya', dept: 'Shelter', title: 'Shelter Coordinator', location: 'Cox\'s Bazar', type: 'Expat', status: 'Active', joined: '2025-08-01', salary: 0 },
    { id: 'EMP-036', name: 'Jahid Hasan', dept: 'Logistics', title: 'Store Keeper', location: 'Ukhiya Warehouse', type: 'National', status: 'Active', joined: '2023-11-12', salary: 38000 },
    { id: 'EMP-002', name: 'Hasan Mahmud', dept: 'BCO', title: 'Operation Coordinator', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2022-02-01', salary: 150000 },
    { id: 'EMP-003', name: 'Sharmin Akter', dept: 'BCO', title: 'Information Management Coordinator', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2023-04-10', salary: 110000 },
    { id: 'EMP-004', name: 'Engr. Tariqul Alam', dept: 'CND', title: 'Civil Engineer', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2023-06-01', salary: 125000 },
    { id: 'EMP-005', name: 'Shahadat Hossain', dept: 'WFD', title: 'Welfare Coordinator', location: 'Cox\'s Bazar', type: 'National', status: 'Active', joined: '2022-09-15', salary: 115000 },
    { id: 'EMP-006', name: 'Mawlana Abdul Karim', dept: 'RAD', title: 'Religious Affairs Coordinator', location: 'Teknaf', type: 'National', status: 'Active', joined: '2021-11-01', salary: 98000 },
    { id: 'EMP-008', name: 'Rokeya Begum', dept: 'SCD', title: 'Social and Cultural Development Coordinator', location: 'Ukhiya', type: 'National', status: 'Active', joined: '2024-02-01', salary: 88000 },
    { id: 'EMP-039', name: 'Mostafa Kamal', dept: 'Security', title: 'Security Supervisor', location: 'Camp 4', type: 'National', status: 'Active', joined: '2022-12-01', salary: 32000 }
  ],

  attendance: [
    { name: 'Rafiqul Islam', in: '08:52', out: '17:40', status: 'Present', site: 'CXB Office' },
    { name: 'Kamal Hossain', in: '08:31', out: '-', status: 'Present', site: 'Camp 15' },
    { name: 'Nusrat Jahan', in: '09:24', out: '-', status: 'Late', site: 'Camp 8E' },
    { name: 'Tanvir Ahmed', in: '08:58', out: '-', status: 'Present', site: 'CXB Office' },
    { name: 'Sabina Akter', in: '-', out: '-', status: 'On leave', site: '-' },
    { name: 'Nadia Rahman', in: '08:47', out: '-', status: 'Present', site: 'Camp 13' },
    { name: 'Jahid Hasan', in: '08:05', out: '-', status: 'Present', site: 'Ukhiya Warehouse' },
    { name: 'Mostafa Kamal', in: '-', out: '-', status: 'Absent', site: '-' }
  ],

  payroll: [
    { id: 'EMP-012', name: 'Rafiqul Islam', basic: 87000, allow: 58000, ot: 0, deduct: 9500, project: 'PRJ-2026-014' },
    { id: 'EMP-015', name: 'Kamal Hossain', basic: 72000, allow: 48000, ot: 6500, deduct: 7800, project: 'PRJ-2026-021' },
    { id: 'EMP-018', name: 'Nusrat Jahan', basic: 57000, allow: 38000, ot: 0, deduct: 6100, project: 'PRJ-2026-033' },
    { id: 'EMP-021', name: 'Farhana Yasmin', basic: 96000, allow: 64000, ot: 0, deduct: 11200, project: 'Admin' },
    { id: 'EMP-024', name: 'Tanvir Ahmed', basic: 46800, allow: 31200, ot: 4200, deduct: 4900, project: 'PRJ-2026-014' },
    { id: 'EMP-027', name: 'Sabina Akter', basic: 25200, allow: 16800, ot: 1800, deduct: 2400, project: 'PRJ-2026-014' },
    { id: 'EMP-030', name: 'Nadia Rahman', basic: 43200, allow: 28800, ot: 0, deduct: 4500, project: 'PRJ-2026-014' },
    { id: 'EMP-036', name: 'Jahid Hasan', basic: 22800, allow: 15200, ot: 3600, deduct: 2100, project: 'Logistics' },
    { id: 'EMP-039', name: 'Mostafa Kamal', basic: 19200, allow: 12800, ot: 5200, deduct: 1700, project: 'Security' }
  ],

  procurement: [
    { id: 'PR-0457', item: 'Food basket (25 kg) x 3,000', project: 'PRJ-2026-014', amount: 4650000, stage: 'PR', supplier: '-', date: '2026-11-06' },
    { id: 'PR-0455', item: 'Solar lamps x 800', project: 'PRJ-2026-038', amount: 960000, stage: 'RFQ', supplier: '3 invited', date: '2026-11-03' },
    { id: 'PR-0452', item: 'School kits x 1,850', project: 'PRJ-2026-033', amount: 1110000, stage: 'Quotation', supplier: '4 received', date: '2026-10-29' },
    { id: 'PR-0449', item: 'Hygiene kits x 1,500', project: 'PRJ-2026-021', amount: 1950000, stage: 'PO', supplier: 'Coastal Supply House', date: '2026-10-22', po: '2026-10-30', due: '2026-11-15' },
    { id: 'PR-0446', item: 'Blankets x 5,400', project: 'PRJ-2026-038', amount: 3780000, stage: 'GRN', supplier: 'Karnaphuli Traders', date: '2026-10-14', po: '2026-10-18', due: '2026-10-30', delivered: '2026-10-29' },
    { id: 'PR-0441', item: 'Winter kits x 2,700', project: 'PRJ-2026-038', amount: 2180000, stage: 'Invoice', supplier: 'Karnaphuli Traders', date: '2026-10-10', po: '2026-10-13', due: '2026-10-25', delivered: '2026-10-27' },
    { id: 'PR-0436', item: 'PVC pipes & fittings', project: 'PRJ-2026-021', amount: 870000, stage: 'Payment', supplier: 'Teknaf Hardware', date: '2026-09-28', po: '2026-10-02', due: '2026-10-12', delivered: '2026-10-16' },
    { id: 'PR-0430', item: 'Food basket (25 kg) x 2,100', project: 'PRJ-2026-014', amount: 3255000, stage: 'Paid', supplier: 'Bay Agro Foods', date: '2026-09-20', po: '2026-09-23', due: '2026-10-05', delivered: '2026-10-03' }
  ],

  // Older finished orders, before the current procurement list (Procurement adds new ones when a supplier gets the PO)
  supplierOrders: [
    { pr: 'PR-0398', item: 'Rice 50 kg bags x 1,200', project: 'PRJ-2026-014', amount: 2640000, supplier: 'Bay Agro Foods', po: '2026-08-10', due: '2026-08-24', delivered: '2026-08-22', stage: 'Paid' },
    { pr: 'PR-0372', item: 'Food basket (25 kg) x 1,800', project: 'PRJ-2026-014', amount: 2790000, supplier: 'Bay Agro Foods', po: '2026-07-02', due: '2026-07-16', delivered: '2026-07-15', stage: 'Paid' },
    { pr: 'PR-0351', item: 'Meat packing bags and cartons', project: 'PRJ-2026-027', amount: 420000, supplier: 'Bay Agro Foods', po: '2026-06-01', due: '2026-06-10', delivered: '2026-06-12', stage: 'Paid' },
    { pr: 'PR-0333', item: 'Food basket (25 kg) x 2,500', project: 'PRJ-2026-014', amount: 3875000, supplier: 'Bay Agro Foods', po: '2026-03-05', due: '2026-03-15', delivered: '2026-03-14', stage: 'Paid' },
    { pr: 'PR-0310', item: 'Dates and dry food for Ramadan', project: 'PRJ-2026-014', amount: 1150000, supplier: 'Bay Agro Foods', po: '2026-02-20', due: '2026-03-01', delivered: '2026-02-28', stage: 'Paid' },
    { pr: 'PR-0402', item: 'Roofing sheets x 600', project: 'PRJ-2026-047', amount: 1020000, supplier: 'Karnaphuli Traders', po: '2026-09-05', due: '2026-09-15', delivered: '2026-09-19', stage: 'Paid' },
    { pr: 'PR-0365', item: 'Kitchen sets x 1,000', project: 'PRJ-2026-014', amount: 1350000, supplier: 'Karnaphuli Traders', po: '2026-04-10', due: '2026-04-25', delivered: '2026-04-24', stage: 'Paid' },
    { pr: 'PR-0390', item: 'Hygiene kits x 1,200', project: 'PRJ-2026-021', amount: 1560000, supplier: 'Coastal Supply House', po: '2026-07-20', due: '2026-08-01', delivered: '2026-07-31', stage: 'Paid' },
    { pr: 'PR-0344', item: 'Soap base and fragrance', project: 'PRJ-2026-049', amount: 210000, supplier: 'Coastal Supply House', po: '2026-07-05', due: '2026-07-12', delivered: '2026-07-12', stage: 'Paid' },
    { pr: 'PR-0321', item: 'Sanitary pads x 5,000', project: 'PRJ-2026-021', amount: 375000, supplier: 'Coastal Supply House', po: '2026-04-15', due: '2026-04-25', delivered: '2026-04-29', stage: 'Paid' },
    { pr: 'PR-0388', item: 'Tube-well pipes and heads', project: 'PRJ-2026-021', amount: 940000, supplier: 'Teknaf Hardware', po: '2026-06-15', due: '2026-06-30', delivered: '2026-07-09', stage: 'Paid' },
    { pr: 'PR-0359', item: 'Cement x 400 bags', project: 'PRJ-2026-047', amount: 230000, supplier: 'Teknaf Hardware', po: '2026-09-08', due: '2026-09-15', delivered: '2026-09-22', stage: 'Paid' },
    { pr: 'PR-0380', item: 'Solar street lights x 40', project: 'PRJ-2026-033', amount: 880000, supplier: 'Green Light Solar', po: '2026-05-10', due: '2026-05-30', delivered: '2026-05-28', stage: 'Paid' },
    { pr: 'PR-0318', item: 'Solar panels for learning centres', project: 'PRJ-2026-033', amount: 610000, supplier: 'Green Light Solar', po: '2026-03-01', due: '2026-03-20', delivered: '2026-03-18', stage: 'Paid' },
    { pr: 'PR-0395', item: 'Truck hire, food basket round 2', project: 'PRJ-2026-014', amount: 380000, supplier: 'Hill Tracts Transport', po: '2026-08-15', due: '2026-08-18', delivered: '2026-08-21', stage: 'Paid' },
    { pr: 'PR-0368', item: 'Truck hire, Qurbani distribution', project: 'PRJ-2026-027', amount: 520000, supplier: 'Hill Tracts Transport', po: '2026-06-14', due: '2026-06-16', delivered: '2026-06-19', stage: 'Paid' },
    { pr: 'PR-0340', item: 'Truck hire, food basket round 1', project: 'PRJ-2026-014', amount: 360000, supplier: 'Hill Tracts Transport', po: '2026-03-10', due: '2026-03-12', delivered: '2026-03-12', stage: 'Paid' }
  ],

  suppliers: [
    { id: 'SUP-011', name: 'Bay Agro Foods', category: 'Food', city: 'Chattogram', rating: 4.6, orders: 14, onTime: 96, contact: { person: 'Nurul Amin', phone: '+880 1711-402318', email: 'sales@bayagro.com.bd' }, status: 'Approved' },
    { id: 'SUP-014', name: 'Karnaphuli Traders', category: 'NFI / Shelter', city: 'Chattogram', rating: 4.1, orders: 9, onTime: 88, contact: { person: 'Jasim Uddin', phone: '+880 1819-225604', email: 'karnaphulitraders@gmail.com' }, status: 'Approved' },
    { id: 'SUP-019', name: 'Coastal Supply House', category: 'Hygiene', city: 'Cox\'s Bazar', rating: 4.3, orders: 7, onTime: 92, contact: { person: 'Rehana Parvin', phone: '+880 1815-773201', email: 'coastalsupply.cxb@gmail.com' }, status: 'Approved' },
    { id: 'SUP-022', name: 'Teknaf Hardware', category: 'WASH materials', city: 'Teknaf', rating: 3.7, orders: 5, onTime: 74, contact: { person: 'Abul Kashem', phone: '+880 1820-118845', email: 'teknafhardware@yahoo.com' }, status: 'Under review' },
    { id: 'SUP-027', name: 'Green Light Solar', category: 'Energy', city: 'Dhaka', rating: 4.0, orders: 2, onTime: 100, contact: { person: 'Tanjila Haque', phone: '+880 1713-559012', email: 'info@greenlightsolar.com.bd' }, status: 'Approved' },
    { id: 'SUP-030', name: 'Hill Tracts Transport', category: 'Logistics', city: 'Cox\'s Bazar', rating: 3.2, orders: 11, onTime: 69, contact: { person: 'Monir Hossain', phone: '+880 1816-660427', email: 'hilltracts.transport@gmail.com' }, status: 'Blacklisted' }
  ],

  stock: [
    { sku: 'FD-025', item: 'Food basket (25 kg)', wh: 'Ukhiya Warehouse', qty: 420, unit: 'pcs', min: 500, expiry: '2027-02-28', project: 'PRJ-2026-014' },
    { sku: 'FD-031', item: 'Rice (50 kg bag)', wh: 'Ukhiya Warehouse', qty: 1260, unit: 'bags', min: 400, expiry: '2027-06-30', project: 'PRJ-2026-014' },
    { sku: 'FD-044', item: 'Dates (1 kg)', wh: 'Camp 4 Store', qty: 180, unit: 'packs', min: 300, expiry: '2026-12-05', project: 'PRJ-2026-014' },
    { sku: 'NF-102', item: 'Blanket (double)', wh: 'Ukhiya Warehouse', qty: 3600, unit: 'pcs', min: 1000, expiry: '-', project: 'PRJ-2026-038' },
    { sku: 'NF-118', item: 'Winter kit', wh: 'Camp 13 Store', qty: 900, unit: 'kits', min: 500, expiry: '-', project: 'PRJ-2026-038' },
    { sku: 'HY-201', item: 'Hygiene kit', wh: 'Camp 15 Store', qty: 240, unit: 'kits', min: 300, expiry: '2027-09-30', project: 'PRJ-2026-021' },
    { sku: 'ED-305', item: 'School kit', wh: 'Camp 8E Store', qty: 650, unit: 'kits', min: 200, expiry: '-', project: 'PRJ-2026-033' },
    { sku: 'MD-410', item: 'ORS sachet', wh: 'Camp 4 Store', qty: 5200, unit: 'sachets', min: 2000, expiry: '2026-11-30', project: 'PRJ-2026-044' }
  ],

  vouchers: [
    { id: 'PV-2026-1184', date: '2026-11-05', desc: 'Bay Agro Foods - INV-2198', project: 'PRJ-2026-014', account: '5110 Food items', debit: 3255000, credit: 0 },
    { id: 'RV-2026-0211', date: '2026-11-03', desc: 'Fund transfer from TDV HQ', project: '-', account: '1120 Bank - EBL', debit: 0, credit: 15000000 },
    { id: 'PV-2026-1179', date: '2026-11-02', desc: 'October salaries (CXB)', project: 'Multiple', account: '6100 Staff cost', debit: 2860000, credit: 0 },
    { id: 'PV-2026-1172', date: '2026-10-30', desc: 'Teknaf Hardware - pipes', project: 'PRJ-2026-021', account: '5310 WASH materials', debit: 870000, credit: 0 },
    { id: 'JV-2026-0098', date: '2026-10-29', desc: 'Budget reallocation - Water network', project: 'PRJ-2026-019', account: '5320 Construction', debit: 0, credit: 450000 },
    { id: 'PV-2026-1166', date: '2026-10-27', desc: 'Truck rent - Camp 8E distribution', project: 'PRJ-2026-014', account: '5510 Transport', debit: 148000, credit: 0 }
  ],

  accounts: [
    { name: 'EBL - Main (USD)', type: 'Bank', balance: 38450000 },
    { name: 'DBBL - Project (BDT)', type: 'Bank', balance: 12780000 },
    { name: 'Cox\'s Bazar petty cash', type: 'Cash', balance: 185000 },
    { name: 'Dhaka petty cash', type: 'Cash', balance: 92000 }
  ],

  documents: [
    { id: 'DOC-552', name: 'CiC letter - Ramadan Food Basket Distribution', file: 'CiC-permission-Camp13.pdf', type: 'CiC letter', project: 'PRJ-2026-014', version: 'v1', owner: 'Sabina Akter', at: '2026-11-07', expiry: '-', access: 'Project team', task: 'T-309' },
    { id: 'DOC-551', name: 'FD-7 approval - Ramadan 2026', type: 'NGOAB permission', project: 'PRJ-2026-014', version: 'v2', owner: 'Farhana Yasmin', expiry: '2026-12-31', access: 'Management' },
    { id: 'DOC-548', name: 'RRRC project approval letter', type: 'Government', project: 'PRJ-2026-014', version: 'v1', owner: 'Rafiqul Islam', expiry: '2026-12-31', access: 'Project team' },
    { id: 'DOC-540', name: 'Framework agreement - Bay Agro Foods', type: 'Contract', project: '-', version: 'v3', owner: 'Tanvir Ahmed', expiry: '2026-11-30', access: 'Procurement' },
    { id: 'DOC-536', name: 'Vehicle fitness - CXB-GA-1123', type: 'Vehicle', project: '-', version: 'v1', owner: 'Jahid Hasan', expiry: '2026-11-15', access: 'Logistics' },
    { id: 'DOC-529', name: 'Warehouse lease - Ukhiya', type: 'Lease', project: '-', version: 'v2', owner: 'Farhana Yasmin', expiry: '2027-06-30', access: 'Management' },
    { id: 'DOC-522', name: 'Learning centre MoU', type: 'Agreement', project: 'PRJ-2026-033', version: 'v1', owner: 'Nusrat Jahan', expiry: '2027-01-09', access: 'Project team' }
  ],

  // Visit schedule (its own list, separate from tasks)
  visits: [
    { id: 'VS-005', date: '2026-11-10', place: 'Tube-well cluster 15-B, Camp 15', project: 'PRJ-2026-021', by: 'Kamal Hossain', purpose: 'Repair verification', status: 'Assigned', at: '2026-11-05', assigner: 'Rafiqul Islam' },
    { id: 'VS-004', date: '2026-11-08', place: 'Distribution Point A, Camp 4', project: 'PRJ-2026-014', by: 'Nadia Rahman', purpose: 'Pre-distribution check', status: 'Assigned', at: '2026-11-03', assigner: 'Rafiqul Islam' },
    { id: 'VS-003', date: '2026-11-06', place: 'Distribution Point A, Camp 4', project: 'PRJ-2026-014', by: 'Rafiqul Islam', purpose: 'Crowd management review', status: 'Completed', at: '2026-11-02', assigner: 'Afzalur Rahman' },
    { id: 'VS-002', date: '2026-11-04', place: 'Learning Centre 3, Camp 8E', project: 'PRJ-2026-033', by: 'Nusrat Jahan', purpose: 'Monthly monitoring', status: 'Completed', at: '2026-11-01', assigner: 'Rafiqul Islam' }
  ],

  indicators: [
    { name: 'Households receiving food baskets', project: 'PRJ-2026-014', target: 15000, actual: 12400, unit: 'HH' },
    { name: 'People with access to safe water', project: 'PRJ-2026-021', target: 9000, actual: 6800, unit: 'people' },
    { name: 'Children attending learning centres', project: 'PRJ-2026-033', target: 2000, actual: 1850, unit: 'children' },
    { name: 'Households with winter kits', project: 'PRJ-2026-038', target: 8000, actual: 5300, unit: 'HH' },
    { name: 'Post-distribution satisfaction', project: 'PRJ-2026-014', target: 90, actual: 93, unit: '%' }
  ],

  reports: [
    { name: 'Monthly HQ Report - October 2026', type: 'Monthly', project: 'PRJ-2026-014', status: 'Draft', updated: '2026-11-06' },
    { name: 'Quarterly Progress Report Q3 2026', type: 'Quarterly', project: 'All projects', status: 'Submitted', updated: '2026-10-15' },
    { name: 'Budget vs Actual - October 2026', type: 'Finance', project: 'All projects', status: 'Final', updated: '2026-11-03' },
    { name: 'Site Visit Summary - Week 44', type: 'Site visit', project: 'Field operations', status: 'Final', updated: '2026-11-02' },
    { name: 'HR Department Report - October', type: 'Department', project: 'HR', status: 'Final', updated: '2026-11-01' }
  ],

  announcements: [
    { title: 'Cyclone preparedness: signal 3 expected on Monday', type: 'Emergency', audience: 'All field staff', date: '2026-11-07', channel: 'SMS + In-app' },
    { title: 'October progress reports due 15 November', type: 'Deadline', audience: 'Project coordinators', date: '2026-11-05', channel: 'Email + In-app' },
    { title: 'New leave policy effective 1 December', type: 'Notice', audience: 'All staff', date: '2026-11-01', channel: 'In-app' },
    { title: 'Camp 13 distribution moved to 18 Nov', type: 'Announcement', audience: 'Camp 13 team', date: '2026-10-31', channel: 'SMS' }
  ],

  vehicles: [
    { id: 'CXB-GA-1123', name: 'Toyota Hilux (white)', owner: { type: 'Own', name: 'TDV Bangladesh Coordination Office', phone: '' }, docs: [{ type: 'Registration', file: 'CXB-GA-1123-registration.pdf', until: '', at: '2026-01-12', by: 'Afzalur Rahman' }, { type: 'Fitness', file: 'CXB-GA-1123-fitness-2025.pdf', until: '2026-11-15', at: '2025-11-16', by: 'Afzalur Rahman' }, { type: 'Tax token', file: 'CXB-GA-1123-tax-token.pdf', until: '2027-06-30', at: '2026-07-02', by: 'Afzalur Rahman' }], type: 'Pickup (4x4)', driver: 'Abdur Rahim', status: 'In field', km: 84210, nextService: '2026-11-20', fitness: '2026-11-15' },
    { id: 'CXB-GA-1187', name: 'Toyota Hiace (silver)', owner: { type: 'Rented', name: 'Cox\'s Bazar Rent-a-Car', phone: '+880 1819-330572' }, docs: [{ type: 'Rental agreement', file: 'Hiace-rental-agreement-2026.pdf', until: '2027-03-31', at: '2026-04-01', by: 'Afzalur Rahman' }, { type: 'Registration', file: 'CXB-GA-1187-registration.pdf', until: '', at: '2026-04-01', by: 'Afzalur Rahman' }], type: 'Micro-bus', driver: 'Selim Uddin', status: 'Available', km: 61440, nextService: '2026-12-10', fitness: '2027-04-02' },
    { id: 'DHA-GHA-2201', name: 'Mitsubishi Pajero Sport (black)', owner: { type: 'Own', name: 'TDV Bangladesh Coordination Office', phone: '' }, docs: [{ type: 'Registration', file: 'DHA-GHA-2201-registration.pdf', until: '', at: '2025-02-20', by: 'Afzalur Rahman' }, { type: 'Insurance', file: 'DHA-GHA-2201-insurance.pdf', until: '2027-02-18', at: '2026-02-19', by: 'Afzalur Rahman' }], type: 'SUV', driver: 'Mizanur Rahman', status: 'Available', km: 38900, nextService: '2027-01-05', fitness: '2027-02-18' },
    { id: 'CXB-TA-0412', name: 'Tata LPT 1109 (blue)', owner: { type: 'Rented', name: 'Ukhiya Truck Owners Group', phone: '+880 1712-845519' }, docs: [], type: 'Truck (5 t)', driver: 'Kalam Mia', status: 'Maintenance', km: 122300, nextService: '2026-11-09', fitness: '2026-12-30' }
  ],

  // Fuel cost (money: Finance Manager, Admin, or anyone given Accounts & Budgets). Adds to the project's Transport & logistics line.
  fuel: [
    { id: 'FL-001', date: '2026-10-04', vehicle: 'CXB-GA-1123', litres: 60, amount: 6600, km: 82450, project: 'PRJ-2026-014', receipt: 'fuel-1004.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-002', date: '2026-10-11', vehicle: 'CXB-TA-0412', litres: 120, amount: 13200, km: 120900, project: 'PRJ-2026-038', receipt: 'fuel-1011.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-003', date: '2026-10-18', vehicle: 'CXB-GA-1187', litres: 45, amount: 4950, km: 60120, project: 'PRJ-2026-033', receipt: 'fuel-1018.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-004', date: '2026-10-25', vehicle: 'CXB-GA-1123', litres: 65, amount: 7150, km: 83300, project: 'PRJ-2026-021', receipt: 'fuel-1025.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-005', date: '2026-11-01', vehicle: 'CXB-TA-0412', litres: 140, amount: 15400, km: 122100, project: 'PRJ-2026-038', receipt: 'fuel-1101.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-006', date: '2026-11-03', vehicle: 'CXB-GA-1123', litres: 58, amount: 6380, km: 84010, project: 'PRJ-2026-014', receipt: 'fuel-1103.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-007', date: '2026-11-05', vehicle: 'DHA-GHA-2201', litres: 40, amount: 4400, km: 38850, project: 'PRJ-2026-047', receipt: 'fuel-1105.jpg', by: 'Farhana Yasmin' },
    { id: 'FL-008', date: '2026-11-07', vehicle: 'CXB-GA-1187', litres: 48, amount: 5280, km: 61400, project: 'PRJ-2026-033', receipt: 'fuel-1107.jpg', by: 'Farhana Yasmin' }
  ],

  assets: [
    { tag: 'AST-0221', name: 'Generator 20 kVA', location: 'Ukhiya Warehouse', custodian: 'Jahid Hasan', value: 640000, status: 'In use' },
    { tag: 'AST-0234', name: 'Laptop (Dell Latitude)', location: 'CXB Office', custodian: 'Nadia Rahman', value: 112000, status: 'In use' },
    { tag: 'AST-0240', name: 'Satellite phone', location: 'CXB Office', custodian: 'Rafiqul Islam', value: 95000, status: 'In use' },
    { tag: 'AST-0251', name: 'Water quality test kit', location: 'Camp 15', custodian: 'Kamal Hossain', value: 58000, status: 'Under repair' }
  ],

  sysUsers: [
    { id: 'U-001', name: 'Afzalur Rahman', email: 'admin@tdv.top5way.com', base: 'Admin', custom: {}, temp: [], log: [], office: 'Dhaka', last: 'Today 08:40', status: 'Active', twofa: true },
    { id: 'U-002', name: 'Farhana Yasmin', email: 'finance@tdv.top5way.com', base: 'Finance Manager', custom: {}, temp: [], log: [], office: 'Dhaka', last: 'Today 09:12', status: 'Active', twofa: true },
    { id: 'U-003', name: 'Rafiqul Islam', email: 'coordinator@tdv.top5way.com', base: 'Moderator', custom: {}, temp: [{ m: 'users', level: 'edit', until: '2026-11-30', why: 'Setting up logins for new field staff', by: 'Afzalur Rahman', at: '2026-11-03' }], log: [['2026-11-03', 'Temporary access: Users & Roles (Edit) until 30 Nov 2026. Setting up logins for new field staff', 'Afzalur Rahman']], office: 'Cox\'s Bazar', last: 'Today 08:55', status: 'Active', twofa: false },
    { id: 'U-004', name: 'Kamal Hossain', email: 'wash@tdv.top5way.com', base: 'Moderator', custom: { procurement: 'view', receipts: 'none' }, temp: [], log: [['2026-10-02', 'Procurement set to View', 'Afzalur Rahman'], ['2026-10-02', 'Cash Receipts set to None', 'Afzalur Rahman']], office: 'Cox\'s Bazar', last: 'Yesterday', status: 'Active', twofa: false },
    { id: 'U-005', name: 'Jahid Hasan', email: 'store@tdv.top5way.com', base: 'Staff', custom: { inventory: 'edit', assets: 'edit', procurement: 'view' }, temp: [], log: [['2026-09-14', 'Stores & Stock set to Edit', 'Afzalur Rahman'], ['2026-09-14', 'Vehicles & Assets set to Edit', 'Afzalur Rahman'], ['2026-09-14', 'Procurement set to View', 'Afzalur Rahman']], office: 'Ukhiya', last: 'Today 08:10', status: 'Active', twofa: false },
    { id: 'U-006', name: 'Nadia Rahman', email: 'me@tdv.top5way.com', base: 'Staff', custom: { projects: 'view', distributions: 'view' }, pacc: [{ p: 'PRJ-2026-047', tabs: { activities: 'edit' }, until: '', why: 'Keeps the activity records for the repair works', by: 'Afzalur Rahman', at: '2026-11-20' }], temp: [{ m: 'distributions', level: 'edit', until: '2026-10-31', why: 'October distribution reports', by: 'Rafiqul Islam', at: '2026-10-10' }], log: [['2026-09-20', 'Projects set to View', 'Afzalur Rahman'], ['2026-10-10', 'Temporary access: Distributions (Edit) until 31 Oct 2026. October distribution reports', 'Rafiqul Islam']], office: 'Cox\'s Bazar', last: '3 days ago', status: 'Active', twofa: false },
    { id: 'U-007', name: 'Old Field Account', email: 'field02@tdv.top5way.com', base: 'Staff', custom: {}, temp: [], log: [], office: 'Camp 13', last: '4 months ago', status: 'Disabled', twofa: false }
  ],

  audit: [
    { time: '2026-11-08 09:14', user: 'Farhana Yasmin', action: 'Approved', target: 'APR-1171 (step 1)', ip: '103.112.4.21' },
    { time: '2026-11-08 08:55', user: 'Rafiqul Islam', action: 'Signed in', target: '-', ip: '45.251.231.9' },
    { time: '2026-11-07 17:32', user: 'Afzalur Rahman', action: 'Changed approval chain', target: 'Purchase > 1,000,000 BDT', ip: '103.112.4.20' },
    { time: '2026-11-07 16:05', user: 'Jahid Hasan', action: 'Posted GRN', target: 'GRN-0912 (Blankets)', ip: '45.251.229.77' },
    { time: '2026-11-07 11:48', user: 'Tanvir Ahmed', action: 'Created', target: 'PR-0457', ip: '45.251.231.12' },
    { time: '2026-11-06 15:20', user: 'Afzalur Rahman', action: 'Disabled user', target: 'field02@tdv.top5way.com', ip: '103.112.4.20' }
  ],

  // Notifications are per person (to: name, or '*' for everyone). read / popped list who has seen them.
  notifications: [
    { id: 'N-0005', to: 'Afzalur Rahman', text: 'Your approval is needed: DST-0324: Food basket (25 kg), Camp 13 (3,000 households)', link: 'apr:APR-1176', key: 'apr:APR-1176:1>Afzalur Rahman', kind: 'approval', at: '2026-11-06 09:20', read: [], popped: [] },
    { id: 'N-0004', to: 'Rafiqul Islam', text: 'Your approval is needed: PR-0457: 3,000 food baskets (lot 3)', link: 'apr:APR-1182', key: 'apr:APR-1182:0>Rafiqul Islam', kind: 'approval', at: '2026-11-06 14:05', read: [], popped: [] },
    { id: 'N-0003', to: '*', text: 'Stock of Food basket (25 kg) is below minimum', link: '#/inventory', kind: 'stock', at: '2026-11-08 07:30', read: [], popped: ['Afzalur Rahman', 'Rafiqul Islam'] },
    { id: 'N-0002', to: '*', text: 'Vehicle fitness CXB-GA-1123 expires in 7 days', link: '#/documents', kind: 'deadline', at: '2026-11-08 06:00', read: [], popped: ['Afzalur Rahman', 'Rafiqul Islam'] },
    { id: 'N-0001', to: '*', text: 'Cyclone preparedness alert sent to 64 staff', link: '#/communication', kind: '', at: '2026-11-07 16:10', read: ['Afzalur Rahman', 'Rafiqul Islam'], popped: ['Afzalur Rahman', 'Rafiqul Islam'] }
  ],

  chains: [
    { name: 'Requisition - Construction', steps: ['Operation Coordinator', 'Management'], form: 'Requested by Civil Engineer' },
    { name: 'Requisition - Welfare', steps: ['Operation Coordinator', 'Management'], form: 'Requested by Welfare Coordinator' },
    { name: 'Requisition - Religious', steps: ['Program Coordinator', 'Management'], form: 'Requested by Religious Affairs Coordinator' },
    { name: 'Requisition - Education', steps: ['Coordinator / Asst. Coordinator', 'Program Coordinator', 'Management'], form: 'Requested by Headteacher' },
    { name: 'Requisition - Social and Cultural Development', steps: ['Social and Cultural Development Coordinator', 'Program Coordinator', 'Management'], form: 'Requested by Supervisor' },
    { name: 'Purchase request', steps: ['Program Coordinator', 'Finance Manager', 'Management'] },
    { name: 'New project', steps: ['Program Coordinator', 'Management'] },
    { name: 'Advance request (regular expenses)', steps: ['Finance Manager', 'Management'] },
    { name: 'Leave', steps: ['Program Coordinator', 'HR Manager'] },
    { name: 'Payment request', steps: ['Program Coordinator', 'Finance Manager', 'Management'] },
    { name: 'Distribution plan', steps: ['Program Coordinator', 'Management'] },
    { name: 'Budget revision', steps: ['Finance Manager', 'Management'] },
    { name: 'Recruitment', steps: ['HR Manager', 'Management'] }
  ],

  // Starting access per role (None / View / Edit per page). Admin always has Edit everywhere.
  // Staff default (Dashboard + own Tasks) is provisional: the owner may change it later.
  roleAccess: {
    'Moderator': { activities: 'edit', monitoring: 'view', rmonthly: 'edit', rannual: 'view', rproject: 'view', rdept: 'view', rfinance: 'none', visits: 'edit', dashboard: 'edit', approvals: 'edit', tasks: 'edit', projects: 'edit', advances: 'none', register: 'edit', documents: 'edit', requisitions: 'edit', procurement: 'none', suppliers: 'none', inventory: 'edit', assets: 'edit', receipts: 'none', finance: 'none', payroll: 'none', distributions: 'edit', closeout: 'edit', staff: 'edit', attendance: 'edit', communication: 'edit', programs: 'view', org: 'view' },
    'Finance Manager': { activities: 'view', monitoring: 'view', rmonthly: 'view', rannual: 'view', rproject: 'view', rdept: 'view', rfinance: 'edit', visits: 'none', dashboard: 'edit', approvals: 'edit', tasks: 'edit', projects: 'view', programs: 'view', advances: 'edit', register: 'edit', documents: 'view', requisitions: 'view', procurement: 'edit', suppliers: 'edit', inventory: 'view', assets: 'view', receipts: 'edit', finance: 'edit', distributions: 'view', closeout: 'view', org: 'view', staff: 'view', attendance: 'edit', payroll: 'edit', communication: 'edit', users: 'view' },
    'Staff': { dashboard: 'view', tasks: 'edit' }
  },

  departments: [
    { code: 'BCO', name: 'Bangladesh Coordination Office', head: 'Afzalur Rahman', title: 'Management', line: '-' },
    { code: 'CND', name: 'Construction Department', head: 'Engr. Tariqul Alam', title: 'Civil Engineer', line: 'Operation Coordinator' },
    { code: 'WFD', name: 'Welfare Department', head: 'Shahadat Hossain', title: 'Welfare Coordinator', line: 'Operation Coordinator' },
    { code: 'EDU', name: 'Education Department', head: 'Nusrat Jahan', title: 'Education Coordinator', line: 'Program Coordinator' },
    { code: 'RAD', name: 'Religious Affairs Department', head: 'Mawlana Abdul Karim', title: 'Religious Affairs Coordinator', line: 'Program Coordinator' },
    { code: 'SCD', name: 'Social and Cultural Development Department', head: 'Rokeya Begum', title: 'Social and Cultural Development Coordinator', line: 'Program Coordinator' }
  ],

  // Who holds each approval role (printed on forms and shown in the org chart)
  people: {
    'Management': 'Afzalur Rahman', 'Operation Coordinator': 'Hasan Mahmud', 'Program Coordinator': 'Rafiqul Islam',
    'Information Management Coordinator': 'Sharmin Akter', 'Coordinator / Asst. Coordinator': 'Nusrat Jahan', 'Social and Cultural Development Coordinator': 'Rokeya Begum',
    'Finance Manager': 'Farhana Yasmin', 'HR Manager': 'Farhana Yasmin', 'HQ Approval': 'TDV Headquarter, Ankara', 'RRRC / CiC': 'RRRC / Camp-in-Charge office'
  },

  org: {
    top: 'Management',
    middle: 'Information Management Coordinator',
    branches: [
      { title: 'Operation Coordinator', units: ['Welfare Coordinator', 'Civil Engineer', 'Purchase & Procurement', 'Ramadan & Qurban', 'Human Resource', 'Emergency (flood, cyclone)', 'Office administrative work'] },
      { title: 'Program Coordinator', units: ['Education Coordinator', 'Social and Cultural Development Department', 'Religious Affairs Coordinator', 'Interview', 'CBIU / IIUC Scholarship', 'Yetim (orphan) Program', 'Soap Training Center'] }
    ]
  },

  // Requisition forms: one template per department, chains copied from the client's Word forms
  reqTemplates: {
    Construction: { dept: 'CND', requester: 'Civil Engineer', steps: [['Controlled by', 'Operation Coordinator'], ['Approved by', 'Management']] },
    Welfare: { dept: 'WFD', requester: 'Welfare Coordinator', steps: [['Controlled by', 'Operation Coordinator'], ['Approved by', 'Management']] },
    Religious: { dept: 'RAD', requester: 'Religious Affairs Coordinator', steps: [['Controlled by', 'Program Coordinator'], ['Approved by', 'Management']] },
    Education: { dept: 'EDU', requester: 'Headteacher', steps: [['Checked by', 'Coordinator / Asst. Coordinator'], ['Controlled by', 'Program Coordinator'], ['Approved by', 'Management']] },
    'Social and Cultural Development': { dept: 'SCD', requester: 'Supervisor', steps: [['Checked by', 'Social and Cultural Development Coordinator'], ['Controlled by', 'Program Coordinator'], ['Approved by', 'Management']] }
  },

  requisitions: [
    { id: 'REQ-2026-0041', cat: 'Education', date: '2026-11-06', subject: 'Teaching materials for Learning Centre 3', reason: 'The new term starts on 1 December. Students of Learning Centre 3 have no exercise books or pencils left after the annual exam.', requester: 'Abdul Hamid', reqTitle: 'Headteacher', school: 'TDV Learning Centre 3, Camp 8E', project: 'PRJ-2026-033', apr: 'APR-1190', items: [{ p: 'Exercise book (100 pages)', q: '1,850 pcs', r: 'One per student' }, { p: 'Pencil box set', q: '1,850 sets', r: '' }, { p: 'Whiteboard marker', q: '120 pcs', r: 'Assorted colours' }] },
    { id: 'REQ-2026-0040', cat: 'Construction', date: '2026-11-04', subject: 'Repair materials for Camp 15 mosque roof', reason: 'The roof was damaged in the October storm. RRRC permission is already received (TDF-RAD-20241124-001).', requester: 'Engr. Tariqul Alam', reqTitle: 'Civil Engineer', project: 'PRJ-2026-047', apr: 'APR-1189', items: [{ p: 'CI sheet (0.36 mm)', q: '180 pcs', r: '' }, { p: 'Cement (50 kg bag)', q: '60 bags', r: 'Portland' }, { p: 'MS rod 12 mm', q: '0.8 ton', r: '' }] },
    { id: 'REQ-2026-0038', cat: 'Religious', date: '2026-10-28', subject: 'Holy Qur\'an and prayer mats for 12 mosques', reason: 'Replacement for worn copies in camp mosques supported by TDV.', requester: 'Mawlana Abdul Karim', reqTitle: 'Religious Affairs Coordinator', project: 'PRJ-2026-047', apr: 'APR-1186', items: [{ p: 'Holy Qur\'an (Arabic, large print)', q: '240 pcs', r: '20 per mosque' }, { p: 'Prayer mat', q: '360 pcs', r: '30 per mosque' }] },
    { id: 'REQ-2026-0036', cat: 'Welfare', date: '2026-10-25', subject: 'Blankets for widows and elders (host community)', reason: 'Winter support list prepared with the Union Parishad; 400 households are not covered by the camp distribution.', requester: 'Shahadat Hossain', reqTitle: 'Welfare Coordinator', project: 'PRJ-2026-038', apr: 'APR-1185', items: [{ p: 'Blanket (double)', q: '400 pcs', r: 'From Ukhiya warehouse stock' }] },
    { id: 'REQ-2026-0033', cat: 'Social and Cultural Development', date: '2026-10-20', subject: 'Raw materials for Soap Training Center batch 4', reason: 'Batch 4 has 24 trainees from 6 November.', requester: 'Jesmin Ara', reqTitle: 'Supervisor, Soap Training Center', project: 'PRJ-2026-049', apr: 'APR-1184', items: [{ p: 'Caustic soda', q: '50 kg', r: '' }, { p: 'Coconut oil', q: '120 litre', r: '' }, { p: 'Soap moulds', q: '24 pcs', r: 'One per trainee' }] }
  ],

  receipts: [
    { id: 'F250-2026-0112', date: '2026-11-08', project: 'PRJ-2026-052', items: [{ d: 'RRRC İmam Maaşı - Ekim 2026 (Imam honorarium, October 2026)', q: 1, u: 'Pc', p: 20000 }], org: 'RRRC Office', name: 'Abdul Kader', phone: '+880 1811-000000', addr: 'Motel Road, Cox\'s Bazar', staff1: 'Mawlana Abdul Karim', staff2: 'Afzalur Rahman', recurring: true, status: 'Signed' },
    { id: 'F250-2026-0109', date: '2026-11-05', project: 'PRJ-2026-014', items: [{ d: 'Day labour, loading 3,000 food baskets', q: 12, u: 'Pc', p: 900 }, { d: 'Drinking water for volunteers', q: 60, u: 'Lt', p: 25 }], org: '-', name: 'Nur Mohammad', phone: '+880 1555-000000', addr: 'Balukhali, Ukhiya', staff1: 'Tanvir Ahmed', staff2: 'Rafiqul Islam', recurring: false, status: 'Posted' },
    { id: 'F250-2026-0104', date: '2026-10-31', project: 'PRJ-2026-049', items: [{ d: 'Coconut oil (local market, no invoice)', q: 40, u: 'Lt', p: 260 }], org: 'Kutupalong Bazar', name: 'Jamal Uddin', phone: '+880 1666-000000', addr: 'Kutupalong, Ukhiya', staff1: 'Rokeya Begum', staff2: 'Hasan Mahmud', recurring: false, status: 'Posted' }
  ],

  // Official document register (from TDF_REFERENCE.xlsx and TDF_REFERENCE - FINANCE.xlsx)
  register: [
    // Real rows from the client's 2026 TDF reference list (serial runs across all departments)
    { kind: 'Official', type: 'Orphan Project', particular: 'Annual Stationery Support Program for Orphans 2026', dept: 'RAD', date: '2026-01-19', ref: 'TDF-RAD-20260119-040', about: ['Project', 'PRJ-2026-101'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-01-19', 'Submitted to Coordination Office'], ['2026-01-21', 'Received by RRRC'], ['2026-02-02', 'Approved by RRRC'], ['2026-03-19', 'Project Implemented']] },
    { kind: 'Official', type: 'Religious Affairs', particular: 'Project Proposal for Eid Dress Distribution', dept: 'RAD', date: '2026-01-22', ref: 'TDF-RAD-20260122-041', about: ['Project', 'PRJ-2026-102'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-01-22', 'Submitted to Coordination Office'], ['2026-01-24', 'Received by RRRC'], ['2026-02-05', 'Approved by RRRC'], ['2026-03-22', 'Project Implemented']] },
    { kind: 'Official', type: 'Ramadan Project', particular: 'Ramadan Cultural and Counseling Program for FDMN 2026', dept: 'RAD', date: '2026-01-28', ref: 'TDF-RAD-20260128-042', about: ['Project', 'PRJ-2026-103'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-01-28', 'Submitted to Coordination Office'], ['2026-01-30', 'Received by RRRC'], ['2026-02-11', 'Approved by RRRC'], ['2026-03-28', 'Project Implemented']] },
    { kind: 'Official', type: 'Monthly Report', particular: 'TDF Bangladesh Coordination Office Monthly Report- December 2025', dept: 'BCO', date: '2026-01-29', ref: 'TDF-BCO-20260129-043', status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-01-29', 'Submitted to Coordination Office'], ['2026-01-31', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'Ramadan Project', particular: 'Ramadan Food Package Distribution', dept: 'WFD', date: '2026-02-02', ref: 'TDF-WFD-20260202-044', status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-02-02', 'Submitted to Coordination Office'], ['2026-02-04', 'Received by RRRC'], ['2026-02-16', 'Approved by RRRC'], ['2026-04-02', 'Project Implemented']] },
    { kind: 'Official', type: 'Soap Workshop', particular: 'Liquid Soap Packages Distribution', dept: 'WFD', date: '2026-02-02', ref: 'TDF-WFD-20260202-045', about: ['Project', 'PRJ-2026-104'], status: 'Approved by RRRC', ext: '', hq: '', link: '', history: [['2026-02-02', 'Submitted to Coordination Office'], ['2026-02-04', 'Received by RRRC'], ['2026-02-16', 'Approved by RRRC']] },
    { kind: 'Official', type: 'Multipurpose Center Project', particular: 'Project Proposal for Training Material Procurement for Multipurpose Training Center (6-Month)', dept: 'SCD', date: '2026-04-01', ref: 'TDF-MPC-20260401-046', about: ['Project', 'PRJ-2026-105'], status: 'Submitted to Coordination Office', ext: '', hq: '', link: '', history: [['2026-04-01', 'Submitted to Coordination Office']] },
    { kind: 'Official', type: 'Multipurpose Center Project', particular: 'Permission for Approval to Construct a Movable-Structure Multipurpose Training Center in Camp 16', dept: 'SCD', date: '2026-04-06', ref: 'TDF-MPC-20260406-047', about: ['Project', 'PRJ-2026-106'], status: 'Approved by RRRC', ext: '', hq: '', link: '', history: [['2026-04-06', 'Submitted to Coordination Office'], ['2026-04-08', 'Received by RRRC'], ['2026-04-20', 'Approved by RRRC']] },
    { kind: 'Official', type: 'Religious Affairs', particular: 'Solar and Education Support for Two Female Madrasah', dept: 'RAD', date: '2026-04-15', ref: 'TDF-RAD-20260415-048', about: ['Project', 'PRJ-2026-107'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-04-15', 'Submitted to Coordination Office'], ['2026-04-17', 'Received by RRRC'], ['2026-04-29', 'Approved by RRRC'], ['2026-06-13', 'Project Implemented']] },
    { kind: 'Official', type: 'Monthly Report', particular: 'TDF Bangladesh Coordination Office Monthly Report- January, February, and March 2026', dept: 'BCO', date: '2026-04-21', ref: 'TDF-BCO-20260421-049', status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-04-21', 'Submitted to Coordination Office'], ['2026-04-23', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'Mosque Project', particular: 'New Mosque Construction at Camp 05 & 17', dept: 'RAD', date: '2026-04-27', ref: 'TDF-RAD-20260427-050', about: ['Project', 'PRJ-2026-108'], status: 'Approved by RRRC', ext: '', hq: '', link: '', history: [['2026-04-27', 'Submitted to Coordination Office'], ['2026-04-29', 'Received by RRRC'], ['2026-05-11', 'Approved by RRRC']] },
    { kind: 'Official', type: 'Ramadan Project', particular: 'Ramadan Iftar Package Distribution', dept: 'WFD', date: '2026-02-02', ref: 'TDF-WFD-20260202-051', about: ['Project', 'PRJ-2026-109'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-02-02', 'Submitted to Coordination Office'], ['2026-02-04', 'Received by RRRC'], ['2026-02-16', 'Approved by RRRC'], ['2026-04-02', 'Project Implemented']] },
    { kind: 'Official', type: 'Qurban Project', particular: 'Application for Qurbani Meat Distribution Program in Camp 19', dept: 'WFD', date: '2026-04-28', ref: 'TDF-WFD-20260428-052', about: ['Project', 'PRJ-2026-027'], status: 'Project Implemented', ext: '', hq: '', link: '', history: [['2026-04-28', 'Submitted to Coordination Office'], ['2026-04-30', 'Received by RRRC'], ['2026-05-12', 'Approved by RRRC'], ['2026-06-26', 'Project Implemented']] },
    { kind: 'Official', type: 'Religious Affairs', particular: 'Seeking Permission to Recruit Community Mobilization Volunteers from Rohingya FDMN Imams Across All Camps', dept: 'RAD', date: '2026-04-30', ref: 'TDF-RAD-20260430-053', status: 'Approved by RRRC', ext: '', hq: '', link: '', history: [['2026-04-30', 'Submitted to Coordination Office'], ['2026-05-02', 'Received by RRRC'], ['2026-05-14', 'Approved by RRRC']] },
    { kind: 'Official', type: 'Camp Office Project', particular: 'Boundary Installation and Warehouse Shed Construction in Camp Office at Camp 17', dept: 'WFD', date: '2026-05-24', ref: 'TDF-WFD-20260524-054', about: ['Project', 'PRJ-2026-110'], status: 'Approved by CiC', ext: '', hq: '', link: '', history: [['2026-05-24', 'Submitted to Coordination Office'], ['2026-05-26', 'Received by CiC'], ['2026-06-07', 'Approved by CiC']] },
    { kind: 'Official', type: 'Cox\'s Bazar Office Project', particular: 'TDV Umbrella Distribution Project 2026', dept: 'WFD', date: '2026-07-02', ref: 'TDF-WFD-20260702-055', about: ['Project', 'PRJ-2026-111'], status: 'Received by RRRC', ext: '', hq: '', link: '', history: [['2026-07-02', 'Submitted to Coordination Office'], ['2026-07-04', 'Received by RRRC']] },
    { kind: 'Official', type: 'Multipurpose Center Project', particular: 'Request for Permission to Use the Multipurpose Center for Multiple Humanitarian Activities in Camp 16', dept: 'SCD', date: '2026-07-05', ref: 'TDF-MPC-20260705-056', about: ['Project', 'PRJ-2026-112'], status: 'Received by CiC', ext: '', hq: '', link: '', history: [['2026-07-05', 'Submitted to Coordination Office'], ['2026-07-07', 'Received by CiC']] },
    { kind: 'Official', type: 'Monthly Report', particular: 'TDF Bangladesh Coordination Office Monthly Report- April, May, and June 2026', dept: 'BCO', date: '2026-07-14', ref: 'TDF-BCO-20260714-057', status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-07-14', 'Submitted to Coordination Office'], ['2026-07-16', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'University Scholarship', particular: 'Request for Permission to Conduct Higher Education Courses at TDF Facilities in Camps 5 and 17', dept: 'EDU', date: '2026-08-12', ref: 'TDF-EDU-20260812-058', about: ['Project', 'PRJ-2026-113'], status: 'Submitted to Coordination Office', ext: '', hq: '', link: '', history: [['2026-08-12', 'Submitted to Coordination Office']] },
    { kind: 'Official', type: 'Shelter Project', particular: 'TDV Annual Shelter and WASH Repair, Maintenance and Management Project 2026–2027', dept: 'WFD', date: '2026-08-20', ref: 'TDF-WFD-20260820-059', about: ['Project', 'PRJ-2026-114'], status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-08-20', 'Submitted to Coordination Office'], ['2026-08-22', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'Playground Project', particular: 'Children Playground Project at TDV Schools', dept: 'WFD', date: '2026-08-24', ref: 'TDF-WFD-20260824-060', about: ['Project', 'PRJ-2026-115'], status: 'Submitted to Coordination Office', ext: '', hq: '', link: '', history: [['2026-08-24', 'Submitted to Coordination Office']] },
    { kind: 'Official', type: 'Orphan Project', particular: 'Annual Stationery Support Project for Orphans 2027', dept: 'RAD', date: '2026-09-01', ref: 'TDF-RAD-20260901-061', status: 'Submitted to Coordination Office', ext: '', hq: '', link: '', history: [['2026-09-01', 'Submitted to Coordination Office']] },
    { kind: 'Official', type: 'Cox\'s Bazar Office Project', particular: 'TUTANAK REGARDING VEHICLE TECHNICAL PROBLEMS AND RENTAL AGREEMENT DISCONTINUATION', dept: 'BCO', date: '2026-09-28', ref: 'TDF-BCO-20260928-062', status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-09-28', 'Submitted to Coordination Office'], ['2026-09-30', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'Ablution Facility Project', particular: 'TDF Ablution Stand Renovation Project 2026', dept: 'RAD', date: '2026-10-13', ref: 'TDF-RAD-20261013-064', about: ['Project', 'PRJ-2026-116'], status: 'Received by CiC', ext: '', hq: '', link: '', history: [['2026-10-13', 'Submitted to Coordination Office'], ['2026-10-15', 'Received by CiC']] },
    { kind: 'Official', type: 'Camp Office Project', particular: 'Lunch for TDV Rohingya Volunteers and Camp Staff', dept: 'WFD', date: '2026-10-18', ref: 'TDF-WFD-20261018-065', about: ['Project', 'PRJ-2026-117'], status: 'Approved by Headquarter', ext: '', hq: '', link: '', history: [['2026-10-18', 'Submitted to Coordination Office'], ['2026-10-20', 'Sent to Headquarter'], ['2026-11-01', 'Approved by Headquarter']] },
    { kind: 'Official', type: 'Monthly Report', particular: 'TDF Bangladesh Coordination Office Monthly Report- September 2026', dept: 'BCO', date: '2026-10-19', ref: 'TDF-BCO-20261019-068', status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-10-19', 'Submitted to Coordination Office'], ['2026-10-21', 'Sent to Headquarter']] },
    { kind: 'Official', type: 'Mosque Project', particular: 'Narshingdi Camii Projesi', dept: 'RAD', date: '2026-10-28', ref: 'TDF-RAD-20261028-069', status: 'Received by RRRC', ext: '', hq: '', link: '', history: [['2026-10-28', 'Submitted to Coordination Office'], ['2026-10-30', 'Received by RRRC']] },
    { kind: 'Official', particular: 'Permission for Repair of Mosques and Madrasah', dept: 'RAD', date: '2024-11-24', ref: 'TDF-RAD-20241124-001', about: ['Project', 'PRJ-2026-047'], status: 'Approved by RRRC', ext: 'RRRC/CXB/2024/1187', hq: '', link: 'PCR-RAD-2024-07.pdf', history: [['2024-11-24', 'Submitted to Coordination Office'], ['2024-11-26', 'Received by RRRC'], ['2024-12-09', 'Approved by RRRC']] },
    { kind: 'Official', particular: 'Permission for Learning Centre 3 repairs', dept: 'EDU', date: '2026-11-03', ref: 'TDF-EDU-20261103-070', about: ['Project', 'PRJ-2026-033'], status: 'Received by CiC', ext: 'CiC-8E/2026/412', hq: '', link: '', history: [['2026-11-03', 'Submitted to Coordination Office'], ['2026-11-04', 'Received by CiC']] },
    { kind: 'Official', particular: 'Ramadan 2027 project proposal', dept: 'BCO', date: '2026-11-05', ref: 'TDF-BCO-20261105-071', about: ['Program', 'PRG-01'], status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-11-05', 'Submitted to Coordination Office'], ['2026-11-06', 'Sent to Headquarter']] },
    { kind: 'Finance', particular: 'Advance Request for Monthly Regular Expenses (November 2026)', dept: 'WFD', date: '2026-10-23', ref: 'BD-WFD-20261023-001', about: ['Advance', 'ADV-2026-009'], status: 'Approved by Headquarter', ext: '', hq: 'TDV-MLY-2026-5521', link: 'ADV-WFD-OCT.pdf', history: [['2026-10-23', 'Submitted to Coordination Office'], ['2026-10-24', 'Sent to Headquarter'], ['2026-10-30', 'Approved by Headquarter']] },
    { kind: 'Finance', particular: 'Purchase approval request - PR-0449: Rice and lentils for food baskets (lot 2)', dept: 'WFD', date: '2026-10-24', ref: 'BD-WFD-20261024-002', about: ['Project', 'PRJ-2026-014'], status: 'Sent to Headquarter', ext: '', hq: '', link: 'PR-0449.pdf', history: [['2026-10-24', 'Submitted to Coordination Office'], ['2026-10-24', 'Sent to Headquarter']] },
    { kind: 'Finance', particular: 'Advance Request for Monthly Regular Expenses (December 2026)', dept: 'WFD', date: '2026-11-05', ref: 'BD-WFD-20261105-002', about: ['Advance', 'ADV-2026-011'], status: 'Sent to Headquarter', ext: '', hq: '', link: '', history: [['2026-11-05', 'Submitted to Coordination Office'], ['2026-11-06', 'Sent to Headquarter']] },
    { kind: 'Finance', particular: 'Advance Request for Monthly Regular Expenses (November 2026)', dept: 'EDU', date: '2026-10-12', ref: 'BD-EDU-20261012-001', about: ['Advance', 'ADV-2026-008'], status: 'Not Approved', ext: '', hq: 'TDV-MLY-2026-5390', link: '', history: [['2026-10-12', 'Submitted to Coordination Office'], ['2026-10-13', 'Sent to Headquarter'], ['2026-10-21', 'Not Approved']] }
  ],

  // Monthly advance requests to HQ (TDF REFERENCE - FINANCE)
  // Cash book: money in (HQ advances split by project, other income) and money out typed in by Finance.
  // Form 250 receipts, fuel and posted payroll are added to the cash book by the system.
  cash: [
    { id: 'CB-011', dir: 'out', date: '2026-11-07', project: 'PRJ-2026-038', amount: 28000, kind: 'Spending', payee: 'Cox Movers', line: 'Transport & logistics', note: 'Truck hire Camp 26 · Cash', by: 'Farhana Yasmin' },
    { id: 'CB-010', dir: 'out', date: '2026-11-06', project: 'PRJ-2026-047', amount: 310000, kind: 'Spending', payee: 'Teknaf Builders', line: 'Contingency', note: 'Roof beams and materials · Bank transfer', by: 'Farhana Yasmin' },
    { id: 'CB-009', dir: 'out', date: '2026-11-05', project: 'PRJ-2026-038', amount: 185000, kind: 'Spending', payee: 'Karnaphuli Traders', line: 'Food items', note: 'Blankets and kits, balance · Cheque', by: 'Farhana Yasmin' },
    { id: 'CB-008', dir: 'out', date: '2026-11-04', project: 'PRJ-2026-014', amount: 420000, kind: 'Spending', payee: 'Bay Agro Traders', line: 'Food items', note: 'Rice and lentils, lot 2 part payment · Bank transfer', by: 'Farhana Yasmin' },
    { id: 'CB-007', dir: 'out', date: '2026-10-30', project: '', amount: 210000, kind: 'Spending', payee: 'Hill View Properties', line: '', note: 'Office rent November · Bank transfer', by: 'Farhana Yasmin' },
    { id: 'CB-014', dir: 'in', date: '2026-10-15', project: 'PRJ-2026-021', amount: 350000, kind: 'HQ advance', ref: 'HQ project fund TRF-26-1088', note: 'Tube-well repairs', by: 'Farhana Yasmin' },
    { id: 'CB-013', dir: 'in', date: '2026-10-12', project: 'PRJ-2026-033', amount: 280000, kind: 'HQ advance', ref: 'HQ project fund TRF-26-1081', note: 'Learning centre running costs', by: 'Farhana Yasmin' },
    { id: 'CB-012', dir: 'in', date: '2026-10-10', project: 'PRJ-2026-049', amount: 150000, kind: 'HQ advance', ref: 'HQ project fund TRF-26-1079', note: 'Soap training materials', by: 'Farhana Yasmin' },
    { id: 'CB-006', dir: 'in', date: '2026-11-03', project: 'PRJ-2026-052', amount: 240000, kind: 'HQ advance', ref: 'HQ transfer TRF-26-1140', note: 'Imam honorarium Nov-Dec', by: 'Farhana Yasmin' },
    { id: 'CB-005', dir: 'in', date: '2026-11-02', project: 'PRJ-2026-047', amount: 1200000, kind: 'HQ advance', ref: 'HQ project fund TRF-26-1131', note: 'Repair works, first part', by: 'Farhana Yasmin' },
    { id: 'CB-004', dir: 'in', date: '2026-10-28', project: '', amount: 300000, kind: 'HQ advance', adv: 'ADV-2026-009', ref: 'HQ transfer TRF-26-1102', note: 'November 2026 (office rent and running costs)', by: 'Farhana Yasmin' },
    { id: 'CB-003', dir: 'in', date: '2026-10-28', project: 'PRJ-2026-038', amount: 600000, kind: 'HQ advance', adv: 'ADV-2026-009', ref: 'HQ transfer TRF-26-1102', note: 'November 2026', by: 'Farhana Yasmin' },
    { id: 'CB-002', dir: 'in', date: '2026-10-28', project: 'PRJ-2026-014', amount: 950000, kind: 'HQ advance', adv: 'ADV-2026-009', ref: 'HQ transfer TRF-26-1102', note: 'November 2026', by: 'Farhana Yasmin' },
    { id: 'CB-001', dir: 'in', date: '2026-10-01', project: '', amount: 2400000, kind: 'Other income', ref: 'Balance brought forward', note: 'Bank and cash on 1 October 2026', by: 'Farhana Yasmin' }
  ],

  advances: [
    { id: 'ADV-2026-013', dept: 'EDU', month: '2027-01', months: ['2027-01', '2027-02', '2027-03'], date: '2026-11-08', lines: [['Scholarship payments (40 students, 3 months)', 1800000], ['Learning centre teacher honorarium', 540000], ['Bank charges', 9000]], apr: 'APR-1199', reg: '', received: 0, other: 0 },
    { id: 'ADV-2026-012', dept: 'RAD', month: '2026-12', date: '2026-11-07', lines: [['Imam and muezzin honorarium (12 persons)', 240000], ['Mosque cleaning and utilities', 45000], ['Field transport', 35000]], apr: 'APR-1194', reg: '', received: 0, other: 0 },
    { id: 'ADV-2026-011', dept: 'WFD', month: '2026-12', date: '2026-11-05', lines: [['Staff salaries', 1180000], ['Office rent and utilities', 210000], ['Field transport', 260000], ['Programme running costs', 270000]], apr: 'APR-1191', reg: 'BD-WFD-20261105-002', received: 0, other: 0 },
    { id: 'ADV-2026-009', dept: 'WFD', month: '2026-11', date: '2026-10-23', lines: [['Staff salaries', 1150000], ['Office rent and utilities', 210000], ['Field transport', 220000], ['Programme running costs', 270000]], apr: 'APR-1158', reg: 'BD-WFD-20261023-001', received: 1850000, other: 1240000 },
    { id: 'ADV-2026-008', dept: 'EDU', month: '2026-11', date: '2026-10-12', lines: [['Scholarship payments (40 students)', 2400000], ['Bank charges', 15000]], apr: 'APR-1154', reg: 'BD-EDU-20261012-001', received: 0, other: 0 }
  ],

  // Close-out packs (feedback list of the project PPF)
  closeouts: [
    { project: 'PRJ-2026-038', stage: 'Distribution Camp 13', delivered: '2026-11-04', paid: '2026-10-20', items: { ack: false, pcr: false, fin: false, inv: true, media: true, benlist: true } },
    { project: 'PRJ-2026-014', stage: 'Distribution round 2 (Camp 8E)', delivered: '2026-10-26', paid: '2026-10-01', items: { ack: true, pcr: false, fin: false, inv: true, media: true, benlist: true } },
    { project: 'PRJ-2026-047', stage: 'Repair works', delivered: '2027-02-28', paid: '2026-09-05', items: { ack: true, pcr: false, fin: false, inv: false, media: false, benlist: false } },
    { project: 'PRJ-2026-027', stage: 'Whole project', delivered: '2026-07-15', paid: '2026-05-25', items: { ack: true, pcr: true, fin: true, inv: true, media: true, benlist: true }, submitted: '2026-07-28' }
  ]
};
