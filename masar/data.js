/* The example degree is made up for the demo. It is shaped like a typical 120-credit
   Management Information Systems bachelor's, but it is not any real university's study plan. */
(function (root) {
'use strict';
const ALL = ['Fall', 'Spring', 'Summer'], FS = ['Fall', 'Spring'], F = ['Fall'], S = ['Spring'];
const c = (code, name, group, pre, offered, cr = 3) => ({ code, name, cr, group, pre, offered });

root.MASAR_EXAMPLE = {
  name: 'Example MIS degree',
  totalCredits: 120,
  groups: [
    { id: 'uni', name: 'University requirements', type: 'all' },
    { id: 'col', name: 'Business core', type: 'all' },
    { id: 'mis', name: 'MIS major', type: 'all' },
    { id: 'elec', name: 'MIS electives', type: 'pick', credits: 12 },
    { id: 'free', name: 'Free electives', type: 'free', credits: 12 },
  ],
  courses: [
    c('ENG 101', 'English Composition I', 'uni', '', ALL),
    c('ENG 102', 'English Composition II', 'uni', 'ENG 101', ALL),
    c('ARB 101', 'Arabic Language Skills', 'uni', '', ALL),
    c('ISL 101', 'Islamic Culture', 'uni', '', ALL),
    c('UAE 101', 'UAE Society', 'uni', '', ALL),
    c('COM 101', 'Communication Skills', 'uni', 'ENG 101', ALL),
    c('SCI 101', 'Science and Society', 'uni', '', ALL),
    c('INN 201', 'Innovation and Entrepreneurship', 'uni', '30 credits', FS),

    c('MTH 101', 'Business Mathematics', 'col', '', ALL),
    c('STA 201', 'Business Statistics', 'col', 'MTH 101', ALL),
    c('ACC 101', 'Principles of Accounting I', 'col', '', FS),
    c('ACC 102', 'Principles of Accounting II', 'col', 'ACC 101', FS),
    c('ECO 101', 'Microeconomics', 'col', '', ALL),
    c('ECO 102', 'Macroeconomics', 'col', 'ECO 101', FS),
    c('MGT 101', 'Principles of Management', 'col', '', ALL),
    c('MKT 201', 'Principles of Marketing', 'col', 'MGT 101', FS),
    c('FIN 201', 'Financial Management', 'col', 'ACC 102 and STA 201', FS),

    c('MIS 101', 'Introduction to Information Systems', 'mis', '', FS),
    c('CS 110', 'Programming I', 'mis', 'MTH 101', FS),
    c('CS 120', 'Programming II', 'mis', 'CS 110', FS),
    c('MIS 210', 'Systems Analysis and Design', 'mis', 'MIS 101', FS),
    c('MIS 220', 'Database Systems', 'mis', 'CS 110 and MIS 101', FS),
    c('MIS 230', 'Networks and Telecommunications', 'mis', 'MIS 101', F),
    c('MIS 310', 'Web Application Development', 'mis', 'CS 120 and MIS 220', FS),
    c('MIS 320', 'Advanced Databases', 'mis', 'MIS 220', S),
    c('MIS 330', 'Business Analytics', 'mis', 'MIS 220 and STA 201', FS),
    c('MIS 340', 'IT Project Management', 'mis', 'MIS 210', FS),
    c('MIS 350', 'Information Security', 'mis', 'MIS 230', S),
    c('MIS 360', 'Enterprise Systems', 'mis', 'MIS 210 and ACC 101', S),
    c('MIS 410', 'Information Systems Strategy', 'mis', 'MIS 340 and 90 credits', F),
    c('MIS 490', 'Internship', 'mis', 'MIS 210 and 90 credits', ALL),
    c('MIS 499', 'Capstone Project', 'mis', 'MIS 310 and MIS 340 and 96 credits', FS),

    c('MIS 371', 'Data Visualisation', 'elec', 'MIS 330', FS),
    c('MIS 372', 'E-Commerce', 'elec', 'MIS 101 and MKT 201', FS),
    c('MIS 373', 'Cloud Computing', 'elec', 'MIS 230', S),
    c('MIS 374', 'Mobile App Development', 'elec', 'CS 120', F),
    c('MIS 375', 'Machine Learning for Business', 'elec', 'MIS 330 and CS 120', S),
    c('MIS 376', 'Digital Transformation', 'elec', 'MIS 101', F),
    c('MIS 377', 'ERP Lab', 'elec', 'MIS 360', F),
    c('MIS 378', 'Social Media Analytics', 'elec', 'MIS 330 or MKT 201', FS),
    c('MIS 379', 'Decision Support Systems', 'elec', 'MIS 330', S),
    c('MIS 380', 'Quality Management', 'elec', 'MGT 101 and STA 201', FS),
  ],
};

/* Made-up class times for the example degree, written the way a registration page lists them,
   so the timetable planner has something to work on. Two sections for most courses, one for a few. */
root.MASAR_EXAMPLE_TIMES = function () {
  const slots = [
    ['Mon Wed', '8:00 AM - 9:15 AM'], ['Mon Wed', '9:30 AM - 10:45 AM'], ['Mon Wed', '11:00 AM - 12:15 PM'], ['Mon Wed', '12:30 PM - 1:45 PM'], ['Mon Wed', '2:00 PM - 3:15 PM'],
    ['Tue Thu', '8:00 AM - 9:15 AM'], ['Tue Thu', '9:30 AM - 10:45 AM'], ['Tue Thu', '11:00 AM - 12:15 PM'], ['Tue Thu', '12:30 PM - 1:45 PM'], ['Tue Thu', '2:00 PM - 3:15 PM'],
    ['Mon', '5:00 PM - 7:45 PM'], ['Fri', '9:00 AM - 11:45 AM'],
  ];
  const hash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };
  // a few fixed on purpose so the example has a real clash: every section of MIS 340 meets with MIS 220 or MIS 360
  const fixed = { 'MIS 220': [2], 'MIS 340': [2, 7], 'MIS 360': [7] };
  const lines = [];
  for (const c of root.MASAR_EXAMPLE.courses) {
    if (fixed[c.code]) { fixed[c.code].forEach((k, n) => lines.push(`${c.code}  ${c.name}  Sec ${n + 1}  ${slots[k][0]}  ${slots[k][1]}`)); continue; }
    const h = hash(c.code), a = h % 12, b = (a + 3 + (h >> 4) % 7) % 12;
    const one = h % 5 === 0;                     // a few courses have a single section
    lines.push(`${c.code}  ${c.name}  Sec 1  ${slots[a][0]}  ${slots[a][1]}`);
    if (!one) lines.push(`${c.code}  ${c.name}  Sec 2  ${slots[b][0]}  ${slots[b][1]}`);
  }
  return lines.join('\n');
};

/* Two made-up students to start from. */
root.MASAR_STUDENTS = {
  sara: {
    label: 'Sara, end of first year',
    start: { season: 'Spring', year: 2027 },
    grades: {
      'ENG 101': 'B+', 'ARB 101': 'A', 'ISL 101': 'A-', 'MIS 101': 'A-', 'MTH 101': 'B', 'CS 110': 'B+',
      'MGT 101': 'A-', 'ENG 102': 'B', 'ECO 101': 'B-', 'STA 201': 'F', 'ACC 101': 'C+', 'COM 101': 'A',
      'CS 120': 'IP', 'MIS 210': 'IP', 'ACC 102': 'IP', 'ECO 102': 'IP', 'UAE 101': 'IP',
    },
    picks: {},
  },
  fresh: {
    label: 'New student',
    start: { season: 'Fall', year: 2027 },
    grades: {},
    picks: {},
  },
};
})(typeof window !== 'undefined' ? window : globalThis);
