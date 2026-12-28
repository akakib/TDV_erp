/* TDV ERP - clickable UI prototype (Admin & Moderator). Plain JS, hash routing, demo data in localStorage. */
(function () {
  'use strict';

  // ---------- State ----------
  var STORE = 'tdv_proto_state_v57', ROLE = 'tdv_proto_role';
  var S = load();
  var role = safeGet(ROLE);
  var ui = { tab: {}, filter: {}, dropdown: null };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load() { try { var s = localStorage.getItem(STORE); if (s) return JSON.parse(s); } catch (e) {} return clone(window.SEED); }
  function save() { safeSet(STORE, JSON.stringify(S)); }
  function me() { return S.users[role]; }
  function isAdmin() { return role === 'admin'; }

  // ---------- Helpers ----------
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return '৳ ' + Number(n || 0).toLocaleString('en-IN'); }
  function short(n) { n = Number(n || 0); if (n >= 10000000) return '৳ ' + (n / 10000000).toFixed(2) + ' Cr'; if (n >= 100000) return '৳ ' + (n / 100000).toFixed(1) + ' L'; return money(n); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function date(d) { if (!d || d === '-') return '-'; var x = new Date(d + 'T00:00:00'); return isNaN(x) ? d : x.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); }
  function initials(n) { return String(n).split(' ').map(function (p) { return p[0]; }).slice(0, 2).join('').toUpperCase(); }
  function today() { return '2026-12-08'; }
  function project(id) { return S.projects.filter(function (p) { return p.id === id; })[0]; }
  function pname(id) { var p = project(id); return p ? p.name : id; }
  function nextId(prefix, list, key, pad) { var max = 0; list.forEach(function (x) { var m = String(x[key || 'id']).match(/(\d+)$/); if (m) max = Math.max(max, +m[1]); }); return prefix + String(max + 1).padStart(pad || 4, '0'); }

  var BADGE = {
    ok: ['Completed', 'Approved', 'Posted', 'Signed', 'Converted', 'Active', 'Present', 'Operational', 'Done', 'Final', 'Paid', 'Available', 'In use', 'Submitted'],
    warn: ['Pending', 'Deferred', 'Under review', 'Pending approval', 'Late', 'Delayed', 'On leave', 'Returned', 'Needs repair', 'Under review', 'Maintenance', 'Medium', 'Review', 'Under repair', 'Assigned'],
    bad: ['Rejected', 'Absent', 'Blacklisted', 'High', 'Disabled', 'Emergency', 'Expired'],
    info: ['Ongoing', 'In progress', 'Scheduled', 'In field', 'Planned', 'Deadline'],
    violet: ['Draft', 'On hold', 'Notice', 'Announcement']
  };
  function badge(s) { var c = ''; Object.keys(BADGE).forEach(function (k) { if (BADGE[k].indexOf(s) > -1) c = k; }); return '<span class="badge ' + c + '">' + esc(s) + '</span>'; }
  function barHtml(p, cls) { p = Math.max(0, Math.min(100, p)); return '<div class="bar"><i class="' + (cls || '') + '" style="width:' + p + '%"></i></div>'; }
  function burnCls(p) { return p > 95 ? 'bad' : p > 85 ? 'warn' : ''; }
  function daysTo(d) { return Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 86400000); }

  // ---------- Icons ----------
  var IC = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    kanban: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7v7M12 7v4M16 7v9"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18M7 6h1v4M16.71 13.88l.7.71-2.82 2.82"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    map: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    car: '<path d="M5 17h14M5 17a2 2 0 1 1-4 0v-5l2-5h14l4 5v5a2 2 0 1 1-4 0"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M3 12h18M3 6h18M3 18h18"/>',
    down: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    swap: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    ok: '<path d="M20 6 9 17l-5-5"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    dn: '<path d="m6 9 6 6 6-6"/>',
    trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    org: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3h14v3"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    // the seven project steps, drawn after the client's picture
    fl1: '<path d="M18.5 12V8L13 2.5H6.500a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2H13"/><path d="M13 2.5V8h5.500M8.500 13h5M18.500 15.500v6M15.500 18.500h6"/>',
    fl2: '<rect x="4.500" y="4" width="15" height="17.500" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="currentColor"/><path d="m7.300 10.700 1.100 1.100 2-2.200M13 10.800h3.700M7.300 16.200l1.100 1.100 2-2.200M13 16.300h3.700"/>',
    fl3: '<g fill="currentColor" stroke="none"><circle cx="10.500" cy="7" r="4.500"/><path d="M2.500 20.500c0-4.600 3-7.300 7.500-7.300 1.300 0 2.500.2 3.500.6a6 6 0 0 0-1 6.700z"/><circle cx="18" cy="17.500" r="4.600"/></g><path d="m16 17.600 1.400 1.400 2.600-2.800" stroke="var(--fbg)"/>',
    fl4: '<g fill="currentColor" stroke="none"><path d="M12 2 2.500 7v2h19V7z"/><path d="M4.500 10.300h2.400v6.900H4.500zM8.700 10.300h2.400v6.900H8.700zM12.900 10.300h2.400v6.900h-2.400zM17.100 10.300h2.400v6.900h-2.400zM3.300 18.200h17.400v1.600H3.300zM2 20.400h20V22H2z"/></g><circle cx="12" cy="6" r=".9" fill="var(--fbg)" stroke="none"/>',
    fl5: '<g fill="currentColor" stroke="none"><circle cx="6.200" cy="12" r="5.600"/><circle cx="17.800" cy="12" r="5.600"/></g><path d="m3.900 12.200 1.600 1.600 3-3.400M15.900 10.100l3.800 3.800M19.700 10.100l-3.800 3.800" stroke="var(--fbg)"/>',
    fl6: '<g fill="currentColor" stroke="var(--fbg)" stroke-width="1"><path d="M11.500 5v11.500c0 1.400 2.300 2.500 5.200 2.500s5.300-1.100 5.300-2.500V5z"/><path d="M11.500 8.800c0 1.400 2.300 2.500 5.200 2.500S22 10.200 22 8.800M11.500 12.700c0 1.400 2.300 2.500 5.200 2.500s5.300-1.100 5.300-2.500" fill="none"/><ellipse cx="16.700" cy="5" rx="5.300" ry="2.500"/><path d="M2 11v7.500C2 19.900 4.300 21 7.200 21s5.300-1.100 5.300-2.500V11z"/><path d="M2 14.800c0 1.400 2.300 2.500 5.200 2.500s5.300-1.100 5.300-2.500" fill="none"/><ellipse cx="7.200" cy="11" rx="5.300" ry="2.500"/></g>',
    fl7: '<g fill="currentColor" stroke="none"><path d="M10.200 2.500h1.700v13h-1.700z"/><path d="M11.500 3c2.600-1.300 4.300 1.300 8 .2v6.600c-3.700 1.100-5.400-1.500-8-.2z"/><path d="M3 21.500c.6-2.300 2.300-2.800 3.800-3.300.7-2.300 2.300-3.500 4.300-3.500 2.200 0 3.600 1.300 4.300 3.300 2 .3 4.500.9 5.600 3.500z"/></g>',
    fcal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9.500h18M7.500 13h.01M12 13h.01M16.500 13h.01M7.500 17h.01M12 17h.01M16.500 17h.01"/>',
    fsend: '<path d="M22 2 1.500 10l6.500 3L18 6l-7.500 8.500V21l3.500-4.500 4 2z" fill="currentColor" stroke="none"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    target: '<circle cx="11" cy="13" r="8.500"/><circle cx="11" cy="13" r="4.700"/><circle cx="11" cy="13" r="1"/><path d="m11 13 6-6M17 7V3.500L20 1v3h3l-2.500 3z"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="m8 12.200 2.800 2.800L16 9.500"/>',
    stack: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v4.700c0 1.700 3.600 3 8 3s8-1.300 8-3V5M4 9.700v4.700c0 1.700 3.600 3 8 3s8-1.300 8-3V9.700M4 14.400V19c0 1.700 3.600 3 8 3s8-1.300 8-3v-4.600"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.500 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z"/>',
    uparr: '<path d="M12 20V5M6 11l6-6 6 6"/>',
    rarr: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
  };
  function ic(n, cls) { return '<svg class="svg ' + (cls || '') + '" viewBox="0 0 24 24">' + (IC[n] || '') + '</svg>'; }

  // ---------- Navigation / permissions ----------
  var NAV = [
    { sec: 'Dashboard', icon: 'grid' },
    { id: 'dashboard', label: 'Executive Overview', icon: 'home', roles: 'am' },
    { sec: 'My Workspace', icon: 'check' },
    { id: 'approvals', label: 'My Approvals', icon: 'check', roles: 'am', count: true },
    { id: 'tasks', label: 'My Tasks', icon: 'kanban', roles: 'am', count: 'task' },
    { sec: 'Project Management', icon: 'folder' },
    { id: 'programs', label: 'Departments & Programs', icon: 'layers', roles: 'am' },
    { id: 'projects', label: 'Projects', icon: 'folder', roles: 'am' },
    { id: 'activities', label: 'Activities', icon: 'list', roles: 'am' },
    { id: 'monitoring', label: 'Progress Monitoring', icon: 'chart', roles: 'am' },
    { id: 'distributions', label: 'Distributions', icon: 'box', roles: 'am' },
    { id: 'visits', label: 'Field Visits & Schedule', icon: 'map', roles: 'am' },
    { sec: 'Finance & Procurement', icon: 'coins' },
    { id: 'advances', label: 'Advance Requests', icon: 'coins', roles: 'am' },
    { id: 'receipts', label: 'Cash Receipts', icon: 'wallet', roles: 'am' },
    { id: 'finance', label: 'Accounts & Budgets', icon: 'coins', roles: 'a' },
    { id: 'procurement', label: 'Procurement', icon: 'cart', roles: 'am' },
    { id: 'payroll', label: 'Payroll', icon: 'wallet', roles: 'a', hide: true }, // a tab in Cash Receipts, with its own access
    { sec: 'Logistics & Assets', icon: 'truck' },
    { id: 'requisitions', label: 'Requisitions', icon: 'list', roles: 'am', count: 'req' },
    { id: 'suppliers', label: 'Suppliers', icon: 'truck', roles: 'am' },
    { id: 'inventory', label: 'Stores & Stock', icon: 'box', roles: 'am' },
    { id: 'assets', label: 'Vehicles & Assets', icon: 'car', roles: 'am' },
    { sec: 'Document Management', icon: 'file' },
    { id: 'register', label: 'Document Register', icon: 'shield', roles: 'am' },
    { id: 'documents', label: 'Document Library', icon: 'file', roles: 'am' },
    { sec: 'Human Resources', icon: 'users' },
    { id: 'org', label: 'Organisation', icon: 'org', roles: 'am' },
    { id: 'staff', label: 'Staff', icon: 'users', roles: 'am' },
    { id: 'attendance', label: 'Attendance & Leave', icon: 'clock', roles: 'am' },
    { id: 'communication', label: 'Communication', icon: 'mega', roles: 'am' },
    { sec: 'Reports & Analytics', icon: 'chart' },
    { id: 'rmonthly', label: 'Monthly Reports', icon: 'cal', roles: 'am' },
    { id: 'rannual', label: 'Annual Reports', icon: 'file', roles: 'am' },
    { id: 'rproject', label: 'Project Reports', icon: 'folder', roles: 'am' },
    { id: 'rdept', label: 'Departmental Reports', icon: 'layers', roles: 'am' },
    { id: 'rfinance', label: 'Financial Reports', icon: 'coins', roles: 'a' },
    { sec: 'Administration', icon: 'cog', roles: 'a' },
    { id: 'users', label: 'Users & Roles', icon: 'key', roles: 'a' },
    { id: 'workflow', label: 'Approval Workflows', icon: 'list', roles: 'a' },
    { id: 'numbering', label: 'Numbering & Templates', icon: 'print', roles: 'a' },
    { id: 'audit', label: 'Audit Log', icon: 'shield', roles: 'a' },
    { id: 'settings', label: 'Settings', icon: 'cog', roles: 'a' }
  ];
  // Access: None / View / Edit per page. Admin has everything. Others start from a role template,
  // can have per-person changes (custom) and temporary access with an end date.
  var LV = ['none', 'view', 'edit'], LVN = { none: 'None', view: 'View', edit: 'Edit' }, BASES = ['Admin', 'Moderator', 'Finance Manager', 'Staff'];
  function pageKey(id) { return id === 'project' ? 'projects' : id === 'user' ? 'users' : id === 'supplier' ? 'suppliers' : id === 'purchase' ? 'procurement' : id === 'vehicle' ? 'assets' : id; }
  function curUser() { var u = me(); return S.sysUsers.filter(function (x) { return x.email === u.email; })[0] || { base: isAdmin() ? 'Admin' : isFin() ? 'Finance Manager' : 'Moderator', custom: {}, temp: [] }; }
  function tmplLevel(b, id) { if (b === 'Admin') return 'edit'; return (S.roleAccess[b] || {})[id] || 'none'; }
  function tempActive(t) { return t.until >= today(); }
  function ownLevel(u, id) { if (u.base === 'Admin') return 'edit'; return u.custom && u.custom[id] !== undefined ? u.custom[id] : tmplLevel(u.base, id); }
  function accessOf(u, id) {
    id = pageKey(id); if (!NAV.some(function (n) { return n.id === id; })) return 'edit';
    if (id === 'projects' && !allPrj(u)) { var ps = S.projects.map(function (p) { return prjLv(u, p.id); }); return ps.some(function (x) { return x.edit; }) ? 'edit' : ps.some(function (x) { return x.any; }) ? 'view' : 'none'; }
    var b = ownLevel(u, id); if (u.base === 'Admin') return b;
    (u.temp || []).forEach(function (t) { if (t.m === id && tempActive(t) && LV.indexOf(t.level) > LV.indexOf(b)) b = t.level; });
    return b;
  }
  function access(id) { return accessOf(curUser(), id); }
  function canSee(id) { return access(id) !== 'none'; }
  // ---------- Project access: per project and per tab ----------
  // Admin, Moderator and Finance Manager see every project (at their Projects level). Staff see only:
  // projects they manage (Edit) or are in the team of (View), projects or tabs given to them (u.pacc, may end on a date),
  // and a project whose request waits at their approval step (View, until they decide). Budget is never automatic for Staff.
  var PTABS = [['overview', 'Overview'], ['remarks', 'Remarks'], ['activities', 'Activities'], ['dist', 'Beneficiaries & distribution'], ['docs', 'Documents'], ['ppf', 'Project Proposal Form (PPF)'], ['history', 'Approvals & HQ'], ['closeout', 'Close-out'], ['budget', 'Budget']];
  function ptabName(k) { var t = PTABS.filter(function (x) { return x[0] === k; })[0]; return t ? t[1] : k; }
  function allPrj(u) { return u.base !== 'Staff'; }
  function pgActive(g) { return !g.until || g.until >= today(); }
  function prjLv(u, pid) {
    var p = project(pid), lv = {}, why = [];
    function set(k, l) { if (LV.indexOf(l) > LV.indexOf(lv[k] || 'none')) lv[k] = l; }
    function all(l, noBudget) { PTABS.forEach(function (t) { if (!(noBudget && t[0] === 'budget')) set(t[0], l); }); }
    if (p) {
      if (allPrj(u)) { all(ownLevel(u, 'projects') === 'none' && u.base !== 'Admin' ? 'none' : u.base === 'Admin' ? 'edit' : ownLevel(u, 'projects')); why.push('Role: ' + roleLabel(u)); }
      else {
        if (p.manager === u.name) { all('edit', true); why.push('Project manager'); }
        else if (teamOf(p).some(function (m) { return m.n === u.name; })) { all('view', true); why.push('Project team'); }
        (u.pacc || []).forEach(function (g) { if (g.p === pid && pgActive(g)) { Object.keys(g.tabs).forEach(function (k) { set(k, g.tabs[k]); }); why.push('Given by ' + g.by + (g.until ? ' until ' + date(g.until) : '')); } });
        if (S.approvals.some(function (x) { return x.project === pid && x.status === 'Pending' && stepPerson(x) === u.name; })) { all('view', true); why.push('Request waiting for their approval'); }
      }
    }
    var ks = PTABS.map(function (t) { return t[0]; });
    return { lv: lv, why: why, any: ks.some(function (k) { return lv[k] && lv[k] !== 'none'; }), edit: ks.some(function (k) { return lv[k] === 'edit'; }), full: ks.every(function (k) { return k === 'budget' || lv[k] === 'edit'; }) };
  }
  function pv(pid) { return prjLv(curUser(), pid); }
  function pOK(pid, tab) { if (!pid || !project(pid)) return true; var x = pv(pid); return tab ? (x.lv[tab] || 'none') !== 'none' : x.any; }
  function VP() { return S.projects.filter(function (p) { return pOK(p.id); }); }
  // Which tabs the logged-in person may give: Admin all, Moderator all but Budget, Finance Manager only Budget
  function grantTabs() { var b = curUser().base; return PTABS.filter(function (t) { return b === 'Admin' || (b === 'Moderator' && t[0] !== 'budget') || (b === 'Finance Manager' && t[0] === 'budget'); }).map(function (t) { return t[0]; }); }
  function canGrantPrj() { return grantTabs().length > 0 && ['Admin', 'Moderator', 'Finance Manager'].indexOf(curUser().base) > -1; }
  function staffUsers() { return S.sysUsers.filter(function (u) { return u.base === 'Staff' && u.status !== 'Disabled'; }); }
  function lvSummary(x) {
    var ks = PTABS.map(function (t) { return t[0]; }), on = ks.filter(function (k) { return x.lv[k] && x.lv[k] !== 'none'; });
    if (!on.length) return '<span class="muted small">No access</span>';
    if (ks.filter(function (k) { return k !== 'budget'; }).every(function (k) { return x.lv[k] === 'edit'; })) return lvTag('edit') + ' <span class="small muted">whole project' + (x.lv.budget && x.lv.budget !== 'none' ? '' : ', no Budget') + '</span>';
    if (ks.filter(function (k) { return k !== 'budget'; }).every(function (k) { return x.lv[k] && x.lv[k] !== 'none'; })) return lvTag(on.some(function (k) { return x.lv[k] === 'edit'; }) ? 'edit' : 'view') + ' <span class="small muted">whole project' + (x.lv.budget && x.lv.budget !== 'none' ? '' : ', no Budget') + '</span>';
    return on.map(function (k) { return '<span class="tag">' + esc(ptabName(k)) + ' · ' + LVN[x.lv[k]] + '</span>'; }).join(' ');
  }
  function grantsOn(pid) { var out = []; S.sysUsers.forEach(function (u) { (u.pacc || []).forEach(function (g, i) { if (g.p === pid) out.push({ u: u, g: g, i: i }); }); }); return out; }
  function paccCard(p) {
    if (!canGrantPrj()) return '';
    var rows = staffUsers().map(function (u) { return { u: u, x: prjLv(u, p.id) }; }).filter(function (r) { return r.x.any; });
    return '<div class="card" style="margin-top:16px"><div class="card-h"><div><h3>Who else can open this project</h3><div class="small muted">Admin, Moderator and Finance Manager see every project. Staff see only what is listed here.</div></div><div class="spacer"></div><button class="btn sm" data-act="paccNew" data-p="' + p.id + '">' + ic('key') + 'Give access</button></div>' +
      table([
        { t: 'Person', v: function (r) { return '<div class="row"><span class="avatar sm">' + initials(r.u.name) + '</span><div><b>' + esc(r.u.name) + '</b><div class="small muted">' + esc(staffTitle(r.u.name) || r.u.email) + '</div></div></div>'; } },
        { t: 'Can open', v: function (r) { return lvSummary(r.x); } },
        { t: 'Why', v: function (r) { return '<span class="small">' + esc(r.x.why.join(' · ')) + '</span>'; } },
        { t: '', cls: 'right', v: function (r) { return (r.u.pacc || []).map(function (g, i) { return g.p === p.id ? '<button class="btn sm ghost" data-act="paccDel" data-u="' + r.u.id + '" data-i="' + i + '">' + ic('x') + 'Remove given access</button>' : ''; }).join(''); } }
      ], rows, { empty: 'No staff member can open this project yet.' }) + '</div>';
  }
  function userPaccCard(u) {
    if (allPrj(u)) return '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Project access</h3></div><div class="card-b"><p style="margin:0">' + (u.base === 'Admin' ? 'Admin opens and changes every project.' : roleLabel(u) + ' sees every project, at the Projects level in the table below.') + '</p></div></div>';
    var rows = S.projects.map(function (p) { return { p: p, x: prjLv(u, p.id) }; }).filter(function (r) { return r.x.any; });
    return '<div class="card" style="margin-top:16px"><div class="card-h"><div><h3>Project access</h3><div class="small muted">Staff see only these projects: as manager or team member, given by Admin / Moderator / Finance Manager (Budget only by Admin or Finance Manager), or while a request waits for their approval.</div></div><div class="spacer"></div>' + (canGrantPrj() ? '<button class="btn sm" data-act="paccNew" data-u="' + u.id + '">' + ic('key') + 'Give project access</button>' : '') + '</div>' +
      table([
        { t: 'Project', v: function (r) { return '<b>' + esc(r.p.name) + '</b><div class="small muted">' + r.p.id + ' · ' + esc(prjWord(r.p)) + '</div>'; } },
        { t: 'Can open', v: function (r) { return lvSummary(r.x); } },
        { t: 'Why', v: function (r) { return '<span class="small">' + esc(r.x.why.join(' · ')) + '</span>'; } },
        { t: '', cls: 'right', v: function (r) { return canGrantPrj() ? (u.pacc || []).map(function (g, i) { return g.p === r.p.id ? '<button class="btn sm ghost" data-act="paccDel" data-u="' + u.id + '" data-i="' + i + '">' + ic('x') + 'Remove given access</button>' : ''; }).join('') : ''; } }
      ], rows, { link: function (r) { return '#/project/' + r.p.id; }, empty: u.name + ' cannot open any project yet.' }) + '</div>';
  }
  function navLabel(id) { var n = NAV.filter(function (x) { return x.id === id; })[0]; return n ? n.label : ''; }

  // Who acts on which approval step
  var MOD_STEPS = ['Project Coordinator', 'Program Coordinator', 'Operation Coordinator', 'Information Management Coordinator', 'Department Coordinator', 'Coordinator / Asst. Coordinator', 'Social and Cultural Development Coordinator'];
  function curStep(a) { return a.chain[a.step]; }
  // 'Department Coordinator' in a chain means the coordinator the project's department reports to (Organisation page)
  function chainFor(name, pid) {
    var c = S.chains.filter(function (x) { return x.name === name; })[0], d = pid && dept(projDept(pid));
    var rv = d && d.line && d.line !== '-' ? d.line : 'Program Coordinator';
    return (c ? c.steps : ['Department Coordinator', 'Country Director']).map(function (x) { return x === 'Department Coordinator' ? rv : x; });
  }
  function firstByMod(chain) { return role === 'moderator' && MOD_STEPS.indexOf(chain[0]) > -1 && chain.length > 1; }
  var FIN_STEPS = ['Finance Manager', 'HR Manager'];
  function isFin() { return role === 'finance'; }
  function roleName(r) { return r === 'admin' ? 'Admin' : r === 'finance' ? 'Finance Manager' : 'Moderator'; }
  function canAct(a) { if (a.status !== 'Pending') return false; var s = curStep(a); if (isFin()) return FIN_STEPS.indexOf(s) > -1; return isAdmin() ? MOD_STEPS.indexOf(s) === -1 && FIN_STEPS.indexOf(s) === -1 : MOD_STEPS.indexOf(s) > -1; }
  function myQueue() { return S.approvals.filter(canAct); }

  // ---------- Rendering ----------
  var app = document.getElementById('app');

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var q = '';
    if (h.indexOf('?') > -1) { q = decodeURIComponent(h.split('?')[1].replace(/^q=/, '')); h = h.split('?')[0]; }
    var parts = h.split('/');
    return { page: parts[0] || 'dashboard', id: parts[1] ? decodeURIComponent(parts[1]) : null, q: q };
  }

  function render() {
    closeOverlay();
    if (!role || !S.users[role]) { app.innerHTML = loginPage(); return; }
    var r = route();
    if (r.page === 'reports') r.page = 'dashboard';
    if (r.page === 'field') r.page = 'visits';
    if (r.page === 'closeout') r.page = 'dashboard';
    if (r.page === 'payroll') { r.page = 'receipts'; ui.tab.cash = 'pay'; }
    var html;
    scanNotifs();
    if (!canSee(r.page)) html = lockPage(r.page);
    else if (r.page === 'project' && r.id) html = projectDetail(r.id);
    else if (r.page === 'user' && r.id) html = userPage(r.id);
    else if (r.page === 'supplier' && r.id) html = supplierPage(r.id);
    else if (r.page === 'purchase' && r.id) html = purchasePage(r.id);
    else if (r.page === 'vehicle' && r.id) html = vehiclePage(r.id);
    else if (PAGES[r.page]) html = PAGES[r.page](r);
    else html = PAGES.dashboard(r);
    if (canSee(r.page) && access(r.page) === 'view' && !(r.page === 'user' && isFinV())) html = '<div class="ro"><div class="notice" style="margin-bottom:14px">' + ic('eye') + '<span><b>View only.</b> You can look at ' + esc(navLabel(pageKey(r.page))) + ' but not change it. The Country Director can give you Edit access.</span></div>' + html + '</div>';
    app.innerHTML = shell(pageKey(r.page), html);
    if (r.page === 'project' && r.id === 'new') { if (ui.editPrj && project(ui.editPrj)) ppfFill(project(ui.editPrj)); ppfCalc(); }
    renderPops();
    window.scrollTo(0, 0);
    if (ui.openApr) { var oa = ui.openApr; ui.openApr = null; openApproval(oa); }
  }

  // Designs to compare with the client, all on the same data. The newest one opens first, until the user picks another.
  // 1 = before the client's picture, 2 = after it, 3 = calm layout like steadfast.com.bd in the colours of tdv.org
  var UIS = ['Version 1: earlier design', 'Version 2: after the client picture', 'Version 3: open layout, TDV website colours'];
  var UIV = (function () { try { var v = +localStorage.getItem('tdv_ui_version'); if (+localStorage.getItem('tdv_ui_newest') !== UIS.length) { localStorage.setItem('tdv_ui_newest', UIS.length); v = 0; } return UIS[v - 1] ? v : UIS.length; } catch (e) { return UIS.length; } })();
  function uiApply() { [2, 3].forEach(function (v) { document.getElementById('ui' + v + 'css').media = UIV === v ? 'all' : 'not all'; }); }
  uiApply();
  function uiSwitch() {
    return '<div class="uisw" role="group" aria-label="Design version"><span>UI</span>' + UIS.map(function (t, i) { var v = [i + 1, t]; return '<button data-act="uiVer" data-v="' + v[0] + '" class="' + (UIV === v[0] ? 'on' : '') + '" title="' + v[1] + '" aria-label="' + v[1] + '" aria-pressed="' + (UIV === v[0]) + '">' + v[0] + '</button>'; }).join('') + '</div>';
  }
  var MOSQUE = '<svg class="mosq" viewBox="0 0 290 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 92c40-22 70-8 104-18s60-30 100-14 60 6 86-6v66H0z" opacity=".35"/><path d="M74 120V97h10c0-24 20-37 47-43 1-4 2-6 3-9 1 3 2 5 3 9 27 6 47 19 47 43h10v23z"/><path d="M196 120V44l4-14 4 14v76zM194 62h12v4h-12zM226 120V56l4-14 4 14v64zM224 74h12v4h-12z"/><path d="M0 108c60-10 100 2 150-4s90-8 140 0v16H0z"/></svg>';
  function shell(active, body) {
    var u = me(), q = myQueue().length, nav = '';
    var navCount = function (n) { if (!n.count) return 0; return n.count === 'task' ? (UIV === 1 ? 0 : myOpenTasks().length) : n.count === 'req' ? myQueue().filter(function (a) { return a.type === 'Requisition'; }).length : n.count === 'co' ? S.closeouts.filter(function (x) { return coStatus(x) === 'Overdue'; }).length : q; };
    var link = function (n, cls, label, icon) { var c = navCount(n); return '<a href="#/' + n.id + '" class="' + cls + (active === n.id ? ' on' : '') + '">' + ic(icon || n.icon) + '<span>' + (label || n.label) + '</span>' + (c ? '<span class="cnt' + (n.count === 'task' ? ' soft' : '') + '">' + c + '</span>' : '') + '</a>'; };
    ui.navOpen = ui.navOpen || {};
    navGroups().forEach(function (g) {
      var items = g.items.filter(function (n) { return canSee(n.id) && !n.hide; }); if (!items.length) return;
      if (g.items.length === 1) { nav += link(items[0], 'mod-1', g.sec, UIV === 1 && g.icon === 'grid' ? 'home' : g.icon); return; }
      var has = items.some(function (n) { return n.id === active; });
      if (has && ui.navAt !== active && ui.navOpen[g.sec] === false) delete ui.navOpen[g.sec];
      var auto = has || (UIV === 2 && active === 'dashboard' && ['My Workspace', 'Project Management'].indexOf(g.sec) > -1);
      var open = ui.navOpen[g.sec] === true || (auto && ui.navOpen[g.sec] !== false), cnt = items.reduce(function (t, n) { return t + (n.count === 'task' ? 0 : navCount(n)); }, 0);
      nav += '<div class="mod' + (open ? ' open' : '') + (has ? ' cur' : '') + '"><button class="mod-h" data-act="navMod" data-s="' + esc(g.sec) + '">' + ic(g.icon) + '<span>' + g.sec + '</span>' + (cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '<svg class="svg chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><div class="mod-b">' + items.map(function (n) { return link(n, 'sub'); }).join('') + '</div></div>';
    });
    ui.navAt = active;
    if (UIV === 3) return shell3(active, body, navCount);
    if (UIV === 1) {
    return '<div class="shell">' +
      '<aside class="side" id="side"><div class="brandbox"><img src="assets/logo.png" alt="TDV logo"><div><b>TDV ERP</b><span>Bangladesh Coordination Office</span></div></div>' +
      '<nav class="nav">' + nav + '</nav><div class="side-foot">Clickable prototype · demo data<br>Top5Way · v0.1</div></aside>' +
      '<div class="main"><header class="top">' +
      '<button class="menu-btn" data-act="menu" aria-label="Open menu">' + ic('menu') + '</button>' +
      '<label class="search">' + ic('search') + '<input id="gsearch" placeholder="Search projects, staff, approvals..." value="' + esc(route().q) + '"></label>' +
      '<div class="spacer"></div>' +
      '<span class="role-chip ' + role + '">' + ic(isAdmin() ? 'shield' : isFin() ? 'coins' : 'users') + roleName(role) + '</span>' +
      '<button class="icon-btn" data-act="notif" aria-label="Notifications">' + ic('bell') + (myUnread() ? '<span class="bellc">' + myUnread() + '</span>' : '') + '</button>' +
      '<button class="me" data-act="usermenu"><span class="avatar">' + u.initials + '</span><span class="who"><b>' + esc(u.name) + '</b><span>' + esc(u.title) + '</span></span></button>' +
      '</header><main class="content">' + body + '</main></div>' + uiSwitch() + '</div>';
    }
    var here = active === 'dashboard' ? 'Dashboard' : navLabel(active) || 'Search';
    return '<div class="shell' + (ui.sideOff ? ' side-off' : '') + '">' +
      '<aside class="side" id="side"><div class="brandbox"><div class="bb-t"><i role="img" aria-label="TDV logo"></i><b>TÜRKİYE<br>DİYANET VAKFI<small>TÜRKİYE DİYANET FOUNDATION</small></b></div><strong>Bangladesh Coordination Office</strong><span>ERP Management System</span></div>' +
      '<label class="navq">' + ic('search') + '<input id="navq" placeholder="Search menu..." aria-label="Search menu"><kbd>Ctrl K</kbd></label>' +
      '<nav class="nav">' + nav + '</nav><div class="side-foot">' + MOSQUE + '<span>Clickable prototype · demo data<br>Top5Way · v0.1</span></div></aside>' +
      '<div class="main"><header class="top">' +
      '<button class="menu-btn" data-act="menu" aria-label="Open or close the menu">' + ic('menu') + '</button>' +
      '<div class="here"><a href="#/dashboard">Home</a><i>/</i><b>' + esc(here) + '</b></div><div class="spacer"></div>' +
      '<label class="search">' + ic('search') + '<input id="gsearch" placeholder="Search in system..." value="' + esc(route().q) + '"></label>' +
      '<span class="role-chip ' + role + '">' + ic(isAdmin() ? 'shield' : isFin() ? 'coins' : 'users') + roleName(role) + '</span>' +
      '<button class="icon-btn" data-act="notif" aria-label="Notifications">' + ic('bell') + (myUnread() ? '<span class="bellc">' + myUnread() + '</span>' : '') + '</button>' +
      '<button class="lang" data-act="toast" data-msg="Bangla and Turkish come with the final system (demo)">' + ic('globe') + 'EN' + ic('dn') + '</button>' +
      '<button class="me" data-act="usermenu"><span class="avatar">' + u.initials + '</span><span class="who"><b>' + esc(u.name) + '</b><span>' + esc(isAdmin() ? 'Administrator, Country Director' : isFin() ? 'Finance Manager' : u.title.split(',')[0]) + '</span></span>' + ic('dn') + '</button>' +
      '</header><main class="content">' + body + '</main></div>' + uiSwitch() + '</div>';
  }

  // Design version 3: the nine modules sit in the top bar, each opens a small panel
  var SHORT = { 'My Workspace': 'Workspace', 'Project Management': 'Projects', 'Finance & Procurement': 'Finance', 'Logistics & Assets': 'Logistics', 'Document Management': 'Documents', 'Human Resources': 'HR', 'Reports & Analytics': 'Reports', 'Administration': 'Admin' };
  function shell3(active, body, navCount) {
    var u = me(), nav = '';
    navGroups().forEach(function (g) {
      var items = g.items.filter(function (n) { return canSee(n.id) && !n.hide; }); if (!items.length) return;
      if (g.items.length === 1) { nav += '<a class="m3-b' + (active === items[0].id ? ' cur' : '') + '" href="#/' + items[0].id + '">' + g.sec + '</a>'; return; }
      var c = items.reduce(function (t, n) { return t + (n.count === 'task' ? 0 : navCount(n)); }, 0);
      nav += '<div class="m3"><button class="m3-b' + (items.some(function (n) { return n.id === active; }) ? ' cur' : '') + '" data-act="m3" aria-expanded="false" title="' + esc(g.sec) + '">' + esc(SHORT[g.sec] || g.sec) + (c ? '<i>' + c + '</i>' : '') + ic('dn') + '</button><div class="m3-p"><b>' + esc(g.sec) + '</b>' + items.map(function (n) { var k = navCount(n); return '<a href="#/' + n.id + '"' + (n.id === active ? ' class="on"' : '') + '>' + ic(n.icon) + '<span>' + n.label + '</span>' + (k ? '<i class="' + (n.count === 'task' ? 'soft' : '') + '">' + k + '</i>' : '') + '</a>'; }).join('') + '</div></div>';
    });
    return '<div class="shell v3"><header class="h3"><div class="h3-in">' +
      '<a class="lg" href="#/dashboard" aria-label="Dashboard"><i></i><b>Türkiye Diyanet Vakfı<span>Bangladesh Coordination Office</span></b></a>' +
      '<nav class="n3" id="side">' + nav + '</nav><div class="spacer"></div>' +
      '<div class="s3"><label>' + ic('search') + '<input id="gsearch" placeholder="Search in system..." aria-label="Search in system" value="' + esc(route().q) + '"></label></div>' +
      '<button class="icon-btn" data-act="notif" aria-label="Notifications">' + ic('bell') + (myUnread() ? '<span class="bellc">' + myUnread() + '</span>' : '') + '</button>' +
      '<button class="lg3" data-act="toast" data-msg="Bangla and Turkish come with the final system (demo)" aria-label="Language"><span>বাংলা</span><b>EN</b></button>' +
      '<button class="me" data-act="usermenu"><span class="avatar">' + u.initials + '</span><span class="who">' + (isFin() ? 'Finance' : roleName(role)) + '</span></button>' +
      '<button class="menu-btn" data-act="menu" aria-label="Open or close the menu">' + ic('menu') + '</button></div></header>' +
      '<main class="content">' + body + '</main>' + uiSwitch() + '</div>';
  }
  // Drawing on top of the figures band: mosque, aid truck, volunteer, camp shelters
  var SCENE = '<svg class="scene" viewBox="0 0 600 200" aria-hidden="true"><circle cx="452" cy="88" r="74" fill="#e2f3fc"/><path d="M0 200c60-40 130-44 210-22s170-34 250-24 100 26 140 46z" fill="#e2f3fc"/>' +
    '<path d="M42 200v-66h112v66z" fill="#193f7a"/><path d="M34 128h128v9H34z" fill="#214b85"/><path d="M57 128c0-28 26-36 41-54 15 18 41 26 41 54z" fill="#0091c8"/><path d="M98 76V60" stroke="#193f7a" stroke-width="3"/><path d="M103 48a7 7 0 1 0 0 11 8.500 8.500 0 0 1 0-11z" fill="#e03a3a"/><path d="M85 200v-30a13 13 0 0 1 26 0v30z" fill="#e2f3fc"/><path d="M56 184v-20a7 7 0 0 1 14 0v20zM126 184v-20a7 7 0 0 1 14 0v20z" fill="#52b7e5"/><path d="M168 200V74h17v126z" fill="#214b85"/><path d="M163 100h27v7h-27z" fill="#0091c8"/><path d="M166 74l10.500-34L187 74z" fill="#0091c8"/>' +
    '<rect x="226" y="122" width="102" height="60" rx="7" fill="#0091c8"/><path d="M277 166l-15-15a9.500 9.500 0 0 1 15-11 9.500 9.500 0 0 1 15 11z" fill="#fff"/><path d="M332 138h25a6 6 0 0 1 5 3l13 20a6 6 0 0 1 1 3v18h-44z" fill="#193f7a"/><path d="M340 146h15l11 17h-26z" fill="#c9e8f6"/><path d="M222 180h156v6H222z" fill="#214b85"/><g fill="#14171a"><circle cx="252" cy="187" r="13"/><circle cx="350" cy="187" r="13"/></g><g fill="#c9e8f6"><circle cx="252" cy="187" r="5"/><circle cx="350" cy="187" r="5"/></g>' +
    '<circle cx="403" cy="147" r="8" fill="#193f7a"/><path d="M393 200l3-36a8 8 0 0 1 15 0l3 36z" fill="#0091c8"/><path d="M405 168h17" stroke="#193f7a" stroke-width="5" stroke-linecap="round"/><rect x="417" y="157" width="22" height="18" rx="2" fill="#f3dcc0"/><path d="M426 157h4v18h-4z" fill="#e03a3a"/>' +
    '<path d="M508 200v-42c0-24 16-34 40-34s40 10 40 34v42z" fill="#9dd6f0"/><path d="M452 200v-40c0-28 20-40 48-40s48 12 48 40v40z" fill="#52b7e5"/><path d="M476 200v-75M524 200v-75" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M487 200v-34a13 13 0 0 1 26 0v34z" fill="#193f7a"/></svg>';
  function hero3(title, sub, actions) {
    var w = title.split(' ');
    return '<div class="hero3"><div><h1>' + w[0] + ' <em>' + w.slice(1).join(' ') + '</em>.</h1><p>' + sub + '</p><div class="hero3-a">' + actions + '</div></div>' + SCENE + '</div>';
  }

  function head(title, sub, actions, crumbs) {
    return (crumbs ? '<div class="crumbs">' + crumbs + '</div>' : '') +
      '<div class="page-head"><div><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div><div class="spacer"></div><div class="row wrap">' + (actions || '') + '</div></div>';
  }

  function table(cols, rows, opts) {
    opts = opts || {};
    if (!rows.length) return '<div class="empty">' + (opts.empty || 'Nothing to show.') + '</div>';
    var h = '<div class="table-wrap"><table class="t"><thead><tr>' + cols.map(function (c) { return '<th class="' + (c.cls || '') + '">' + c.t + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r, i) {
      var link = opts.link ? opts.link(r, i) : null;
      h += '<tr class="' + (link || opts.rowAct ? 'click' : '') + '"' + (link ? ' data-act="go" data-href="' + esc(link) + '"' : '') + (opts.rowAct ? ' data-act="' + opts.rowAct + '" data-i="' + (opts.rowKey ? esc(r[opts.rowKey]) : i) + '"' : '') + '>' +
        cols.map(function (c) { return '<td class="' + (c.cls || '') + '">' + c.v(r, i) + '</td>'; }).join('') + '</tr>';
    });
    return h + '</tbody></table></div>';
  }

  function tabs(key, list, def) {
    var cur = ui.tab[key] || def || list[0][0];
    if (!list.some(function (t) { return t[0] === cur; })) cur = def && list.some(function (t) { return t[0] === def; }) ? def : list[0][0];
    return { cur: cur, html: '<div class="tabs">' + list.map(function (t) { return '<button data-act="tab" data-k="' + key + '" data-v="' + esc(t[0]) + '" class="' + (cur === t[0] ? 'on' : '') + '">' + esc(t[1] || t[0]) + (t[2] != null ? '<span class="c">' + t[2] + '</span>' : '') + '</button>'; }).join('') + '</div>' };
  }

  function kpi(icon, cls, label, value, note, href) {
    return '<div class="card kpi" data-act="go" data-href="' + (href || '#/') + '"><div class="ic ' + cls + '">' + ic(icon) + '</div><div><small>' + label + '</small><b class="num">' + value + '</b><em>' + note + '</em></div></div>';
  }

  // ---------- Pages ----------
  function loginPage() {
    var sel = ui.loginRole || 'admin';
    function opt(r, icon, t, d) { return '<button class="role-opt ' + (sel === r ? 'on' : '') + '" data-act="pickrole" data-r="' + r + '"><span class="ic">' + ic(icon) + '</span><span><b>' + t + '</b><span>' + d + '</span></span></button>'; }
    return '<div class="login"><section class="login-hero"><div><img src="assets/logo.png" alt="Türkiye Diyanet Vakfı logo">' +
      '<h1>Humanitarian ERP for<br>TDV Bangladesh Operations</h1><p>Projects, approvals, people, procurement, stock, finance and field operations in one place, with every transaction linked to a project and camp.</p>' +
      '<div class="facts"><div><b>3</b><span>project departments</span></div><div><b>13</b><span>approval chains</span></div><div><b>1</b><span>source of truth</span></div></div></div>' +
      '<div class="small" style="opacity:.8">Clickable prototype prepared by Top5Way · sample data only</div></section>' +
      '<section class="login-form"><div class="login-card"><img class="login-logo" src="assets/logo-full.png" alt="Türkiye Diyanet Vakfı"><h2>Sign in to TDV ERP</h2><p class="muted" style="margin:0">Choose a role to explore the prototype.</p>' +
      '<div class="role-pick">' +
      opt('admin', 'shield', 'Admin (Country Director)', 'Full access: final approval of requisitions and new projects, finance, payroll, document register, users, workflows and audit log.') +
      opt('moderator', 'users', 'Moderator (Coordinator)', 'Coordinator level: checks and controls department requisitions, reviews new projects, plans distributions and field visits, and keeps the document register.') +
      opt('finance', 'coins', 'Finance Manager', 'Finance level: checks budgets, advance requests, purchases and payments before the Country Director, and keeps the accounts.') +
      '</div><div class="field" style="margin-bottom:12px"><label>Email</label><input class="input" value="' + esc(S.users[sel].email) + '" readonly></div>' +
      '<div class="field" style="margin-bottom:18px"><label>Password</label><input class="input" type="password" value="demo-password" readonly></div>' +
      '<button class="btn primary" style="width:100%;justify-content:center;padding:11px" data-act="login">Sign in as ' + (sel === 'admin' ? 'Admin' : 'Moderator') + '</button>' +
      '<p class="small muted" style="text-align:center;margin-top:14px">Bangla + English, 2FA for finance and admin users in the final system.</p></div></section></div>';
  }

  function lockPage(page) {
    return '<div class="lock card card-b"><div class="ic">' + ic('lock') + '</div><h2 style="margin:0 0 6px">No access</h2><p class="muted">The <b>' + esc(navLabel(page) || page) + '</b> page is not part of your access. ' + (MONEY.indexOf(pageKey(page)) > -1 ? 'Money pages belong to the Finance Manager and the Country Director; either of them can give you access.' : 'The Country Director (Admin) can give you access on your user page.') + '</p><a class="btn primary" href="#/dashboard">Back to dashboard</a></div>';
  }

  var PAGES = {};

  // ---------- Dashboard: one layout after the client's picture, with each login's own figures and lists ----------
  function myOpenTasks() { return S.tasks.filter(function (t) { return t.col !== 'Done' && tkOK(t); }).sort(function (a, b) { return a.due < b.due ? -1 : 1; }); }
  var PERIODS = [['', 'Jan - Dec 2026', '2026-01-01', '2026-12-31'], ['h1', 'Jan - Jun 2026', '2026-01-01', '2026-06-30'], ['h2', 'Jul - Dec 2026', '2026-07-01', '2026-12-31']];
  function inPeriod(d) { var p = PERIODS.filter(function (x) { return x[0] === (ui.filter.dash || ''); })[0] || PERIODS[0]; return !p[0] || (d >= p[2] && d <= p[3]); }
  function prjDate(p) { var r = prjReg(p); return r ? r.date : p.start; }
  function dTile(icon, c, label, value, pill, note, href) {
    return '<div class="dt ' + c + '" data-act="go" data-href="' + href + '"><div class="dt-i">' + ic(icon) + '</div><div class="dt-v"><span>' + label + '</span><b class="num">' + value + '</b></div><div class="dt-n">' + (pill ? '<em title="Sample figure: last year is not in the demo">' + ic('uparr') + pill + '</em>' : '') + '<span>' + note + '</span></div></div>';
  }
  function dashProgress() {
    var v3 = UIV === 3;
    var rows = VP().map(function (p) { var r = prjReg(p); return { n: p.name, c: r ? r.ref.split('-')[1] : projDept(p.id), d: prjDate(p), g: prjProgress(p).pct, k: r ? r.ref.slice(-3) : '999', h: 'data-act="go" data-href="#/project/' + p.id + '"' }; });
    Object.keys(S.dash.reports).forEach(function (ref) { var r = byId(S.register, ref, 'ref'); if (r) rows.push({ n: r.particular, c: ref.split('-')[1], d: r.date, g: S.dash.reports[ref], k: ref.slice(-3), h: 'data-act="openReg" data-id="' + ref + '"' }); });
    rows = rows.filter(function (r) { return inPeriod(r.d); }).sort(function (a, b) { return a.k < b.k ? -1 : a.k > b.k ? 1 : a.d < b.d ? -1 : 1; });
    return '<div class="dc"><div class="dc-h"><h3>Project Progress</h3><span class="dc-i" title="In the order of the letter number. Click a line to open it.">' + ic('info') + '</span><div class="spacer"></div><div class="legend"><span><i class="ok"></i>90% or more</span><span><i></i>70 to 89%</span><span><i class="warn"></i>below 70%</span></div></div>' +
      (rows.length ? dmore('prog', rows, v3 ? 5 : 10, function (r) { if (v3) return '<div class="dp" ' + r.h + '><div class="dp-n"><span title="' + esc(r.n) + '">' + esc(r.n) + '</span><small>' + r.c + ' · ' + date(r.d) + '</small></div><div class="dp-b"><i class="' + progCls(r.g) + '" style="width:' + r.g + '%"></i></div><b class="num">' + r.g + '%</b></div>'; return '<div class="dp" ' + r.h + '><div class="dp-n"><span title="' + esc(r.n) + '">' + esc(r.n) + '</span><div class="dp-b"><i class="' + progCls(r.g) + '" style="width:' + r.g + '%"></i></div></div><span class="dp-c">' + r.c + '</span><span class="dp-d">' + ic('fcal') + date(r.d) + '</span><b class="num">' + r.g + '%</b></div>'; }) : '<div class="empty">No project in this period.</div>') + '</div>';
  }
  var DCOL = ['#0b74cf', '#0fcdb0', '#8259d6', '#ffcf4a', '#62d5fb'];
  function dashDonut(title, big, small, rows, href) {
    var col = UIV === 3 ? ['#193f7a', '#0091c8', '#52b7e5', '#e03a3a', '#b9cfe0'] : DCOL;
    var tot = rows.reduce(function (s, r) { return s + r[1]; }, 0) || 1, at = 0, R = 70, C = 2 * Math.PI * R;
    var arcs = rows.map(function (r, i) { var f = r[1] / tot, a = '<circle cx="100" cy="100" r="' + R + '" stroke="' + col[i] + '" stroke-dasharray="' + Math.max(0, f * C - 1.5) + ' ' + C + '" stroke-dashoffset="' + (-at * C) + '"><title>' + esc(r[0]) + '</title></circle>'; at += f; return a; }).join('');
    return '<div class="dc"><div class="dc-h plain"><h3>' + title + '</h3></div><div class="dd" data-act="go" data-href="' + href + '"><div class="dd-c"><svg viewBox="0 0 200 200" role="img" aria-label="' + title + '"><g fill="none" stroke-width="30" transform="rotate(-90 100 100)">' + arcs + '</g></svg><div><b class="num' + (String(big).length > 5 ? ' long' : '') + '">' + big + '</b><span>' + small + '</span></div></div><ul>' +
      rows.map(function (r, i) { return '<li><i style="background:' + col[i] + '"></i><span>' + esc(r[0]) + '</span><b class="num">' + Math.round(r[1] / tot * 100) + '%</b></li>'; }).join('') + '</ul></div></div>';
  }
  function dashWork() {
    var tk = myOpenTasks(), ap = myQueue(), cur = ui.tab.dash || (isFin() ? 'apr' : 'task'), key = 'work-' + cur, list = cur === 'apr' ? ap : tk, all = (ui.dm || {})[key];
    var tb = function (k, l, n) { return '<button data-act="dashTab" data-v="' + k + '" class="' + (cur === k ? 'on' : '') + '">' + l + ' (' + n + ')</button>'; };
    var rows = (all ? list : list.slice(0, 4)).map(function (x, i) {
      var a = cur === 'apr', st = a ? 'Pending' : { 'To do': 'Pending', 'In progress': 'In Progress' }[x.col] || x.col, pj = x.project && x.project !== '-' ? pname(x.project) : 'Office';
      if (UIV === 3) return '<div class="tk3" ' + (a ? 'data-act="openApproval" data-id="' + x.id + '"' : 'data-act="go" data-href="#/tasks"') + '><div><b>' + esc(x.title) + '</b><span>' + esc(pj) + '</span></div><time>' + (a ? 'Sent ' : 'Due ') + date(a ? x.date : x.due) + '</time><span class="ds ' + (st === 'Pending' ? 'w' : '') + '">' + st + '</span></div>';
      return '<tr class="click" ' + (a ? 'data-act="openApproval" data-id="' + x.id + '"' : 'data-act="go" data-href="#/tasks"') + '><td>' + (i + 1) + '</td><td>' + esc(x.title) + '</td><td><span class="cut" title="' + esc(pj) + '">' + esc(pj) + '</span></td><td class="nw">' + date(a ? x.date : x.due) + '</td><td><span class="ds ' + (st === 'Pending' ? 'w' : '') + '">' + st + '</span></td></tr>';
    }).join('');
    return '<div class="dc"><div class="dc-h plain"><h3>Recent Tasks &amp; Approvals</h3><div class="spacer"></div><div class="dseg">' + tb('task', 'My Tasks', tk.length) + tb('apr', 'My Approvals', ap.length) + '</div></div>' +
      (list.length ? (UIV === 3 ? '<div>' + rows + '</div>' : '<div class="table-wrap"><table class="dtb"><thead><tr><th>#</th><th>Task / Approval</th><th>Related Project</th><th>' + (cur === 'apr' ? 'Submitted' : 'Due Date') + '</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></div>') + (list.length > 4 ? '<div class="pg-more" style="padding:8px 0"><button class="btn sm ghost" data-act="dmMore" data-k="' + key + '">' + (all ? 'Show less' : 'View more (' + (list.length - 4) + ' more)') + '</button></div>' : '') : '<div class="empty">All caught up.</div>') + '</div>';
  }
  function dashDates(title, icon, all, items, empty) {
    return '<div class="dc"><div class="dc-h"><span class="dc-c">' + ic(icon) + '</span><h3>' + title + '</h3><div class="spacer"></div><a href="' + all + '">View All ' + ic('rarr') + '</a></div><div class="du">' + (items.length ? items.slice(0, 3).map(function (x) {
      var m = date(x.d).split(' '); return '<div class="du-r" ' + x.h + '><i></i><div class="du-d"><b>' + m[0] + '</b>' + m[1] + '</div><div class="du-t"><b>' + esc(x.t) + '</b><span>' + esc(x.s) + '</span></div></div>';
    }).join('') : '<div class="empty">' + empty + '</div>') + '</div></div>';
  }
  function upcoming() {
    var go = function (h) { return 'data-act="go" data-href="' + h + '"'; }, L = [];
    S.visits.forEach(function (v) { if (v.status !== 'Completed' && v.date >= today() && pOK(v.project)) L.push({ d: v.date, t: 'Field Visit: ' + v.purpose, s: v.place, h: go(canSee('visits') ? '#/visits' : '#/project/' + v.project) }); });
    S.distributions.forEach(function (x) { if (x.status !== 'Completed' && x.date >= today() && pOK(x.project)) L.push({ d: x.date, t: x.item + ' Distribution', s: x.camp + ', ' + pname(x.project), h: go('#/distributions') }); });
    S.activities.forEach(function (a) { if (actStatus(a) !== 'Done' && a.due >= today() && pOK(a.project, 'activities')) L.push({ d: a.due, t: a.name, s: pname(a.project), h: go('#/project/' + a.project) }); });
    return L.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  }
  PAGES.dashboard = function () {
    if (UIV === 1) return dashboardV1();
    var fin = isFin(), adm = isAdmin(), P = VP().filter(function (p) { return inPeriod(prjDate(p)); }), n = function (st) { return P.filter(function (p) { return p.status === st; }).length; };
    var run = P.filter(function (p) { return PRJ_OK.indexOf(p.status) > -1; }), sum = function (l, k) { return l.reduce(function (s, p) { return s + p[k]; }, 0); }, tr = S.dash.trend, ly = 'vs. last year', use = pct(sum(run, 'spent'), sum(run, 'budget')) + '%';
    var acts = '<label class="dper">' + ic('fcal') + '<select data-act="filter" data-k="dash" aria-label="Period">' + opts(PERIODS, ui.filter.dash || '') + '</select>' + ic('dn') + '</label>' +
      (adm ? '<button class="btn primary" data-act="newProject">' + ic('plus') + 'New Project</button>' : (access('receipts') === 'edit' ? '<button class="btn" data-act="newReceipt">' + ic('wallet') + 'Form 250 receipt</button>' : '') + '<button class="btn primary" data-act="newReq">' + ic('plus') + 'Requisition</button>');
    var h = '<div class="dash">' + (UIV === 3 ? hero3 : head)(fin ? 'Finance Overview' : adm ? 'Executive Overview' : 'Coordination Overview', (fin ? 'Money, Advances and Budget Status' : adm ? 'Project Implementation and Operational Status' : 'Projects, Tasks and Field Work') + ' - Bangladesh Coordination Office', acts) + '<div class="dts">';
    if (fin) {
      var ca = cashAll(), mo = today().slice(0, 7), mout = ca.filter(function (c) { return c.dir === 'out' && c.date.slice(0, 7) === mo; }), bal = cashSum(ca, 'in') - cashSum(ca, 'out');
      var atHq = S.advances.filter(function (ad) { return ['At HQ', 'HQ query', 'To send to HQ'].indexOf(advStatus(ad)) > -1; });
      h += dTile('wallet', 'c1', 'Balance', short(bal), '', 'in the accounts now', '#/receipts') + dTile('coins', 'c2', 'Spent This Month', short(cashSum(mout, 'out')), '', mout.length + ' payments in ' + monthName(mo), '#/receipts') +
        dTile('fsend', 'c3', 'Advances at HQ', atHq.length, '', short(atHq.reduce(function (x, ad) { return x + advTotal(ad); }, 0)) + ' asked for', '#/advances') + dTile('check', 'c4', 'Approvals for You', myQueue().length, '', 'waiting for your signature', '#/approvals');
    } else h += dTile('folder', 'c1', 'Total Projects', P.length, tr[0], ly, '#/projects') + dTile('target', 'c2', 'Ongoing Projects', n('Ongoing'), tr[1], ly, '#/projects') + dTile('done', 'c3', 'Completed Projects', n('Completed'), tr[2], ly, '#/projects') + dTile('users', 'c4', 'Beneficiaries Reached', sum(P, 'beneficiaries').toLocaleString('en-US'), tr[3], ly, '#/distributions');
    h += fin || adm ? dTile('stack', 'c5', 'Budget Utilization', use, adm ? tr[4] : '', adm ? ly : short(sum(run, 'spent')) + ' of ' + short(sum(run, 'budget')), fin ? '#/finance' : '#/programs') : dTile('clock', 'c5', 'Team Present Today', S.attendance.filter(function (a) { return a.status === 'Present' || a.status === 'Late'; }).length + ' / ' + S.attendance.length, '', 'at work today', '#/attendance');
    h += '</div><div class="d2">' + dashProgress();
    if (fin) {
      var by = {}; run.forEach(function (p) { var d = (dept(projDept(p.id)) || {}).name || 'Others'; d = d.replace(' Department', ''); by[d] = (by[d] || 0) + p.budget; });
      h += dashDonut('Budget by Department', short(sum(run, 'budget')), 'Budget', Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }).map(function (k) { return [k, by[k]]; }), '#/finance');
    } else h += dashDonut('Projects by Department', P.length, 'Projects', S.dash.depts, '#/programs');
    h += '</div><div class="d2 low">' + dashWork();
    if (fin) {
      var O = { 'Not in Cash Receipts': 0, 'HQ query': 1, 'At HQ': 2, 'To send to HQ': 3, 'In approval': 4, 'Draft': 5 };
      var ad = S.advances.map(function (a) { var st = advStatus(a); return { a: a, st: st === 'Received' && advIn(a) < a.received ? 'Not in Cash Receipts' : st }; }).filter(function (x) { return x.st in O; }).sort(function (x, y) { return O[x.st] - O[y.st]; });
      h += dashDates('Advances to Follow', 'coins', '#/advances', ad.map(function (x) { return { d: x.a.date, t: x.a.dept + ' · ' + advLabel(x.a), s: money(advTotal(x.a)) + ' · ' + x.st, h: 'data-act="openAdv" data-id="' + x.a.id + '"' }; }), 'No open advance.');
    } else h += dashDates('Upcoming Activities', 'fcal', '#/activities', upcoming(), 'Nothing planned yet.');
    h += '</div>';
    if (fin) h += '<div class="d1">' + cashCard() + '</div>';
    if (!fin && !adm) h += dashFollow();
    return h + '</div>';
  };
  // ---------- Design version 1: the dashboard before the client's picture ----------
  function dashboardV1() {
    var u = me(), q = myQueue();
    var active = VP().filter(function (p) { return p.status === 'Ongoing'; });
    var okp = VP().filter(function (p) { return PRJ_OK.indexOf(p.status) > -1; }), waitp = VP().filter(function (p) { return PRJ_WAIT.indexOf(p.status) > -1; });
    var budget = okp.reduce(function (s, p) { return s + p.budget; }, 0), spent = okp.reduce(function (s, p) { return s + p.spent; }, 0);
    var low = S.stock.filter(function (s) { return s.qty < s.min; });
    var delayed = S.activities.filter(function (a) { return actStatus(a) === 'Delayed' && pOK(a.project, 'activities'); });
    var bens = VP().reduce(function (s, p) { return s + p.beneficiaries; }, 0);
    var h = head('Good morning, ' + esc(u.name.split(' ')[0]), isAdmin() ? 'Country-wide overview for all programs, projects and departments.' : 'Your projects in Cox\'s Bazar camps and what needs your attention today.',
      isAdmin() ? '<button class="btn" data-act="toast" data-msg="Dashboard exported to PDF (demo)">' + ic('down') + 'Export</button><button class="btn primary" data-act="newProject">' + ic('plus') + 'New project</button>'
        : (access('receipts') === 'edit' ? '<button class="btn" data-act="newReceipt">' + ic('wallet') + 'Form 250 receipt</button>' : '') + '<button class="btn primary" data-act="newReq">' + ic('plus') + 'Requisition</button>');

    var fin = isFin();
    h += '<div class="grid ' + (isAdmin() ? 'g2' : fin ? 'g5' : 'g3') + '" style="margin-bottom:16px">';
    if (isAdmin()) {
      h += kpi('folder', '', 'Active projects', active.length, waitp.length + ' awaiting approval (' + short(waitp.reduce(function (s, p) { return s + p.budget; }, 0)) + ')', '#/projects');
      h += kpi('check', 'bad', 'Waiting for you', q.length, S.approvals.filter(function (a) { return a.status === 'Pending'; }).length + ' pending in total', '#/approvals');
    } else {
      h += kpi('check', 'bad', 'Approvals for you', q.length, 'first-level approvals', '#/approvals');
      h += kpi('list', 'warn', 'Requisitions to sign', myQueue().filter(function (a) { return a.type === 'Requisition'; }).length, 'Checked by / Controlled by', '#/requisitions');
      if (fin) {
        // Finance Manager: money tiles instead of team attendance
        var ca = cashAll(), mo = today().slice(0, 7), mout = ca.filter(function (c) { return c.dir === 'out' && c.date.slice(0, 7) === mo; });
        var atHq = S.advances.filter(function (ad) { return ['At HQ', 'HQ query', 'To send to HQ'].indexOf(advStatus(ad)) > -1; });
        h += kpi('coins', cashSum(ca, 'in') - cashSum(ca, 'out') < 0 ? 'bad' : 'ok', 'Balance', short(cashSum(ca, 'in') - cashSum(ca, 'out')), 'in the accounts now', '#/receipts');
        h += kpi('wallet', 'warn', 'Spent this month', short(cashSum(mout, 'out')), mout.length + ' payments in ' + monthName(mo), '#/receipts');
        h += kpi('coins', '', 'Advances at HQ', atHq.length, short(atHq.reduce(function (x, ad) { return x + advTotal(ad); }, 0)) + ' asked for', '#/advances');
      } else h += kpi('users', 'ok', 'Team present today', S.attendance.filter(function (a) { return a.status === 'Present' || a.status === 'Late'; }).length + '/' + S.attendance.length, '1 on leave, 1 absent', '#/attendance');
    }
    h += '</div><div class="grid g3">';

    // Project progress on every dashboard (the Country Director, Moderator, Finance Manager)
    h += progCard();
    // Open tasks beside Project progress (Moderator, Finance Manager)
    if (!isAdmin()) {
      var mine = S.tasks.filter(function (t) { return t.col !== 'Done' && tkOK(t); });
      h += '<div class="card"><div class="card-h"><h3>Open tasks</h3><div class="spacer"></div><a href="#/tasks" class="small">Board</a></div>' + dmore('mine', mine, 3, function (t) { return '<div class="list-item" data-act="go" data-href="#/tasks"><div style="flex:1"><div class="t1">' + esc(t.title) + '</div><div class="t2">' + (t.purpose ? esc(t.purpose) + ' · ' : '') + esc(ownersOf(t).join(', ')) + ' · due ' + date(t.due) + '</div></div>' + badge(t.col) + '</div>'; }) + '</div>';
    }

    // Money in and out: anyone with Cash Receipts access, except the Country Director
    if (canSee('receipts') && !isAdmin()) h += cashCard();

    // Approval queue
    h += '<div class="card"><div class="card-h"><h3>Waiting for your approval</h3><div class="spacer"></div><a href="#/approvals" class="small">View all</a></div>';
    h += q.length ? dmore('apr', q, 3, function (a) { return '<div class="list-item" data-act="openApproval" data-id="' + a.id + '"><span class="avatar sm">' + initials(a.requester) + '</span><div style="min-width:0;flex:1"><div class="t1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(a.title) + '</div><div class="t2">' + a.type + ' · ' + esc(a.requester) + (a.amount ? ' · ' + money(a.amount) : '') + '</div></div>' + (a.priority === 'High' ? badge('High') : '') + '</div>'; }) : '<div class="empty">All caught up.</div>';
    h += '</div>';

    // Advances: Finance Manager
    if (fin) {
      var advL = S.advances.map(function (ad) { var st = advStatus(ad); return { ad: ad, st: st === 'Received' && advIn(ad) < ad.received ? 'Not in Cash Receipts' : st }; }).filter(function (x) { return ['Draft', 'In approval', 'To send to HQ', 'At HQ', 'HQ query', 'Not in Cash Receipts'].indexOf(x.st) > -1; });
      var advO = { 'Not in Cash Receipts': 0, 'HQ query': 1, 'At HQ': 2, 'To send to HQ': 3, 'In approval': 4, 'Draft': 5 };
      advL.sort(function (x, y) { return advO[x.st] - advO[y.st]; });
      h += '<div class="card"><div class="card-h"><h3>Advances</h3><div class="spacer"></div><a href="#/advances" class="small">View all</a></div>' + (advL.length ? dmore('adv', advL, 3, function (x) { return '<div class="list-item" data-act="openAdv" data-id="' + x.ad.id + '"><div style="flex:1;min-width:0"><div class="t1">' + x.ad.id + ' · ' + esc(x.ad.dept) + ' · ' + esc(advLabel(x.ad)) + '</div><div class="t2">' + money(advTotal(x.ad)) + (x.st === 'Not in Cash Receipts' ? ' · ' + money(x.ad.received - advIn(x.ad)) + ' to record' : '') + '</div></div><span class="badge ' + (x.st === 'Not in Cash Receipts' || x.st === 'HQ query' ? 'warn' : x.st === 'Draft' ? '' : 'violet') + '">' + x.st + '</span></div>'; }) : '<div class="card-b muted small">No open advance.</div>') + '</div>';
    }
    // Reports: The Country Director only
    if (isAdmin()) h += reportsCard();
    // Program and correspondence cards: not on the Finance Manager dashboard
    if (!fin) {
    h += '<div class="card"><div class="card-h"><h3>Delayed activities</h3></div>' + dmore('del', delayed, 3, function (a) { return '<div class="list-item" data-act="go" data-href="#/project/' + a.project + '"><div style="flex:1"><div class="t1">' + esc(a.name) + '</div><div class="t2">' + esc(pname(a.project)) + ' · due ' + date(a.due) + ' · ' + esc(ownersOf(a).join(', ')) + '</div></div>' + badge('Delayed') + '</div>'; }) + '</div>';

    // HQ follow-up: The Country Director sends and records HQ's decision
    var hqs = S.approvals.filter(function (a) { return hqOpen(a) && pOK(a.project, 'history'); }).sort(function (x, y) { var o = { 'To send': 0, Query: 1, Sent: 2 }; return o[x.hq.status] - o[y.hq.status]; });
    h += '<div class="card"><div class="card-h"><h3>HQ follow-up</h3><div class="spacer"></div><a href="#/approvals" class="small">Approvals</a></div>' + (hqs.length ? dmore('hq', hqs, 3, function (a) { return '<div class="list-item" data-act="openApproval" data-id="' + a.id + '"><div style="flex:1;min-width:0"><div class="t1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(a.title) + '</div><div class="t2">' + a.id + ' · ' + a.type + (a.hq.status === 'Sent' && a.hq.sent ? ' · sent ' + daysSince(a.hq.sent) + ' days ago' : '') + '</div></div>' + hqBadge(a.hq.status) + '</div>'; }) : '<div class="empty">Nothing to send to HQ or waiting for HQ.</div>') + '</div>';

    // External approvals (CiC / RRRC / HQ) from the document register
    var ext = S.register.filter(function (r) { return regWait(r) && (!r.about || r.about[0] !== 'Project' || pOK(r.about[1])); });
    if (!isAdmin()) h += '<div class="card"><div class="card-h"><h3>Waiting outside the office</h3><div class="spacer"></div><a href="#/register" class="small">Register</a></div>' + (ext.length ? dmore('ext', ext, 3, function (r) { return '<div class="list-item" data-act="openReg" data-id="' + esc(r.ref) + '"><div style="flex:1;min-width:0"><div class="t1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(r.particular) + '</div><div class="t2">' + esc(r.ref) + ' · ' + (r.status === 'Waiting for Permission' ? regWho(r) + ' · ' : '') + daysSince(regLast(r)) + ' days</div></div>' + regBadge(r.status) + '</div>'; }) : '<div class="empty">Nothing pending at CiC, RRRC or HQ.</div>') + '</div>';

    // Close-out deadlines
    var cos = coSorted().filter(function (x) { return !x.c.submitted && pOK(x.c.project, 'closeout'); });
    h += '<div class="card"><div class="card-h"><h3>Close-out deadlines</h3></div>' + (cos.length ? dmore('co', cos, 3, function (x) { var n = coNext(x.c); return '<div class="list-item" data-act="goCo" data-p="' + x.c.project + '"><div style="flex:1;min-width:0"><div class="t1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(pname(x.c.project)) + '</div><div class="t2">' + esc(n[0]) + ' · ' + date(n[1]) + '</div></div>' + badge(coStatus(x.c)) + '</div>'; }) : '<div class="empty">No open close-outs.</div>') + '</div>';

    }
    h += '</div>';
    return h;
  }
  function progCard() {
    var all = VP().filter(function (p) { return p.status === 'Ongoing'; }), N = 4, list = ui.progAll ? all : all.slice(0, N);
    return '<div class="card span2"><div class="card-h"><h3>Project progress</h3><div class="spacer"></div><div class="legend"><span><i style="background:var(--ok)"></i>90% or more</span><span><i style="background:var(--brand)"></i>70 to 89%</span><span><i style="background:var(--warn)"></i>below 70%</span></div></div><div class="card-b">' +
      list.map(function (p) {
        var g = prjProgress(p), ind = indOf(p.id);
        return '<div class="pg-row" data-act="go" data-href="#/project/' + p.id + '"><div class="pg-h"><b>' + esc(p.name) + '</b>' + dueTag(p.end, false, true) + '<span class="spacer"></span><span class="num"><b>' + g.pct + '%</b></span></div>' + barHtml(g.pct, progCls(g.pct)) +
          '<div class="small muted pg-s">' + (ind.length ? ind.map(function (i) { return esc(i.name) + ': <span class="num">' + i.actual.toLocaleString('en-IN') + ' / ' + i.target.toLocaleString('en-IN') + ' ' + esc(i.unit) + '</span>'; }).join(' · ') : esc(g.src)) + ' · deadline ' + date(p.end) + '</div></div>';
      }).join('') + (all.length > N ? '<div class="pg-more"><button class="btn sm ghost" data-act="progMore">' + (ui.progAll ? 'Show less' : 'View more (' + (all.length - N) + ' more)') + '</button></div>' : '') + '</div></div>';
  }
  function reportsCard() {
    return '<div class="card span2"><div class="card-h"><h3>Reports</h3><div class="spacer"></div><button class="btn sm primary" data-act="toast" data-msg="Report builder (demo)">' + ic('plus') + 'New report</button></div>' + table([
      { t: 'Report', v: function (r) { return '<b>' + esc(r.name) + '</b><div class="small muted">' + r.type + ' · ' + esc(r.project === 'All projects' || r.project.indexOf('PRJ') < 0 ? r.project : pname(r.project)) + '</div>'; } },
      { t: 'Updated', v: function (r) { return date(r.updated); } },
      { t: 'Status', v: function (r) { return badge(r.status); } },
      { t: '', cls: 'right', v: function () { return '<div class="row" style="justify-content:flex-end"><button class="btn sm" data-act="toast" data-msg="PDF downloaded (demo)">PDF</button><button class="btn sm" data-act="toast" data-msg="Excel downloaded (demo)">Excel</button></div>'; } }
    ], S.reports.filter(function (r) { return !/^PRJ/.test(r.project || '') || pOK(r.project); })) + '</div>';
  }
  // Moderator only: what is stuck and with whom
  function dashFollow() {
    var li = function (attr, t1, t2, b) { return '<div class="list-item" ' + attr + '><div style="flex:1;min-width:0"><div class="t1 cut">' + esc(t1) + '</div><div class="t2">' + esc(t2) + '</div></div>' + b + '</div>'; };
    var box = function (t, a, l, key, fn, em) { return '<div class="dc"><div class="dc-h"><h3>' + t + '</h3><div class="spacer"></div>' + (a ? '<a href="' + a + '">View All ' + ic('rarr') + '</a>' : '') + '</div>' + (l.length ? dmore(key, l, 3, fn) : '<div class="empty">' + em + '</div>') + '</div>'; };
    var ext = S.register.filter(function (r) { return regWait(r) && (!r.about || r.about[0] !== 'Project' || pOK(r.about[1])); });
    var del = S.activities.filter(function (a) { return actStatus(a) === 'Delayed' && pOK(a.project, 'activities'); });
    var o = { 'To send': 0, Query: 1, Sent: 2 }, hqs = S.approvals.filter(function (a) { return hqOpen(a) && pOK(a.project, 'history'); }).sort(function (x, y) { return o[x.hq.status] - o[y.hq.status]; });
    var cos = coSorted().filter(function (x) { return !x.c.submitted && pOK(x.c.project, 'closeout'); });
    return '<div class="d2 even">' +
      box('Waiting Outside the Office', '#/register', ext, 'ext', function (r) { return li('data-act="openReg" data-id="' + esc(r.ref) + '"', r.particular, r.ref + ' · ' + (r.status === 'Waiting for Permission' ? regWho(r) + ' · ' : '') + daysSince(regLast(r)) + ' days', regBadge(r.status)); }, 'Nothing is waiting.') +
      box('Delayed Activities', '#/activities', del, 'del', function (a) { return li('data-act="go" data-href="#/project/' + a.project + '"', a.name, pname(a.project) + ' · due ' + date(a.due), badge('Delayed')); }, 'No delayed activity.') +
      box('HQ Follow-up', '#/approvals', hqs, 'hq', function (a) { return li('data-act="openApproval" data-id="' + a.id + '"', a.title, a.id + ' · ' + a.type + (a.hq.status === 'Sent' && a.hq.sent ? ' · sent ' + daysSince(a.hq.sent) + ' days ago' : ''), hqBadge(a.hq.status)); }, 'Nothing is at HQ.') +
      box('Close-out Deadlines', '', cos, 'co', function (x) { var k = coNext(x.c); return li('data-act="goCo" data-p="' + x.c.project + '"', pname(x.c.project), k[0] + ' · ' + date(k[1]), badge(coStatus(x.c))); }, 'No open close-outs.') + '</div>';
  }

  PAGES.approvals = function () {
    var all = S.approvals;
    var t = tabs('apr', [['mine', 'Waiting for me', myQueue().length], ['Pending', 'All pending', all.filter(function (a) { return a.status === 'Pending'; }).length], ['hq', 'HQ', all.filter(hqOpen).length], ['Approved', 'Approved'], ['Returned', 'Returned'], ['Deferred', 'Deferred'], ['Rejected', 'Rejected']], 'mine');
    var type = ui.filter.aprType || '';
    var list = (t.cur === 'mine' ? myQueue() : t.cur === 'hq' ? all.filter(hqOpen) : all.filter(function (a) { return a.status === t.cur; })).filter(function (a) { return !type || a.type === type; });
    var types = ['Requisition', 'Project', 'Distribution', 'Advance', 'Purchase', 'Payment', 'Leave', 'Budget', 'Recruitment'];
    var h = head('Approvals', 'One approval engine for department requisitions, new projects, distributions, purchases, payments and leave.', '', '');
    h += '<div class="notice" style="margin-bottom:14px">' + ic('shield') + '<span>' + (isAdmin() ? 'As <b>Admin (Country Director)</b> you give the final “Approved by” signature, act for the Finance step, send approved items to HQ and record HQ’s decision. “Checked by” and “Controlled by” steps belong to coordinators.' : 'As <b>Moderator (Coordinator)</b> you sign the “Checked by” and “Controlled by” steps of the department forms. After you, the request goes to the Country Director.') + '</span></div>';
    h += t.html + '<div class="card"><div class="toolbar"><select class="select" data-act="filter" data-k="aprType"><option value="">All types</option>' + types.map(function (x) { return '<option ' + (x === type ? 'selected' : '') + '>' + x + '</option>'; }).join('') + '</select><span class="muted small">' + list.length + ' requests</span></div>';
    h += table([
      { t: 'Request', v: function (a) { return '<b>' + esc(a.title) + '</b><div class="small muted">' + a.id + ' · ' + date(a.date) + '</div>'; } },
      { t: 'Type', v: function (a) { return '<span class="tag">' + a.type + '</span>'; } },
      { t: 'Requester', v: function (a) { return esc(a.requester); } },
      { t: 'Amount', cls: 'right num', v: function (a) { return a.amount ? money(a.amount) : '-'; } },
      { t: 'Current step', v: function (a) { return a.status === 'Pending' ? esc(curStep(a)) + ' <span class="muted small">(' + (a.step + 1) + '/' + a.chain.length + ')</span>' : '-'; } },
      { t: 'Status', v: function (a) { return badge(a.status) + (a.hq ? ' ' + hqBadge(a.hq.status) : '') + (canAct(a) ? ' <span class="badge info">Your turn</span>' : ''); } }
    ], list, { rowAct: 'openApproval', rowKey: 'id', empty: 'No requests here.' }) + '</div>';
    return h;
  };

  PAGES.projects = function () {
    var q = (ui.filter.prjQ || '').toLowerCase();
    var VPL = VP(), groups = { all: VPL, await: VPL.filter(function (p) { return PRJ_WAIT.indexOf(p.status) > -1 || ['Deferred', 'Waiting for Permission'].indexOf(p.status) > -1; }), Ongoing: VPL.filter(function (p) { return p.status === 'Ongoing'; }), Completed: VPL.filter(function (p) { return p.status === 'Completed'; }), hq: VPL.filter(function (p) { return prjHqOpen(p).length || ['Sent to HQ', 'HQ query', 'To send to HQ'].indexOf(p.status) > -1; }) };
    var t = tabs('prjl', [['all', 'All', groups.all.length], ['await', 'Waiting', groups.await.length], ['Ongoing', 'Ongoing', groups.Ongoing.length], ['hq', 'With HQ', groups.hq.length], ['Completed', 'Implemented', groups.Completed.length]], 'all');
    var list = groups[t.cur].filter(function (p) { return !q || (p.name + p.id + prjRef(p) + ptl(ppfOf(p).type) + p.camps.join(' ')).toLowerCase().indexOf(q) > -1; });
    var h = head('Projects', 'Every transaction links back to a project and camp. New projects are approved inside the office, then the Country Director sends them to HQ.', '<button class="btn" data-act="toast" data-msg="Project list exported to Excel (demo)">' + ic('down') + 'Excel</button><button class="btn primary" data-act="newProject">' + ic('plus') + 'New project</button>');
    h += t.html + '<div class="card"><div class="toolbar"><input class="input" placeholder="Search by name, code, reference or camp" data-act="filterInput" data-k="prjQ" value="' + esc(ui.filter.prjQ || '') + '" style="width:260px"><span class="muted small">' + list.length + ' projects</span></div>';
    h += table([
      { t: 'Project', v: function (p) { return '<b>' + esc(p.name) + '</b><div class="small muted">' + p.id + (prjRef(p) ? ' · <span class="num">' + esc(prjRef(p)) + '</span>' : '') + ' · ' + esc(ptl(ppfOf(p).type)) + ' · ' + esc(p.camps.join(', ')) + '</div>'; } },
      { t: 'Budget', cls: 'right num', v: function (p) { return short(p.budget); } },
      { t: 'Spent', v: function (p) { var b = pct(p.spent, p.budget); return '<div class="row" style="min-width:140px">' + barHtml(b, p.status === 'Completed' && b <= 100 ? 'ok' : burnCls(b)) + '<span class="small num">' + b + '%</span></div>'; } },
      { t: 'Progress', v: function (p) { return '<div class="row" style="min-width:120px">' + barHtml(prjProgress(p).pct, 'ok') + '<span class="small num">' + prjProgress(p).pct + '%</span></div>'; } },
      { t: 'Manager', v: function (p) { return esc(p.manager); } },
      { t: 'Deadline', v: function (p) { return date(p.end) + '<div>' + dueTag(p.end, p.status !== 'Ongoing', true) + '</div>'; } },
      { t: 'Status', v: function (p) { var a = prjApproval(p); return prjBadge(p) + prjHqBadge(p) + (a && canAct(a) ? ' <span class="badge info">Your turn</span>' : ''); } }
    ], list, { link: function (p) { return '#/project/' + p.id; }, empty: 'No projects here.' }) + '</div>';
    return h;
  };

  // The seven steps of a project, from its approval, the HQ log and the cash book
  function prjSteps(p) {
    var a = prjApproval(p), f = p.flow || {}, h0 = (p.history || [])[0], d = dept(projDept(p.id)) || {}, log = (a && a.log) || [], last = a ? a.chain.length - 1 : 1;
    var rv = a && a.chain.length > 1 ? a.chain[0] : (d.line && d.line !== '-' ? d.line : 'Program Coordinator'), stop = { Returned: ['Returned', 'warn'], Deferred: ['Deferred', 'warn'], Rejected: ['Rejected', 'bad'] };
    var hq = a && a.hq, dec = p.hq || (hq && hq.decided && hq.status !== 'Query' ? { status: hq.status, date: hq.decided.date, ref: hq.decided.ref } : null), hqs = dec && dec.status;
    var cashIn = S.cash.filter(function (c) { return c.dir === 'in' && c.project === p.id && c.kind === 'HQ advance'; }).map(function (c) { return c.date; }).sort()[0];
    var bud = (f.budget && f.budget[0]) || cashIn, end = (f.done && f.done[0]) || p.completed || (p.status === 'Completed' ? p.end : ''), running = PRJ_OK.indexOf(p.status) > -1;
    function sign(i, k) { // an office signature: signed, waiting, or stopped here
      var lg = log[i], fl = f[k];
      if (lg || fl) return { st: 'done', tag: 'Approved', d: lg ? lg[2] : fl[0], by: lg ? lg[1] : fl[1] };
      if (a && a.step === i && stop[a.status]) return { st: stop[a.status][1], tag: stop[a.status][0], why: a.remark, d: k === 'director' && f.stop ? f.stop[0] : '' };
      return running ? { st: 'done', tag: 'Approved', d: '' } : {};
    }
    var L = [
      { t: 'Project Creation', who: d.title || 'Department coordinator', ic: 'fl1', s: p.status === 'Draft' && !(a && a.status === 'Returned') ? {} : { st: 'done', tag: 'Completed', d: f.created ? f.created[0] : h0 ? h0[0] : p.start } },
      { t: rv + ' Review', who: S.people[rv] || '', ic: 'fl2', s: sign(0, 'review') },
      { t: 'Country Director Review', who: S.people['Country Director'] || '', ic: 'fl3', s: sign(last, 'director') },
      { t: 'Sent to General Center', who: 'TDF HQ', ic: 'fl4', s: hq && hq.sent ? { st: 'done', tag: 'Sent', d: hq.sent } : f.sent ? { st: 'done', tag: 'Sent', d: f.sent[0] } : running ? { st: 'done', tag: 'Sent' } : {} },
      { t: 'Approved / Disapproved', who: 'TDF HQ', ic: 'fl5', s: hqs === 'Approved' ? { st: 'done', tag: 'Approved', d: dec.date } : hqs === 'Rejected' ? { st: 'bad', tag: 'Disapproved', d: dec.date } : hqs === 'Deferred' ? { st: 'warn', tag: 'Deferred', d: dec.date } : hq && hq.status === 'Query' ? { st: 'warn', tag: 'HQ question', why: (hq.log[hq.log.length - 1] || [])[4] } : running ? { st: 'done', tag: 'Approved' } : {} },
      { t: 'Budget Received', who: 'From TDF HQ', ic: 'fl6', s: bud && running ? { st: 'done', tag: 'Completed', d: bud } : {} },
      { t: 'Project Completed', who: 'Implemented', ic: 'fl7', s: p.status === 'Completed' ? { st: 'done', tag: 'Completed', d: end } : {} }
    ];
    // the first step without a result is the current one; the later ones get an expected date
    var gap = [1, 2, 2, 2, 14, 5, 0], base = '', plus = 0, cur = false, halt = false;
    L.forEach(function (x, i) {
      var s = x.s; if (s.st === 'done') { if (s.d) base = s.d; return; }
      if (s.st) { halt = true; return; }
      if (halt) { s.st = 'off'; s.tag = 'Pending'; return; }
      plus += gap[i]; s.st = cur ? '' : 'cur'; s.tag = !cur && i === 6 && p.status === 'Ongoing' ? 'In progress' : 'Pending'; cur = true;
      var e1 = addDays(base || today(), plus), e2 = addDays(today(), plus); s.exp = i === 6 ? p.end : e1 > e2 ? e1 : e2;
    });
    // sent and no answer yet: 'Sent' is the blue step, as in the client's picture
    if (L[3].s.st === 'done' && L[4].s.st === 'cur') { L[3].s.st = 'cur'; L[4].s.st = ''; }
    return L;
  }
  function flowCard(p) {
    var r = prjReg(p), perm = '';
    if (r && r.status === 'Waiting for Permission') perm = '<span class="badge warn">Waiting</span> ' + regWho(r) + ' permission, since ' + date(regLast(r));
    else if (r) { var ok = r.history.filter(function (x) { return /^Approved by (CiC|RRRC)$/.test(x[1]); }).pop(); if (ok) perm = '<span class="badge ok">Approved</span> ' + esc(ok[1]) + ' on ' + date(ok[0]); }
    return '<div class="card flow"><h3 class="flow-t">' + ic('layers') + 'Project Approval &amp; Implementation Workflow</h3><div class="flow-r">' + prjSteps(p).map(function (x, i) {
      var s = x.s, icn = s.tag === 'Sent' ? 'fsend' : s.st === 'done' ? 'ok' : s.st === 'bad' ? 'x' : s.st === 'warn' ? 'alert' : 'clock', sub = i === 0 || i === 3 ? '<span>(' + esc(x.who) + ')</span>' : '';
      return '<div class="fs ' + (s.st || '') + '"' + (x.who ? ' title="' + esc(x.who) + '"' : '') + '><div class="fi">' + ic(x.ic) + '</div><div class="ft"><b>' + esc(x.t) + '</b>' + sub + '</div><div class="fd">' + (s.exp && !s.d ? '<i>Expected</i>' : '') + ic('fcal') + (s.d || s.exp ? date(s.d || s.exp) : 'No date') + '</div><div class="fp">' + ic(icn) + s.tag + '</div><div class="fw">' + esc(s.why || '') + '</div></div>';
    }).join('') + '</div>' + (perm ? '<div class="flow-p">' + ic('map') + '<b>Camp permission:</b> ' + perm + ' <button class="btn sm ghost" data-act="openReg" data-id="' + esc(r.ref) + '">' + esc(r.ref) + '</button></div>' : '') + '</div>';
  }

  function projectDetail(id) {
    if (id === 'new') return projectForm();
    var p = project(id);
    if (!p) return head('Project not found', '', '<a class="btn" href="#/projects">Back</a>');
    var prog = S.programs.filter(function (x) { return x.id === p.program; })[0], a = prjApproval(p);
    var px = pv(id); if (!px.any) return head(esc(p.name) + ' ' + prjBadge(p), p.id, '', '<a href="#/projects">Projects</a> / ' + p.id) + '<div class="empty">' + ic('lock') + '<div style="margin-top:8px"><b>You cannot open this project.</b></div><div class="small">Admin, Moderator or Finance Manager can give you access to the whole project or only some parts of it.</div></div>';
    var t = tabs('prj', [['overview', 'Overview'], ['remarks', 'Remarks', rmOf(id).length], ['activities', 'Activities', S.activities.filter(function (x) { return x.project === id; }).length], ['dist', 'Beneficiaries & distribution'], ['docs', 'Documents'], ['ppf', 'Project Proposal Form (PPF)'], ['history', 'Approvals & HQ', prjHqAll(p.id).length || null]].concat(coOf(id).length || p.status === 'Completed' ? [['closeout', 'Close-out', coOf(id).filter(function (x) { return !x.c.submitted; }).length || null]] : [], [['budget', 'Budget']]).filter(function (x) { return (px.lv[x[0]] || 'none') !== 'none'; }));
    var actions = '';
    var pEd = access('projects') === 'edit' || p.manager === me().name;
    if (p.status === 'Draft') actions += (pEd ? '<button class="btn" data-act="editProject" data-id="' + p.id + '">' + ic('edit') + 'Edit</button>' : '') + (pEd ? '<button class="btn primary" data-act="submitProject" data-id="' + p.id + '">' + ic('check') + 'Submit for approval</button>' : '');
    if (p.status === 'Deferred' && pEd) actions += '<button class="btn primary" data-act="submitProject" data-id="' + p.id + '">' + ic('check') + 'Resubmit</button>';
    if (p.status === 'Rejected' && pEd) actions += '<button class="btn" data-act="copyProject" data-id="' + p.id + '">' + ic('plus') + 'Copy as new draft</button>';
    if (p.status === 'Pending approval' && a) actions += '<button class="btn" data-act="openApproval" data-id="' + a.id + '">' + ic('check') + 'Open approval</button>';
    if ((p.status === 'To send to HQ' || p.status === 'HQ query') && isAdmin() && a) actions += '<button class="btn primary" data-act="hqSend" data-id="' + a.id + '">' + ic('mega') + (p.status === 'HQ query' ? 'Reply and send to HQ' : 'Send to HQ') + '</button>';
    if (p.status === 'Sent to HQ' && isAdmin()) actions += a && a.hq ? '<button class="btn primary" data-act="hqRecord" data-id="' + a.id + '">' + ic('mega') + 'Record HQ decision</button>' : '<button class="btn primary" data-act="hqDecision" data-id="' + p.id + '">' + ic('mega') + 'Record HQ decision</button>';
    if (p.status === 'Ongoing') { actions += '<button class="btn" data-act="newActivity" data-id="' + p.id + '">' + ic('plus') + 'Activity</button>'; if (isAdmin()) actions += '<button class="btn ok" data-act="completeProject" data-id="' + p.id + '">' + ic('ok') + 'Mark as completed</button>'; }
    if (p.status === 'Completed') actions += '<button class="btn primary" data-act="toast" data-msg="' + ppfNo(p) + '.pdf downloaded in the PPF V3 layout (demo)">' + ic('down') + 'PPF (PDF)</button>';
    if (!allPrj(curUser()) && !px.full) actions = '';
    var h = head(esc(p.name) + ' ' + prjBadge(p) + prjHqBadge(p), p.id + (prjRef(p) ? ' · ' + prjRef(p) : '') + ' · ' + esc(prog ? prog.name : '') + ' · ' + esc(ptl(ppfOf(p).type)), actions, '<a href="#/projects">Projects</a> / ' + p.id);
    var note = '';
    if (p.status === 'Draft') note = a && a.status === 'Returned' ? ['warn', '<b>Returned by ' + esc(a.chain[a.step]) + ':</b> ' + esc(a.remark || '') + ' Use Edit to fix the details, then submit it again.'] : ['info', 'Draft. Submit it for approval when the details are ready.'];
    if (p.status === 'Deferred') note = ['warn', '<b>Deferred' + (a && a.remark ? ':</b> ' + esc(a.remark) : '.</b>') + ' Resubmit it when it is ready to be looked at again; approval starts from the first step.'];
    if (p.status === 'Rejected') note = ['warn', '<b>Rejected' + (a && a.remark ? ':</b> ' + esc(a.remark) : '.</b>') + ' This project is closed. Copy as new draft starts a new project with the same details.'];
    if (p.status === 'Pending approval' && a) note = ['warn', 'Waiting for <b>' + esc(curStep(a)) + '</b> (' + (a.step + 1) + ' of ' + a.chain.length + '). After the Country Director approves, the Country Director sends it to HQ.'];
    if (p.status === 'To send to HQ') note = ['violet', 'Approved inside the office. The <b>Country Director</b> now sends it to HQ.'];
    if (p.status === 'HQ query' && a && a.hq) note = ['warn', '<b>HQ asked a question:</b> ' + esc((a.hq.log[a.hq.log.length - 1] || [])[4] || '') + ' The Country Director replies and sends it again.'];
    if (p.status === 'Waiting for Permission') { var wr = prjReg(p); note = ['warn', 'Approved by HQ. Waiting for the ' + (wr ? regWho(wr) + ' letter (<b>' + esc(wr.ref) + '</b>)' : 'CiC / RRRC letter') + ' before the work starts.']; }
    if (p.status === 'Sent to HQ') note = ['violet', 'Approved inside the office and sent to HQ' + (p.hqReg ? ' under <b>' + esc(p.hqReg) + '</b>' : '') + '. Waiting for the HQ decision.'];
    if (note) h += '<div class="notice ' + (note[0] === 'warn' ? 'warn' : '') + '" style="margin-bottom:14px">' + ic(note[0] === 'violet' ? 'mega' : 'clock') + '<span>' + note[1] + '</span></div>';
    h += flowCard(p) + t.html; var h0 = h.length;
    var b = pct(p.spent, p.budget);
    if (t.cur === 'overview') {
      h += prjHqNotice(p);
      h += '<div class="grid g4" style="margin-bottom:16px">' +
        kpi('coins', 'warn', 'Budget used', b + '%', short(p.spent) + ' of ' + short(p.budget), '#/project/' + id) +
        kpi('chart', 'ok', 'Progress', prjProgress(p).pct + '%', prjProgress(p).src, '#/project/' + id) +
        kpi('users', '', 'Beneficiaries', p.beneficiaries.toLocaleString('en-IN'), 'target ' + p.target.toLocaleString('en-IN'), '#/project/' + id) +
        riskCard(p) + '</div>';
      h += '<div class="grid g2"><div class="card"><div class="card-h"><h3>Project details</h3></div><div class="card-b"><dl class="kv">' +
        '<dt>Program</dt><dd>' + esc(prog ? prog.name : '-') + '</dd><dt>Project type</dt><dd>' + esc(ptl(ppfOf(p).type)) + '</dd><dt>Reference no.</dt><dd>' + (prjRef(p) ? '<button class="btn sm ghost" data-act="openReg" data-id="' + esc(prjRef(p)) + '">' + esc(prjRef(p)) + '</button>' : '<span class="muted small">given when the letter is registered</span>') + '</dd><dt>Camps</dt><dd>' + p.camps.map(function (c) { return '<span class="tag">' + esc(c) + '</span>'; }).join(' ') + '</dd>' +
        '<dt>Duration</dt><dd>' + date(p.start) + ' to ' + date(p.end) + '</dd><dt>Deadline</dt><dd>' + date(p.end) + ' ' + dueTag(p.end, p.status !== 'Ongoing', true) + ((p.status === 'Ongoing' || p.status === 'Draft') && (access('projects') === 'edit' || p.manager === me().name) ? ' <button class="btn sm ghost" data-act="chgDue" data-k="prj" data-id="' + p.id + '">' + ic('cal') + 'Change</button>' : '') + '</dd><dt>Manager</dt><dd>' + esc(p.manager) + '</dd><dt>HQ decision</dt><dd>' + esc(hqText(p)) + '</dd><dt>PPF</dt><dd>' + ppfNo(p) + '</dd></dl></div></div>' +
        '<div class="card"><div class="card-h"><h3>Monitoring</h3></div><div class="card-b"><div class="section-t" style="margin-top:0">Beneficiary target</div><div class="row">' + barHtml(pct(p.beneficiaries, p.target), 'ok') + '<span class="small num">' + pct(p.beneficiaries, p.target) + '%</span></div>' +
        '<div class="section-t">Budget burn vs time</div><div class="row">' + barHtml(b, burnCls(b)) + '<span class="small num">' + b + '%</span></div></div></div></div>' + indCard(p) + rmPeek(p) + recBox(p) + teamCard(p) + paccCard(p);
    } else if (t.cur === 'remarks') {
      h += rmTab(p);
    } else if (t.cur === 'closeout') {
      h += coTab(p);
    } else if (t.cur === 'budget') {
      var lines = [['Food items', .62], ['Transport & logistics', .1], ['Staff cost', .14], ['Monitoring & evaluation', .04], ['Admin overhead (7%)', .07], ['Contingency', .03]];
      var lineAct = function (l, i) { return Math.round(p.spent * l[1] * (i === 1 ? 1.25 : .97)) + (i === 1 ? fuelOf(p.id) : 0) + cashLineOut(p.id, l[0]); };
      h += '<div class="card">' + table([
        { t: 'Budget line', v: function (l) { return '<b>' + l[0] + '</b>'; } },
        { t: 'Budget', cls: 'right num', v: function (l) { return money(Math.round(p.budget * l[1])); } },
        { t: 'Actual', cls: 'right num', v: function (l, i) { return money(lineAct(l, i)) + (i === 1 && fuelOf(p.id) ? '<div class="small muted">incl. fuel ' + money(fuelOf(p.id)) + '</div>' : '') + (cashLineOut(p.id, l[0]) ? '<div class="small muted">incl. ' + money(cashLineOut(p.id, l[0])) + ' from Cash Receipts</div>' : ''); } },
        { t: 'Variance', cls: 'right num', v: function (l, i) { var v = Math.round(p.budget * l[1]) - lineAct(l, i); return '<span style="color:' + (v < 0 ? 'var(--bad)' : 'var(--ok)') + '">' + money(v) + '</span>'; } },
        { t: 'Used', v: function (l, i) { var u = Math.round(lineAct(l, i) / (p.budget * l[1]) * 100); return '<div class="row">' + barHtml(u, burnCls(u)) + '<span class="small">' + u + '%</span></div>'; } },
        { t: 'Status', v: function (l) { var a = lineReq(p.id, l[0]); return a ? '<span data-act="openApproval" data-id="' + a.id + '" style="cursor:pointer">' + badge(lineSt(a)) + '<div class="small muted">' + a.type + ' · ' + a.id + ' · ' + date(a.date) + '</div></span>' : '<span class="muted small">No request</span>'; } }
      ], lines) + '</div><p class="small muted">Status shows the latest request on each budget line (purchase, payment or budget revision). ' + (isAdmin() || isFinV() ? 'Budget changes are made by Finance and the Country Director.' : 'View only. Budget changes go through Finance and the Country Director.') + '</p>' + prjPurchases(p.id);
    } else if (t.cur === 'activities') {
      h += '<div class="card">' + table([
        { t: 'Activity', v: function (x) { return '<b>' + esc(x.name) + '</b>'; } },
        { t: 'Assigned by → to', v: function (x) { return '<span class="small">' + assignLine(x) + '</span>'; } },
        { t: 'Deadline', v: function (x) { return date(x.due) + '<div>' + dueTag(x.due, x.status === 'Done', true) + '</div>'; } },
        { t: 'Status', v: function (x) { return badge(actStatus(x)); } },
        { t: '', cls: 'right', v: function (x) { return x.status !== 'Done' ? '<div class="row" style="justify-content:flex-end"><button class="btn sm" data-act="reassign" data-k="act" data-id="' + S.activities.indexOf(x) + '">' + ic('swap') + 'Reassign</button><button class="btn sm" data-act="chgDue" data-k="act" data-id="' + S.activities.indexOf(x) + '">' + ic('cal') + 'Deadline</button><button class="btn sm" data-act="doneActivity" data-n="' + esc(x.name) + '">Mark done</button></div>' : ''; } }
      ], S.activities.filter(function (x) { return x.project === id; }), { empty: 'No activities yet. Add the first one.' }) + '</div>';
    } else if (t.cur === 'dist') {
      var d = S.distributions.filter(function (x) { return x.project === id; });
      h += '<div class="grid g3" style="margin-bottom:16px">' + kpi('users', 'ok', 'Households reached', p.beneficiaries.toLocaleString('en-IN'), 'target ' + p.target.toLocaleString('en-IN'), '#/project/' + id) + kpi('box', '', 'Distributions', d.length, d.filter(function (x) { return x.status === 'Completed'; }).length + ' completed', '#/project/' + id) + kpi('map', 'warn', 'Camps', p.camps.length, p.camps.join(', '), '#/project/' + id) + '</div>';
      h += '<div class="card"><div class="card-h"><h3>Distributions</h3><div class="spacer"></div><button class="btn sm primary" data-act="newDistribution" data-id="' + id + '">' + ic('plus') + 'Plan distribution</button></div>' + distTable(d) + '</div>';
    } else if (t.cur === 'docs') {
      var docs = S.documents.filter(function (x) { return x.project === id && !x.archived; }), arch = S.documents.filter(function (x) { return x.project === id && x.archived; });
      h += '<div class="card card-b">' + (docs.length ? docs.map(function (x) { return '<div class="file" style="align-items:flex-start">' + ic('file') + '<div style="flex:1;min-width:0"><b>' + esc(x.name) + '</b> ' + docMeta(x) + '</div>' + expBadge(x.expiry) + docBtns(x) + '</div>'; }).join('') : '<div class="empty">No documents yet.</div>') + (docUpOK(id) ? '<button class="btn" data-act="docUp" data-p="' + id + '">' + ic('plus') + 'Upload document</button>' : '') + '</div>' + (arch.length ? '<div class="card card-b" style="margin-top:14px"><div class="section-t" style="margin-top:0">Archived (' + arch.length + ')</div>' + arch.map(function (x) { return '<div class="file" style="align-items:flex-start;opacity:.85">' + ic('file') + '<div style="flex:1;min-width:0"><b>' + esc(x.name) + '</b> ' + docMeta(x) + docArchNote(x) + '</div>' + docBtns(x) + '</div>'; }).join('') + '</div>' : '');
    } else if (t.cur === 'ppf') {
      h += ppfTab(p);
    } else {
      h += prjHqTable(p);
      if (p.history && p.history.length) h += '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Project history</h3><div class="spacer"></div><span class="small muted">Created, approvals, HQ and completion</span></div><div class="card-b"><div class="timeline">' + p.history.map(function (x) { return '<div><b>' + esc(x[1]) + '</b><div class="small muted">' + date(x[0]) + ' · ' + esc(x[2]) + '</div></div>'; }).join('') + '</div></div></div>';
      var ap = S.approvals.filter(function (x) { return x.project === id; });
      h += '<div class="card">' + table([
        { t: 'Request', v: function (x) { return '<b>' + esc(x.title) + '</b><div class="small muted">' + x.id + '</div>'; } },
        { t: 'Date', v: function (x) { return date(x.date); } },
        { t: 'Status', v: function (x) { return badge(x.status); } }
      ], ap, { rowAct: 'openApproval', rowKey: 'id', empty: 'No approvals for this project yet.' }) + '</div>';
    }
    if (px.lv[t.cur] === 'view' && access('projects') === 'edit') h = h.slice(0, h0) + '<div class="ro"><div class="notice" style="margin-bottom:14px">' + ic('eye') + '<span><b>View only.</b> You can look at ' + esc(ptabName(t.cur)) + ' but not change it.</span></div>' + h.slice(h0) + '</div>';
    return h;
  }

  function distTable(d) {
    return table([
      { t: 'ID', v: function (x) { return '<b>' + x.id + '</b>'; } },
      { t: 'Project', v: function (x) { return esc(pname(x.project)); } },
      { t: 'Camp', v: function (x) { return x.camp; } },
      { t: 'Item', v: function (x) { return esc(x.item); } },
      { t: 'Households', cls: 'right num', v: function (x) { return x.households.toLocaleString('en-IN'); } },
      { t: 'Date', v: function (x) { return date(x.date); } },
      { t: 'Status', v: function (x) { return badge(x.status); } },
      { t: '', cls: 'right', v: function (x) { return x.status === 'Scheduled' ? '<button class="btn sm" data-act="completeDist" data-id="' + x.id + '">Complete</button>' : x.apr && x.status === 'Pending approval' ? '<button class="btn sm" data-act="openApproval" data-id="' + x.apr + '">' + ic('check') + 'Open approval</button>' : ''; } }
    ], d, { empty: 'No distributions yet.' });
  }

  function expBadge(e) {
    if (!e || e === '-') return '<span class="muted small">No expiry</span>';
    var d = daysTo(e);
    if (d < 0) return badge('Expired');
    if (d <= 30) return '<span class="badge warn">' + (d === 0 ? 'Expires today' : 'Expires in ' + d + (d === 1 ? ' day' : ' days')) + '</span>';
    return '<span class="small muted">Expires ' + date(e) + '</span>';
  }

  PAGES.programs = function () {
    var h = head('Departments & Programs', 'Projects belong to three departments: Welfare (WFD), Education (EDU) and Religious Affairs (RAD). The Coordination Office (BCO) has no projects, only its reports and letters. The Multipurpose Center is under Education; its letters are numbered TDF-MPC-….', isAdmin() ? '<button class="btn primary" data-act="toast" data-msg="New program form (demo)">' + ic('plus') + 'New program</button>' : '');
    var bcoDocs = S.register.filter(function (r) { return r.kind === 'Official' && r.dept === 'BCO'; }).sort(function (a, b) { return (a.date || a.at) < (b.date || b.at) ? 1 : -1; });
    var dcnt = function (c) { return VP().filter(function (p) { return projDept(p.id) === c; }).length; };
    var dt = tabs('dept', [['all', 'All', VP().length]].concat(S.departments.filter(function (d) { return d.prj; }).map(function (d) { return [d.code, d.name.replace(' Department', ''), dcnt(d.code)]; }), [['BCO', 'Coordination Office', bcoDocs.length]]), 'all');
    var progs = S.programs.filter(function (g) { return dt.cur === 'all' || g.dept === dt.cur; });
    var tb = progs.reduce(function (x, g) { return x + g.budget; }, 0), ts = progs.reduce(function (x, g) { return x + g.spent; }, 0), tp = pct(ts, tb);
    h += dt.html;
    if (dt.cur !== 'all') {
      var dd = dept(dt.cur) || {};
      h += '<div class="card" style="margin-bottom:16px"><div class="card-b"><div class="row wrap" style="gap:18px"><span class="tag">' + dd.code + '</span><div style="flex:1;min-width:220px"><h3 style="margin:0">' + esc(dd.name) + '</h3><div class="small muted">Head: <b>' + esc(dd.head) + '</b> · ' + esc(dd.title) + (dd.line === '-' ? '' : ' · reports to ' + esc(dd.line)) + '</div></div>' +
        '<div class="small"><span class="muted">' + (dd.docs ? 'Documents' : 'Projects') + '</span> <b class="num">' + (dd.docs ? bcoDocs.length : dcnt(dt.cur)) + '</b></div>' + (progs.length ? '<div class="small"><span class="muted">Budget</span> <b class="num">' + short(tb) + '</b></div><div class="small"><span class="muted">Spent</span> <b class="num">' + short(ts) + ' (' + tp + '%)</b></div>' : '') + '</div></div></div>';
      if (dd.docs) return h + '<div class="card"><div class="card-h"><h3>Reports and letters</h3><div class="spacer"></div><a href="#/register" class="small">Document Register</a></div>' + table([
        { t: 'Document', v: function (r) { return '<b>' + esc(r.particular) + '</b>' + (r.type ? '<div class="small muted">' + esc(ptl(r.type)) + '</div>' : ''); } },
        { t: 'Date', v: function (r) { return date(r.date); } },
        { t: 'Reference', cls: 'num', v: function (r) { return esc(r.ref); } },
        { t: 'Status', v: function (r) { return regBadge(r.status); } }
      ], bcoDocs, { rowAct: 'openReg', rowKey: 'ref', empty: 'No documents yet.' }) + '</div>';
      if (!dcnt(dt.cur)) return h + '<div class="card"><div class="empty">This department has no projects yet.</div></div>';
    } else
      h += '<div class="grid g3" style="margin-bottom:16px">' + kpi('coins', '', 'Total budget', short(tb), S.programs.length + ' programs', '#/programs') + kpi('wallet', 'warn', 'Total spent', short(ts), short(tb - ts) + ' left', '#/programs') + kpi('check', tp > 90 ? 'bad' : 'ok', 'Used', tp + '%', 'of the total budget', '#/programs') + '</div>';
    h += '<div class="grid g2">' + progs.map(function (g) {
      var ps = VP().filter(function (p) { return p.program === g.id; }), b = pct(g.spent, g.budget);
      var dp = S.departments.filter(function (d) { return d.code === g.dept; })[0];
      return '<div class="card"><div class="card-h"><div><h3>' + esc(g.name) + '</h3><div class="small muted">' + (dp ? esc(dp.name) + ' · reports to ' + esc(dp.line) : '') + '</div></div><div class="spacer"></div><span class="tag">' + (g.dept || '') + '</span></div><div class="card-b"><div class="row" style="margin-bottom:6px"><span class="muted small">Lead: ' + esc(g.lead) + '</span><div class="spacer"></div><span class="small num">' + short(g.spent) + ' / ' + short(g.budget) + '</span></div>' + barHtml(b, burnCls(b)) +
        '<div class="section-t">Projects</div>' + ps.map(function (p) { return '<div class="list-item" style="padding:9px 0" data-act="go" data-href="#/project/' + p.id + '"><div style="flex:1"><div class="t1">' + esc(p.name) + '</div><div class="t2">' + p.id + (prjRef(p) ? ' · ' + esc(prjRef(p)) : '') + ' · ' + esc(ptl(ppfOf(p).type)) + '</div></div>' + prjBadge(p) + '</div>'; }).join('') + (ps.length ? '' : '<div class="small muted" style="padding:9px 0">No projects in this program yet.</div>') + '</div></div>';
    }).join('') + '</div>';
    return h;
  };


  // ---------- Project Management: Activities and Progress Monitoring ----------
  function deptSel(key) { var v = ui.filter[key] || ''; return '<select class="select" data-act="filter" data-k="' + key + '"><option value="">All departments</option>' + S.departments.filter(function (d) { return d.prj; }).map(function (d) { return '<option value="' + d.code + '" ' + (v === d.code ? 'selected' : '') + '>' + d.code + ' - ' + esc(d.name) + '</option>'; }).join('') + '</select>'; }
  PAGES.activities = function () {
    var dp = ui.filter.actDept || '';
    var all = S.activities.filter(function (a) { return pOK(a.project, 'activities') && (!dp || projDept(a.project) === dp); });
    var ST = ['Delayed', 'In progress', 'Planned', 'Done'];
    var t = tabs('acts', [['all', 'All', all.length]].concat(ST.map(function (x) { return [x, x, all.filter(function (a) { return a.status === x; }).length]; })), 'all');
    var list = all.filter(function (a) { return t.cur === 'all' || a.status === t.cur; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    var h = head('Activities', 'Activities of every project in one list. Add or update an activity from its project page.');
    h += t.html + '<div class="card"><div class="toolbar">' + deptSel('actDept') + '<span class="muted small">' + list.length + ' activities</span></div>' + table([
      { t: 'Activity', v: function (a) { return '<b>' + esc(a.name) + '</b><div class="small muted">' + esc(pname(a.project)) + '</div>'; } },
      { t: 'Dept', v: function (a) { return '<span class="tag">' + projDept(a.project) + '</span>'; } },
      { t: 'Owner', v: function (a) { return esc((a.owners || []).join(', ')); } },
      { t: 'Due', v: function (a) { return date(a.due) + '<div>' + dueTag(a.due, a.status === 'Done', true) + '</div>'; } },
      { t: 'Status', v: function (a) { return badge(a.status); } }
    ], list, { rowAct: 'goPrjAct', empty: 'No activities here.' }).replace(/data-act="goPrjAct" data-i="(\d+)"/g, function (m, i) { return 'data-act="goPrjTab" data-t="activities" data-id="' + list[+i].project + '"'; }) + '</div>';
    return h;
  };
  function timeUsed(p) { var a = new Date(p.start + 'T00:00:00'), b = new Date(p.end + 'T00:00:00'), n = new Date(today() + 'T00:00:00'); return b <= a ? 100 : Math.max(0, Math.min(100, Math.round((n - a) / (b - a) * 100))); }
  // Risk level: worked out from the project's own numbers. Every reason is shown; the worst one sets the level.
  function prjRisk(p) {
    if (['Completed', 'Rejected', 'Draft', 'Deferred'].indexOf(p.status) > -1) return null;
    var g = prjProgress(p).pct, t = timeUsed(p), b = pct(p.spent, p.budget), late = daysTo(p.end), hi = [], md = [], r = prjReg(p);
    if (late < 0) hi.push('Deadline passed ' + (-late) + (late === -1 ? ' day' : ' days') + ' ago');
    if (g + 15 < t) hi.push('Behind schedule: ' + g + '% done, ' + t + '% of the time used');
    if (b > g + 15) md.push('Spending ahead of work: ' + b + '% spent, ' + g + '% done');
    if (r && r.status === 'Waiting for Permission') md.push('Waiting for ' + regWho(r) + ' permission');
    if (p.status === 'Sent to HQ' || p.status === 'HQ query') md.push('Waiting for Headquarter Permission');
    return { level: hi.length ? 'High' : md.length ? 'Medium' : 'Low', why: hi.concat(md) };
  }
  function riskCard(p) {
    var k = prjRisk(p), c = !k ? '' : k.level === 'High' ? 'bad' : k.level === 'Medium' ? 'warn' : 'ok';
    return '<div class="card kpi risk" style="cursor:default"><div class="ic ' + c + '">' + ic('alert') + '</div><div><small>Risk level</small><b>' + (k ? k.level : '-') + '</b>' + (k ? k.why.map(function (x) { return '<em>' + esc(x) + '</em>'; }).join('') : '<em>' + (p.status === 'Completed' ? 'project implemented' : 'not measured in this status') + '</em>') + '</div></div>';
  }
  function monFlag(p) { var g = prjProgress(p).pct, t = timeUsed(p), b = pct(p.spent, p.budget); return daysTo(p.end) < 0 || g + 15 < t ? ['bad', 'Behind schedule'] : b > g + 15 ? ['warn', 'Spending ahead of progress'] : ['ok', 'On track']; }
  PAGES.monitoring = function () {
    var dp = ui.filter.monDept || '';
    var list = VP().filter(function (p) { return p.status === 'Ongoing' && (!dp || projDept(p.id) === dp); });
    var fl = list.map(monFlag), n = function (k) { return fl.filter(function (x) { return x[1] === k; }).length; };
    var h = head('Progress Monitoring', 'Ongoing projects: work done against time passed and money spent. A project is behind when its deadline has passed or its progress is more than 15 points below the time used.');
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('folder', '', 'Ongoing projects', list.length, dp ? dp + ' only' : 'all departments', '#/monitoring') + kpi('check', 'ok', 'On track', n('On track'), 'progress keeps up with time', '#/monitoring') + kpi('alert', 'bad', 'Behind schedule', n('Behind schedule'), 'progress far below time used', '#/monitoring') + kpi('coins', 'warn', 'Spending ahead', n('Spending ahead of progress'), 'money spent faster than work done', '#/monitoring') + '</div>';
    h += '<div class="card"><div class="toolbar">' + deptSel('monDept') + '</div>' + table([
      { t: 'Project', v: function (p) { return '<b>' + esc(p.name) + '</b><div class="small muted">' + p.id + ' · ' + esc(p.manager) + '</div>'; } },
      { t: 'Dept', v: function (p) { return '<span class="tag">' + projDept(p.id) + '</span>'; } },
      { t: 'Progress', v: function (p) { var g = prjProgress(p).pct; return '<div class="row" style="min-width:120px">' + barHtml(g, progCls(g)) + '<span class="small num">' + g + '%</span></div>'; } },
      { t: 'Time used', v: function (p) { var t = timeUsed(p); return '<div class="row" style="min-width:110px">' + barHtml(t, '') + '<span class="small num">' + t + '%</span></div>'; } },
      { t: 'Budget used', v: function (p) { var b = pct(p.spent, p.budget); return '<div class="row" style="min-width:110px">' + barHtml(b, burnCls(b)) + '<span class="small num">' + b + '%</span></div>'; } },
      { t: 'Beneficiaries', cls: 'num', v: function (p) { return p.beneficiaries.toLocaleString('en-IN') + ' / ' + p.target.toLocaleString('en-IN'); } },
      { t: 'Status', v: function (p) { var f = monFlag(p); return '<span class="badge ' + f[0] + '">' + f[1] + '</span>'; } }
    ], list, { link: function (p) { return '#/project/' + p.id; }, empty: 'No ongoing projects here.' }) + '</div>';
    return h;
  };

  // ---------- Reports & Analytics ----------
  function repBtns(name) { return '<div class="row" style="justify-content:flex-end"><button class="btn sm" data-act="toast" data-msg="' + esc(name) + '.pdf downloaded (demo)">PDF</button><button class="btn sm" data-act="toast" data-msg="' + esc(name) + '.xlsx downloaded (demo)">Excel</button></div>'; }
  function deptRows() {
    return S.departments.filter(function (d) { return d.prj || d.docs; }).map(function (d) {
      var ps = VP().filter(function (p) { return projDept(p.id) === d.code; }), ok = ps.filter(function (p) { return PRJ_OK.indexOf(p.status) > -1; });
      return { d: d, ps: ps, ongoing: ps.filter(function (p) { return p.status === 'Ongoing'; }).length, done: ps.filter(function (p) { return p.status === 'Completed'; }).length, wait: ps.filter(function (p) { return PRJ_WAIT.indexOf(p.status) > -1; }).length,
        budget: ok.reduce(function (t, p) { return t + p.budget; }, 0), spent: ok.reduce(function (t, p) { return t + p.spent; }, 0), ben: ps.reduce(function (t, p) { return t + p.beneficiaries; }, 0),
        letters: S.register.filter(function (r) { return r.kind === 'Official' && r.dept === d.code && regWait(r); }).length };
    });
  }
  PAGES.rmonthly = function () {
    var reg = S.register.filter(function (r) { return r.type === 'Monthly Report'; }).sort(function (a, b) { return (a.date || a.at) < (b.date || b.at) ? 1 : -1; });
    var h = head('Monthly Reports', 'The Coordination Office monthly report to TDV Headquarter, with its register number, and the monthly reports being prepared.', '<button class="btn primary" data-act="toast" data-msg="New monthly report started from this month\'s project data (demo)">' + ic('plus') + 'New monthly report</button>');
    h += '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Reports for Headquarter</h3></div>' + table([
      { t: 'Report', v: function (r) { return '<b>' + esc(r.particular) + '</b><div class="small muted">' + esc(ptl(r.type)) + '</div>'; } },
      { t: 'Date', v: function (r) { return date(r.date); } },
      { t: 'Reference', cls: 'num', v: function (r) { return '<b>' + esc(r.ref) + '</b>'; } },
      { t: 'Status', v: function (r) { return regBadge(r.status); } },
      { t: '', cls: 'right', v: function (r) { return repBtns(r.ref); } }
    ], reg, { rowAct: 'openReg', rowKey: 'ref', empty: 'No monthly reports registered yet.' }) + '</div>';
    var drafts = S.reports.filter(function (r) { return r.type === 'Monthly' && (!/^PRJ/.test(r.project || '') || pOK(r.project)); });
    h += '<div class="card"><div class="card-h"><h3>Being prepared</h3></div>' + table([
      { t: 'Report', v: function (r) { return '<b>' + esc(r.name) + '</b>'; } },
      { t: 'Updated', v: function (r) { return date(r.updated); } },
      { t: 'Status', v: function (r) { return badge(r.status); } },
      { t: '', cls: 'right', v: function (r) { return repBtns(r.name); } }
    ], drafts, { empty: 'Nothing being prepared.' }) + '</div>';
    return h;
  };
  PAGES.rannual = function () {
    var yr = today().slice(0, 4), ps = VP().filter(function (p) { return p.start.slice(0, 4) <= yr && p.end.slice(0, 4) >= yr && PRJ_OK.indexOf(p.status) > -1; });
    var ben = ps.reduce(function (t, p) { return t + p.beneficiaries; }, 0), bud = ps.reduce(function (t, p) { return t + p.budget; }, 0), sp = ps.reduce(function (t, p) { return t + p.spent; }, 0);
    var h = head('Annual Reports', 'Year ' + yr + ' so far, from the project data. The report is printed for TDV Headquarter at the end of the year.', repBtns('Annual-Report-' + yr));
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('folder', '', 'Projects in ' + yr, ps.length, ps.filter(function (p) { return p.status === 'Completed'; }).length + ' completed', '#/rannual') + kpi('users', 'ok', 'Beneficiaries reached', ben.toLocaleString('en-IN'), 'people and households', '#/rannual') + kpi('coins', '', 'Budget', short(bud), 'approved projects', '#/rannual') + kpi('wallet', 'warn', 'Spent', short(sp), pct(sp, bud) + '% of the budget', '#/rannual') + '</div>';
    h += '<div class="card"><div class="card-h"><h3>By department</h3></div>' + table([
      { t: 'Department', v: function (r) { return '<span class="tag">' + r.d.code + '</span> ' + esc(r.d.name); } },
      { t: 'Ongoing', cls: 'num', v: function (r) { return r.ongoing; } },
      { t: 'Completed', cls: 'num', v: function (r) { return r.done; } },
      { t: 'Beneficiaries', cls: 'num', v: function (r) { return r.ben.toLocaleString('en-IN'); } },
      { t: 'Spent / budget', cls: 'num', v: function (r) { return short(r.spent) + ' / ' + short(r.budget); } }
    ], deptRows()) + '</div>';
    return h;
  };
  PAGES.rproject = function () {
    var dp = ui.filter.rpDept || '', list = VP().filter(function (p) { return !dp || projDept(p.id) === dp; });
    var h = head('Project Reports', 'One line per project. Open a project for its full report, or download the list.', repBtns('Project-Report'));
    h += '<div class="card"><div class="toolbar">' + deptSel('rpDept') + '<span class="muted small">' + list.length + ' projects</span></div>' + table([
      { t: 'Project', v: function (p) { return '<b>' + esc(p.name) + '</b><div class="small muted">' + p.id + (prjRef(p) ? ' · ' + esc(prjRef(p)) : '') + ' · ' + esc(ptl(ppfOf(p).type)) + '</div>'; } },
      { t: 'Dept', v: function (p) { return '<span class="tag">' + projDept(p.id) + '</span>'; } },
      { t: 'Status', v: function (p) { return prjBadge(p); } },
      { t: 'Progress', cls: 'num', v: function (p) { return prjProgress(p).pct + '%'; } },
      { t: 'Spent / budget', cls: 'num', v: function (p) { return short(p.spent) + ' / ' + short(p.budget); } },
      { t: 'Beneficiaries', cls: 'num', v: function (p) { return p.beneficiaries.toLocaleString('en-IN') + ' / ' + p.target.toLocaleString('en-IN'); } }
    ], list, { link: function (p) { return '#/project/' + p.id; }, empty: 'No projects here.' }) + '</div>';
    return h;
  };
  PAGES.rdept = function () {
    var h = head('Departmental Reports', 'Each department: its projects, money, people reached and letters still waiting for an answer.', repBtns('Departmental-Report'));
    h += '<div class="grid g2">' + deptRows().map(function (r) {
      return '<div class="card"><div class="card-h"><div><h3>' + esc(r.d.name) + '</h3><div class="small muted">' + esc(r.d.head) + ' · ' + esc(r.d.title) + '</div></div><div class="spacer"></div><span class="tag">' + r.d.code + '</span></div><div class="card-b"><dl class="kv">' +
        '<dt>Projects</dt><dd>' + r.ps.length + ' (' + r.ongoing + ' ongoing, ' + r.done + ' completed, ' + r.wait + ' waiting)</dd><dt>Spent / budget</dt><dd>' + short(r.spent) + ' / ' + short(r.budget) + (r.budget ? ' (' + pct(r.spent, r.budget) + '%)' : '') + '</dd><dt>Beneficiaries</dt><dd>' + r.ben.toLocaleString('en-IN') + '</dd><dt>Open letters</dt><dd>' + r.letters + ' in the Document Register</dd></dl>' +
        '<div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="goDept" data-v="' + r.d.code + '">See projects</button><div class="spacer"></div>' + repBtns(r.d.code + '-Report') + '</div></div></div>';
    }).join('') + '</div>';
    return h;
  };
  PAGES.rfinance = function () {
    var cin = S.cash.filter(function (c) { return c.dir === 'in'; }).reduce(function (t, c) { return t + c.amount; }, 0), cout = S.cash.filter(function (c) { return c.dir === 'out'; }).reduce(function (t, c) { return t + c.amount; }, 0);
    var tb = S.programs.reduce(function (t, g) { return t + g.budget; }, 0), ts = S.programs.reduce(function (t, g) { return t + g.spent; }, 0);
    var h = head('Financial Reports', 'Budget against spending by program and department, and the cash book totals. Figures come from Accounts & Budgets.', repBtns('Financial-Report'));
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('coins', '', 'Program budgets', short(tb), S.programs.length + ' programs', '#/rfinance') + kpi('wallet', 'warn', 'Spent', short(ts), pct(ts, tb) + '% used', '#/rfinance') + kpi('down', 'ok', 'Cash in', short(cin), 'cash book', '#/rfinance') + kpi('cart', 'bad', 'Cash out', short(cout), 'cash book', '#/rfinance') + '</div>';
    h += '<div class="card"><div class="card-h"><h3>By program</h3></div>' + table([
      { t: 'Program', v: function (g) { return '<b>' + esc(g.name) + '</b><div class="small muted">' + g.id + '</div>'; } },
      { t: 'Dept', v: function (g) { return '<span class="tag">' + g.dept + '</span>'; } },
      { t: 'Budget', cls: 'right num', v: function (g) { return short(g.budget); } },
      { t: 'Spent', cls: 'right num', v: function (g) { return short(g.spent); } },
      { t: 'Left', cls: 'right num', v: function (g) { return short(g.budget - g.spent); } },
      { t: 'Used', v: function (g) { var b = pct(g.spent, g.budget); return '<div class="row" style="min-width:120px">' + barHtml(b, burnCls(b)) + '<span class="small num">' + b + '%</span></div>'; } }
    ], S.programs) + '</div>';
    return h;
  };

  PAGES.distributions = function () {
    return head('Distributions', 'A planned distribution is approved by the coordinator of the department, then the Country Director. Only approved (Scheduled) distributions can be completed, which reduces stock and counts toward project targets.', '<button class="btn primary" data-act="newDistribution">' + ic('plus') + 'Plan distribution</button>') +
      '<div class="card">' + distTable(S.distributions.filter(function (d) { return pOK(d.project, 'dist'); })) + '</div>';
  };

  PAGES.tasks = function () {
    var colsN = ['To do', 'In progress', 'Review', 'Done'];
    var h = head('My Tasks', 'Click a card to move it to the next column. Moving a card to Done asks for a document; CiC and RRRC permission tasks need the letter.', '<button class="btn primary" data-act="newTask">' + ic('plus') + 'New task</button>');
    h += '<div class="kanban">' + colsN.map(function (c) {
      var ts = S.tasks.filter(function (t) { return t.col === c && tkOK(t); });
      return '<div class="col"><h4>' + c + '<span>' + ts.length + '</span></h4>' + ts.map(function (t) {
        return '<div class="kcard" data-act="moveTask" data-id="' + t.id + '">' + (t.type && t.type !== 'General' ? '<span class="tag tt">' + TT_NAME[t.type] + '</span>' : '') + '<b>' + esc(t.title) + '</b>' + (t.purpose ? '<div class="kpur">' + esc(t.purpose) + '</div>' : '') + '<div class="row small muted"><span class="avs">' + ownersOf(t).slice(0, 3).map(function (n) { return '<span class="avatar sm" title="' + esc(n) + '">' + initials(n) + '</span>'; }).join('') + '</span><div class="spacer"></div>' + (t.pri === 'High' ? badge('High') : '') + dueTag(t.due, t.col === 'Done') + '<button class="btn sm ghost kdue" data-act="chgDue" data-k="task" data-id="' + t.id + '" title="Change deadline">' + ic('cal') + '</button></div><div class="small muted" style="margin-top:6px">' + esc(pname(t.project)) + '</div><div class="kassign"><span>' + assignLine(t) + '</span><button class="btn sm ghost" data-act="reassign" data-k="task" data-id="' + t.id + '" title="Reassign">' + ic('swap') + '</button></div>' + (t.files && t.files.length ? '<div class="kfiles">' + t.files.map(function (f) { return '<span>' + ic('file') + esc(f) + '</span>'; }).join('') + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
    return h;
  };

  PAGES.staff = function () {
    var q = (ui.filter.staffQ || '').toLowerCase(), dept = ui.filter.staffDept || '';
    var depts = S.staff.map(function (s) { return s.dept; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var list = S.staff.filter(function (s) { return (!dept || s.dept === dept) && (!q || (s.name + s.title + s.id).toLowerCase().indexOf(q) > -1); });
    var h = head('Staff', S.staff.length + ' staff across Dhaka, Cox\'s Bazar and camp sites.', isAdmin() ? '<button class="btn primary" data-act="newStaff">' + ic('plus') + 'Add staff</button>' : '');
    h += '<div class="card"><div class="toolbar"><input class="input" placeholder="Search staff" data-act="filterInput" data-k="staffQ" value="' + esc(ui.filter.staffQ || '') + '" style="width:220px"><select class="select" data-act="filter" data-k="staffDept"><option value="">All departments</option>' + depts.map(function (d) { return '<option ' + (d === dept ? 'selected' : '') + '>' + d + '</option>'; }).join('') + '</select></div>';
    h += table([
      { t: 'Name', v: function (s) { return '<div class="row"><span class="avatar sm">' + initials(s.name) + '</span><div><b>' + esc(s.name) + '</b><div class="small muted">' + s.id + '</div></div></div>'; } },
      { t: 'Title', v: function (s) { return esc(s.title); } },
      { t: 'Department', v: function (s) { return '<span class="tag">' + s.dept + '</span>'; } },
      { t: 'Location', v: function (s) { return esc(s.location); } },
      { t: 'Type', v: function (s) { return s.type; } },
      { t: 'Joined', v: function (s) { return date(s.joined); } },
      { t: 'Status', v: function (s) { return badge(s.status); } }
    ], list, { rowAct: 'openStaff', rowKey: 'id' }) + '</div>';
    return h;
  };

  PAGES.attendance = function () {
    var t = tabs('att', [['today', 'Today\'s attendance'], ['leave', 'Leave requests'], ['balance', 'Leave balance']]);
    var h = head('Attendance & Leave', 'Tuesday, 08 December 2026', '<button class="btn" data-act="newLeave">' + ic('cal') + 'Request leave</button>' + (isAdmin() ? '<button class="btn" data-act="toast" data-msg="Biometric device sync started (demo)">' + ic('refresh') + 'Sync device</button>' : ''));
    h += t.html;
    if (t.cur === 'today') {
      var c = function (s) { return S.attendance.filter(function (a) { return a.status === s; }).length; };
      h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('ok', 'ok', 'Present', c('Present'), 'checked in', '#/attendance') + kpi('clock', 'warn', 'Late', c('Late'), 'after 09:15', '#/attendance') + kpi('cal', '', 'On leave', c('On leave'), 'approved', '#/attendance') + kpi('x', 'bad', 'Absent', c('Absent'), 'no check-in', '#/attendance') + '</div>';
      h += '<div class="card">' + table([
        { t: 'Staff', v: function (a) { return '<b>' + esc(a.name) + '</b>'; } },
        { t: 'Check-in', cls: 'num', v: function (a) { return a.in; } },
        { t: 'Check-out', cls: 'num', v: function (a) { return a.out; } },
        { t: 'Site', v: function (a) { return esc(a.site); } },
        { t: 'Status', v: function (a) { return badge(a.status); } }
      ], S.attendance) + '</div>';
    } else if (t.cur === 'leave') {
      var lv = S.approvals.filter(function (a) { return a.type === 'Leave'; });
      h += '<div class="card">' + table([
        { t: 'Request', v: function (a) { return '<b>' + esc(a.title) + '</b><div class="small muted">' + a.id + '</div>'; } },
        { t: 'Staff', v: function (a) { return esc(a.requester); } },
        { t: 'Submitted', v: function (a) { return date(a.date); } },
        { t: 'Status', v: function (a) { return badge(a.status) + (a.hq ? ' ' + hqBadge(a.hq.status) : '') + (canAct(a) ? ' <span class="badge info">Your turn</span>' : ''); } }
      ], lv, { rowAct: 'openApproval', rowKey: 'id' }) + '</div>';
    } else {
      h += '<div class="card">' + table([
        { t: 'Staff', v: function (s) { return '<b>' + esc(s.name) + '</b>'; } },
        { t: 'Annual', cls: 'num', v: function (s, i) { return (20 - i % 7) + ' / 20'; } },
        { t: 'Sick', cls: 'num', v: function (s, i) { return (14 - i % 4) + ' / 14'; } },
        { t: 'Casual', cls: 'num', v: function (s, i) { return (10 - i % 3) + ' / 10'; } }
      ], S.staff.filter(function (s) { return s.type === 'National'; })) + '</div>';
    }
    return h;
  };

  function payrollBody() {
    var gross = function (p) { return p.basic + p.allow + p.ot; };
    var tot = S.payroll.reduce(function (s, p) { return s + gross(p) - p.deduct; }, 0);
    var ped = access('payroll') === 'edit';
    var h = '<div class="row wrap" style="margin-bottom:12px"><div><b>Payroll - December 2026</b><div class="small muted">Salaries are charged to projects. Posting takes the net pay off the balance (Money out shows only the total per project) and adds it to each project Staff cost line.</div></div><div class="spacer"></div><button class="btn" data-act="toast" data-msg="Payslips generated as PDF (demo)">' + ic('file') + 'Payslips</button>' + (ped && !S.payrollRun ? '<button class="btn primary" data-act="runPayroll">' + ic('coins') + 'Post payroll</button>' : '') + '</div>';
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('users', '', 'Employees', S.payroll.length, 'national staff', '#/receipts') + kpi('wallet', 'ok', 'Net payable', short(tot), 'this month', '#/receipts') + kpi('clock', 'warn', 'Overtime', money(S.payroll.reduce(function (s, p) { return s + p.ot; }, 0)), 'approved hours', '#/receipts') + kpi('coins', '', 'Status', S.payrollRun ? 'Posted' : 'Draft', S.payrollRun ? 'posted to finance' : 'not yet posted', '#/receipts') + '</div>';
    h += '<div class="card">' + table([
      { t: 'Employee', v: function (p) { return '<b>' + esc(p.name) + '</b><div class="small muted">' + p.id + '</div>'; } },
      { t: 'Charged to', v: function (p) { return '<span class="tag">' + p.project + '</span>'; } },
      { t: 'Basic', cls: 'right num', v: function (p) { return money(p.basic); } },
      { t: 'Allowances', cls: 'right num', v: function (p) { return money(p.allow); } },
      { t: 'Overtime', cls: 'right num', v: function (p) { return money(p.ot); } },
      { t: 'Deductions', cls: 'right num', v: function (p) { return money(p.deduct); } },
      { t: 'Net pay', cls: 'right num', v: function (p) { return '<b>' + money(gross(p) - p.deduct) + '</b>'; } }
    ], S.payroll) + '</div>';
    return h;
  }

  var STAGES = ['PR', 'RFQ', 'Quotation', 'PO', 'GRN', 'Invoice', 'Payment', 'Paid'];
  PAGES.procurement = function () {
    var st = ui.filter.procStage || '';
    var list = S.procurement.filter(function (p) { return !st || p.stage === st; });
    var h = head('Procurement', 'PR → RFQ → quotation comparison → PO → GRN → invoice → payment request. Click a purchase to see its quotations.', '<button class="btn primary" data-act="newPR">' + ic('plus') + 'Purchase request</button>');
    h += '<div class="pipe" style="margin-bottom:16px">' + STAGES.map(function (s) { var n = S.procurement.filter(function (p) { return p.stage === s; }).length; return '<div class="' + (st === s ? 'on' : '') + '" data-act="procStage" data-v="' + s + '"><b>' + n + '</b><span>' + s + '</span></div>'; }).join('') + '</div>';
    h += '<div class="card"><div class="toolbar"><span class="muted small">' + (st ? 'Stage: <b>' + st + '</b> · <a href="javascript:void 0" data-act="procStage" data-v="">show all</a>' : 'All stages') + '</span></div>' + table([
      { t: 'PR', v: function (p) { return '<b class="nw">' + p.id + '</b><div class="small muted nw">' + date(p.date) + '</div>'; } },
      { t: 'Items', v: function (p) { return esc(p.item); } },
      { t: 'Project', v: function (p) { return esc(pname(p.project)); } },
      { t: 'Quotations', v: qtCount },
      { t: 'Supplier', v: prSup },
      { t: 'Amount', cls: 'right num nw', v: function (p) { return money(p.amount); } },
      { t: 'Stage', v: function (p) { return '<span class="badge ' + (p.stage === 'Paid' ? 'ok' : 'info') + '">' + p.stage + '</span>'; } },
      { t: '', cls: 'right', v: prNext }
    ], list, { link: function (p) { return '#/purchase/' + p.id; }, empty: 'Nothing at this stage.' }) + '</div>';
    return h;
  };

  PAGES.suppliers = function () {
    var h = head('Suppliers', 'Supplier register with evaluation scores. Click a supplier to see its orders.', access('suppliers') === 'edit' ? '<button class="btn primary" data-act="newSupplier">' + ic('plus') + 'Add supplier</button>' : '');
    h += '<div class="card">' + table([
      { t: 'Supplier', v: function (s) { return '<b>' + esc(s.name) + '</b><div class="small muted">' + s.id + ' · ' + esc(s.city) + '</div>'; } },
      { t: 'Category', v: function (s) { return '<span class="tag">' + esc(s.category) + '</span>'; } },
      { t: 'Rating', v: function (s) { return s.rating ? '<b>' + s.rating.toFixed(1) + '</b> <span class="muted">/ 5</span>' : '<span class="muted small">Not rated</span>'; } },
      { t: 'Orders', cls: 'num', v: function (s) { return supOrders(s).length; } },
      { t: 'On-time delivery', v: function (s) { var o = supOnTime(s); return o === null ? '<span class="muted small">No deliveries yet</span>' : '<div class="row">' + barHtml(o, o < 75 ? 'bad' : o < 90 ? 'warn' : 'ok') + '<span class="small">' + o + '%</span></div>'; } },
      { t: 'Status', v: function (s) { return badge(s.status); } }
    ], S.suppliers, { rowAct: 'openSupplier', rowKey: 'id' }) + '</div>';
    return h;
  };

  PAGES.inventory = function () {
    var wh = ui.filter.wh || '';
    var whs = S.stock.map(function (s) { return s.wh; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    var list = S.stock.filter(function (s) { return !wh || s.wh === wh; });
    var h = head('Stores & Stock', 'Multi-warehouse, camp-wise stock with expiry and minimum-stock alerts.', '<button class="btn" data-act="toast" data-msg="Stock ledger exported to Excel (demo)">' + ic('down') + 'Ledger</button>' + (isAdmin() ? '<button class="btn primary" data-act="toast" data-msg="Stock transfer form (demo)">' + ic('swap') + 'Transfer stock</button>' : ''));
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('box', '', 'Stock items', S.stock.length, whs.length + ' warehouses / stores', '#/inventory') + kpi('alert', 'bad', 'Below minimum', S.stock.filter(function (s) { return s.qty < s.min; }).length, 'reorder needed', '#/inventory') + kpi('clock', 'warn', 'Expiring in 30 days', S.stock.filter(function (s) { return s.expiry !== '-' && daysTo(s.expiry) <= 30; }).length, 'use or redistribute', '#/inventory') + kpi('truck', 'ok', 'Pending GRN', S.procurement.filter(function (p) { return p.stage === 'GRN'; }).length, 'goods to receive', canSee('procurement') ? '#/procurement' : '#/inventory') + '</div>';
    h += '<div class="card"><div class="toolbar"><select class="select" data-act="filter" data-k="wh"><option value="">All warehouses</option>' + whs.map(function (w) { return '<option ' + (w === wh ? 'selected' : '') + '>' + w + '</option>'; }).join('') + '</select></div>' + table([
      { t: 'Item', v: function (s) { return '<b>' + esc(s.item) + '</b><div class="small muted">' + s.sku + '</div>'; } },
      { t: 'Warehouse', v: function (s) { return esc(s.wh); } },
      { t: 'Project', v: function (s) { return '<span class="tag">' + s.project + '</span>'; } },
      { t: 'In stock', cls: 'right num', v: function (s) { return '<b style="color:' + (s.qty < s.min ? 'var(--bad)' : 'inherit') + '">' + s.qty.toLocaleString('en-IN') + '</b> ' + s.unit; } },
      { t: 'Min', cls: 'right num', v: function (s) { return s.min.toLocaleString('en-IN'); } },
      { t: 'Expiry', v: function (s) { return expBadge(s.expiry); } },
      { t: 'Status', v: function (s) { return s.qty < s.min ? badge('Low stock') : badge('Available'); } }
    ], list) + '</div>';
    return h;
  };
  BADGE.bad.push('Low stock');

  PAGES.finance = function () {
    var t = tabs('fin', [['bva', 'Budget vs actual'], ['vouchers', 'Vouchers']]);
    var h = head('Accounts & Budgets', 'Project, department and program dimensions on every posting. Cash in hand and bank balance are in Cash Receipts.', (canSee('receipts') ? '<a class="btn" href="#/receipts">' + ic('wallet') + 'Open Cash Receipts</a>' : '') + '<button class="btn" data-act="toast" data-msg="Financial report exported (demo)">' + ic('down') + 'Export</button><button class="btn primary" data-act="toast" data-msg="New voucher form (demo)">' + ic('plus') + 'New voucher</button>');
    h += t.html;
    if (t.cur === 'bva') {
      h += '<div class="card">' + table([
        { t: 'Project', v: function (p) { return '<b>' + esc(p.name) + '</b><div class="small muted">' + p.id + '</div>'; } },
        { t: 'Budget', cls: 'right num', v: function (p) { return money(p.budget); } },
        { t: 'Actual', cls: 'right num', v: function (p) { return money(p.spent); } },
        { t: 'Remaining', cls: 'right num', v: function (p) { return money(p.budget - p.spent); } },
        { t: 'Used', v: function (p) { var b = pct(p.spent, p.budget); return '<div class="row" style="min-width:130px">' + barHtml(b, burnCls(b)) + '<span class="small">' + b + '%</span></div>'; } }
      ], S.projects, { link: function (p) { return '#/project/' + p.id; } }) + '</div>';
    } else if (t.cur === 'vouchers') {
      h += '<div class="card">' + table([
        { t: 'Voucher', v: function (v) { return '<b>' + v.id + '</b><div class="small muted">' + date(v.date) + '</div>'; } },
        { t: 'Description', v: function (v) { return esc(v.desc); } },
        { t: 'Account', v: function (v) { return esc(v.account); } },
        { t: 'Project', v: function (v) { return '<span class="tag">' + v.project + '</span>'; } },
        { t: 'Debit', cls: 'right num', v: function (v) { return v.debit ? money(v.debit) : '-'; } },
        { t: 'Credit', cls: 'right num', v: function (v) { return v.credit ? money(v.credit) : '-'; } }
      ], S.vouchers) + '</div>';
    }
    return h;
  };

  PAGES.documents = function () {
    var act = S.documents.filter(function (d) { return !d.archived; }), arc = S.documents.filter(function (d) { return d.archived; });
    var lt = tabs('doclib', [['act', 'Files', act.length], ['arc', 'Archived', arc.length]], 'act');
    var h = head('Document Library', 'Every file of the office and the projects: versions, expiry reminders, who can see it, and the archive of removed files.', access('documents') === 'edit' ? '<button class="btn primary" data-act="docUp">' + ic('plus') + 'Upload</button>' : '');
    var exp = act.filter(function (d) { return d.expiry !== '-' && daysTo(d.expiry) <= 30; });
    if (exp.length) h += '<div class="notice warn" style="margin-bottom:14px">' + ic('alert') + '<span><b>' + exp.length + ' documents expire within 30 days:</b> ' + exp.map(function (d) { return esc(d.name); }).join(', ') + '.</span></div>';
    h += lt.html + '<div class="card">' + table([
      { t: 'Document', v: function (d) { var old = docVers(d).slice(0, -1); return '<div class="row">' + ic('file') + '<div><b>' + esc(d.name) + '</b><div class="small muted">' + d.id + ' · ' + d.version + (old.length ? ' (earlier ' + old.map(function (x) { return x.v; }).join(', ') + ')' : '') + '</div>' + (d.archived ? docArchNote(d) : '') + '</div></div>'; } },
      { t: 'Type', v: function (d) { return '<span class="tag">' + esc(d.type) + '</span>'; } },
      { t: 'Project', v: function (d) { return d.project === '-' ? '-' : esc(pname(d.project)); } },
      { t: 'Owner', v: function (d) { return esc(d.owner); } },
      { t: 'Access', v: function (d) { return esc(d.access); } },
      { t: 'Expiry', v: function (d) { return expBadge(d.expiry); } },
      { t: '', cls: 'right', v: function (d) { return '<div class="row" style="justify-content:flex-end;gap:6px;flex-wrap:nowrap">' + docBtns(d) + '</div>'; } }
    ], lt.cur === 'arc' ? arc : act, { empty: lt.cur === 'arc' ? 'No removed files.' : 'No files yet.' }) + '</div>';
    return h;
  };

  PAGES.visits = function () {
    var ed = access('visits') === 'edit', up = S.visits.filter(function (v) { return v.status !== 'Completed' && (pOK(v.project) || v.by === me().name); }).sort(function (x, y) { return x.date < y.date ? -1 : 1; }), done = S.visits.filter(function (v) { return (pOK(v.project) || v.by === me().name) && v.status === 'Completed'; }).sort(function (x, y) { return x.date < y.date ? 1 : -1; });
    var h = head('Field Visits & Schedule', 'Who visits which place, when and why. Upcoming visits first.', ed ? '<button class="btn primary" data-act="newVisit">' + ic('plus') + 'Assign visit</button>' : '');
    var cols = [
      { t: 'Date', v: function (v) { return '<b>' + date(v.date) + '</b> ' + dueTag(v.date, v.status === 'Completed', true); } },
      { t: 'Place', v: function (v) { return '<b>' + esc(v.place) + '</b>' + (v.project ? '<div class="small muted">' + esc(pname(v.project)) + '</div>' : ''); } },
      { t: 'Assigned to', v: function (v) { return esc(v.by) + (v.assigner ? '<div class="small muted">by ' + esc(v.assigner) + '</div>' : ''); } },
      { t: 'Purpose', v: function (v) { return esc(v.purpose); } },
      { t: 'Status', v: function (v) { return badge(v.status); } },
      { t: '', cls: 'right', v: function (v) { return ed && v.status !== 'Completed' ? '<button class="btn sm" data-act="visitDone" data-id="' + v.id + '">' + ic('check') + 'Mark completed</button>' : ''; } }
    ];
    h += '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Upcoming</h3><span class="small muted">' + up.length + '</span></div>' + table(cols, up, { empty: 'No upcoming visits.' }) + '</div>';
    h += '<div class="card"><div class="card-h"><h3>Completed</h3><span class="small muted">' + done.length + '</span></div>' + table(cols, done, { empty: 'No completed visits yet.' }) + '</div>';
    return h;
  };

  PAGES.communication = function () {
    var h = head('Communication', 'Announcements, notices, deadline and emergency alerts by SMS, email and in-app.', '<button class="btn primary" data-act="newAnnouncement">' + ic('mega') + 'New announcement</button>');
    h += '<div class="card">' + S.announcements.map(function (a) {
      return '<div class="list-item"><div class="kpi" style="padding:0;cursor:default"><div class="ic ' + (a.type === 'Emergency' ? 'bad' : a.type === 'Deadline' ? 'warn' : '') + '">' + ic(a.type === 'Emergency' ? 'alert' : 'mega') + '</div></div><div style="flex:1"><div class="t1">' + esc(a.title) + '</div><div class="t2">' + esc(a.audience) + ' · ' + esc(a.channel) + ' · ' + date(a.date) + '</div></div>' + badge(a.type) + '</div>';
    }).join('') + '</div>';
    return h;
  };

  PAGES.assets = function () {
    var fm = canMoney(), t = tabs('ast', [['veh', 'Vehicles', S.vehicles.length], ['assets', 'Assets']].concat(fm ? [['fuel', 'Fuel cost']] : []));
    var ed = access('assets') === 'edit', btn = t.cur === 'fuel' ? (access('finance') === 'edit' ? '<button class="btn primary" data-act="newFuel">' + ic('plus') + 'Add fuel entry</button>' : '')
      : t.cur === 'veh' ? (ed ? '<button class="btn primary" data-act="newVehicle">' + ic('plus') + 'Add vehicle</button>' : '') + (isAdmin() ? '' : '<button class="btn" data-act="toast" data-msg="Vehicle requisition sent to Logistics (demo)">' + ic('car') + 'Request vehicle</button>')
      : (isAdmin() ? '<button class="btn primary" data-act="toast" data-msg="New asset form (demo)">' + ic('plus') + 'Add</button>' : '');
    var h = head('Vehicles & Assets', 'Vehicle owners, documents, service and fitness dates' + (fm ? ', fuel cost' : '') + '; asset register with custodians.', btn);
    h += t.html;
    if (t.cur === 'veh') {
      h += '<div class="card">' + table([
        { t: 'Owner / vendor', v: function (v) { var o = v.owner || {}; return '<b>' + esc(o.name || '-') + '</b><div class="small">' + (o.type === 'Rented' ? '<span class="badge warn">Rented</span>' : '<span class="badge ok">Own</span>') + (o.phone ? ' <span class="muted">' + esc(o.phone) + '</span>' : '') + '</div>'; } },
        { t: 'Vehicle', v: function (v) { return '<b>' + esc(v.name || v.id) + '</b><div class="small muted">' + v.id + ' · ' + esc(v.type) + '</div>'; } },
        { t: 'Driver', v: function (v) { return esc(v.driver); } },
        { t: 'Odometer', cls: 'right num', v: function (v) { return v.km.toLocaleString('en-IN') + ' km'; } },
        { t: 'Next service', v: function (v) { return expBadge(v.nextService); } },
        { t: 'Fitness', v: function (v) { return expBadge(v.fitness); } },
        { t: 'Status', v: function (v) { return badge(v.status); } },
        { t: 'Documents', v: function (v) { var n = (v.docs || []).length; return '<div class="row" style="flex-wrap:nowrap"><span class="small ' + (n ? '' : 'muted') + '">' + n + ' PDF</span>' + (ed ? '<button class="btn sm" data-act="vUpload" data-id="' + v.id + '">' + ic('up') + 'Upload</button>' : '') + '</div>'; } }
      ], S.vehicles, { rowAct: 'openVehicle', rowKey: 'id' }) + '</div>';
    } else if (t.cur === 'fuel') {
      var mon = today().slice(0, 7), mf = S.fuel.filter(function (f) { return f.date.slice(0, 7) === mon; }), sum = function (l, k) { return l.reduce(function (x, f) { return x + f[k]; }, 0); };
      h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('coins', 'warn', 'Fuel cost this month', money(sum(mf, 'amount')), mf.length + ' fill-ups', '#/assets') + kpi('car', '', 'Litres this month', sum(mf, 'litres').toLocaleString('en-IN') + ' L', 'all vehicles', '#/assets') +
        kpi('coins', '', 'Last month', money(sum(S.fuel.filter(function (f) { return f.date.slice(0, 7) === addDays(mon + '-01', -1).slice(0, 7); }), 'amount')), 'for comparison', '#/assets') + kpi('cal', 'ok', 'All entries', S.fuel.length, 'since ' + (S.fuel.length ? date(S.fuel.map(function (f) { return f.date; }).sort()[0]) : '-'), '#/assets') + '</div>';
      h += '<div class="grid g3"><div class="card"><div class="card-h"><h3>This month by vehicle</h3></div>' + table([
        { t: 'Vehicle', v: function (v) { return '<b>' + esc(v.name) + '</b><div class="small muted">' + v.id + '</div>'; } },
        { t: 'Cost', cls: 'right num', v: function (v) { return money(sum(mf.filter(function (f) { return f.vehicle === v.id; }), 'amount')); } }
      ], S.vehicles, { rowAct: 'openVehicle', rowKey: 'id' }) + '</div><div class="card span2"><div class="card-h"><h3>Fuel entries</h3><div class="spacer"></div><span class="small muted">Each entry is charged to the project’s Transport & logistics line</span></div>' + fuelTable(S.fuel, true) + '</div></div>';
    } else {
      h += '<div class="card">' + table([
        { t: 'Asset', v: function (a) { return '<b>' + esc(a.name) + '</b><div class="small muted">' + a.tag + '</div>'; } },
        { t: 'Location', v: function (a) { return esc(a.location); } },
        { t: 'Custodian', v: function (a) { return esc(a.custodian); } },
        { t: 'Value', cls: 'right num', v: function (a) { return money(a.value); } },
        { t: 'Status', v: function (a) { return badge(a.status); } }
      ], S.assets) + '</div>';
    }
    return h;
  };


  PAGES.users = function () {
    var t = tabs('usr', [['users', 'Users', S.sysUsers.length], ['roles', 'Roles & permissions']]);
    var h = head('Users & Roles', 'Each person’s access is set on their own page. Admin can change anyone. The money pages belong to Finance Manager and the Country Director; the Finance Manager can give them to anyone, for good or until a date.', '<button class="btn primary" data-act="newUser">' + ic('plus') + 'Invite user</button>');
    h += t.html;
    if (t.cur === 'users') {
      h += '<div class="card">' + table([
        { t: 'User', v: function (u) { return '<div class="row"><span class="avatar sm">' + initials(u.name) + '</span><div><b>' + esc(u.name) + '</b><div class="small muted">' + esc(u.email) + '</div></div></div>'; } },
        { t: 'Role', v: function (u) { var nc = u.base === 'Admin' ? 0 : Object.keys(u.custom || {}).length, nt = (u.temp || []).filter(tempActive).length; return '<span class="tag">' + esc(roleLabel(u)) + '</span>' + (nc ? ' <span class="badge info">' + nc + ' custom</span>' : '') + (nt ? ' <span class="badge violet">' + nt + ' temporary</span>' : ''); } },
        { t: 'Office', v: function (u) { return esc(u.office); } },
        { t: '2FA', v: function (u) { return u.twofa ? badge('Enabled') : '<span class="muted small">Off</span>'; } },
        { t: 'Last sign-in', v: function (u) { return esc(u.last); } },
        { t: 'Status', v: function (u) { return badge(u.status); } },
        { t: '', cls: 'right', v: function (u) { return '<div class="row" style="justify-content:flex-end"><button class="btn sm" data-act="openUser" data-id="' + u.id + '">' + ic('key') + 'Access</button>' + (canManage(u) && u.base !== 'Admin' ? '<button class="btn sm ' + (u.status === 'Active' ? 'bad' : '') + '" data-act="toggleUser" data-i="' + S.sysUsers.indexOf(u) + '">' + (u.status === 'Active' ? 'Disable' : 'Enable') + '</button>' : '') + '</div>'; } }
      ], S.sysUsers, { rowAct: 'openUser', rowKey: 'id' }) + '</div>';
    } else {
      var adm = curUser().base === 'Admin';
      h += '<div class="notice" style="margin-bottom:14px">' + ic('shield') + '<span>These are the <b>starting access</b> for each role. A person can then get more or less on their own page (Users → Access). ' + (adm ? 'Only Admin changes these templates.' : 'Only Admin can change these templates.') + '</span></div>';
      h += '<div class="card"><div class="table-wrap"><table class="t perm"><thead><tr><th>Module</th><th>Admin (Country Director)</th><th>Moderator (Coordinator)</th><th>Finance Manager</th></tr></thead><tbody>' +
        navGroups().map(function (g) {
          return '<tr class="grp"><td colspan="4">' + esc(g.sec) + '</td></tr>' + g.items.map(function (n) {
            return '<tr><td><b>' + esc(n.label) + '</b></td><td>' + lvTag('edit') + '</td>' + ['Moderator', 'Finance Manager'].map(function (b) { var l = tmplLevel(b, n.id); return '<td>' + (adm ? lvSelect('roleTpl', 'data-r="' + b + '" data-m="' + n.id + '"', l) : lvTag(l)) + '</td>'; }).join('') + '</tr>';
          }).join('');
        }).join('') + '</tbody></table></div></div>' +
        '<p class="small muted"><b>Staff</b> (everyone else) starts with Dashboard (View) and their own Tasks (Edit). Admin always has Edit everywhere. Changes save immediately and are written to the audit log.</p>';
    }
    return h;
  };
  BADGE.ok.push('Enabled');

  PAGES.workflow = function () {
    var sel = ui.filter.chain || 0, c = S.chains[sel];
    var roles = ['Department Coordinator', 'Operation Coordinator', 'Information Management Coordinator', 'Program Coordinator', 'Coordinator / Asst. Coordinator', 'Social and Cultural Development Coordinator', 'HR Manager', 'Finance Manager', 'Country Director', 'Country Coordinator'];
    var h = head('Approval Workflows', 'Change any approval chain here, without calling a developer.', '');
    h += '<div class="grid g3"><div class="card">' + S.chains.map(function (x, i) { return '<div class="list-item" data-act="pickChain" data-i="' + i + '" style="' + (i == sel ? 'background:var(--brand-50)' : '') + '"><div style="flex:1"><div class="t1">' + esc(x.name) + '</div><div class="t2">' + x.steps.length + ' steps</div></div></div>'; }).join('') + '</div>';
    h += '<div class="card span2"><div class="card-h"><div><h3>' + esc(c.name) + '</h3>' + (c.form ? '<div class="small muted">' + esc(c.form) + ', then:</div>' : '') + (c.steps.indexOf('Department Coordinator') > -1 ? '<div class="small muted">Department Coordinator = Welfare: Operation Coordinator · Education: Program Coordinator · Religious Affairs: Information Management Coordinator</div>' : '') + '</div></div><div class="card-b"><div class="chain" style="margin-bottom:18px">' + c.steps.map(function (s, i) { return '<div class="step done"><div class="dotc">' + (i + 1) + '</div>' + esc(s) + '</div>'; }).join('') + '</div><div class="chain-edit">' +
      c.steps.map(function (s, i) { return '<div class="ce"><span class="n">' + (i + 1) + '</span><b style="flex:1;font-weight:600">' + esc(s) + '</b><button class="btn sm ghost" data-act="chainMove" data-i="' + i + '" data-d="-1" ' + (i === 0 ? 'disabled' : '') + ' aria-label="Move up">' + ic('up') + '</button><button class="btn sm ghost" data-act="chainMove" data-i="' + i + '" data-d="1" ' + (i === c.steps.length - 1 ? 'disabled' : '') + ' aria-label="Move down">' + ic('dn') + '</button><button class="btn sm ghost" data-act="chainDel" data-i="' + i + '" ' + (c.steps.length < 2 ? 'disabled' : '') + ' aria-label="Remove">' + ic('trash') + '</button></div>'; }).join('') +
      '</div><div class="row" style="margin-top:14px"><select class="select" id="chainAdd">' + roles.map(function (r) { return '<option>' + r + '</option>'; }).join('') + '</select><button class="btn" data-act="chainAdd">' + ic('plus') + 'Add step</button></div></div></div></div>';
    return h;
  };

  PAGES.audit = function () {
    return head('Audit Log', 'Immutable record of every sign-in, approval and change.', '<button class="btn" data-act="toast" data-msg="Audit log exported (demo)">' + ic('down') + 'Export</button>') +
      '<div class="card">' + table([
        { t: 'Time', cls: 'num', v: function (a) { return a.time; } },
        { t: 'User', v: function (a) { return '<b>' + esc(a.user) + '</b>'; } },
        { t: 'Action', v: function (a) { return esc(a.action); } },
        { t: 'Target', v: function (a) { return esc(a.target); } },
        { t: 'IP', cls: 'num muted', v: function (a) { return a.ip; } }
      ], S.audit) + '</div>';
  };

  PAGES.settings = function () {
    var h = head('Settings', 'Organisation, localisation, notifications and security.', '<button class="btn primary" data-act="toast" data-msg="Settings saved">Save changes</button>');
    h += '<div class="grid g2"><div class="card"><div class="card-h"><h3>Organisation</h3></div><div class="card-b form-grid">' +
      fieldH('Organisation name', '<input class="input" value="Türkiye Diyanet Vakfı - Bangladesh">') + fieldH('Base currency', '<select class="select"><option>BDT (৳)</option><option>USD ($)</option><option>TRY (₺)</option></select>') +
      fieldH('Financial year starts', '<select class="select"><option>January</option><option>July</option></select>') + fieldH('Default language', '<select class="select"><option>English</option><option>বাংলা</option><option>Türkçe</option></select>') + '</div></div>' +
      '<div class="card"><div class="card-h"><h3>Security & notifications</h3></div><div class="card-b" style="display:grid;gap:12px">' +
      ['Require 2FA for Admin and Finance', 'Email approvers when a request reaches them', 'SMS alerts for emergency announcements', 'Daily stock alert digest to store keepers', 'Lock user after 5 failed sign-ins'].map(function (s, i) { return '<label class="row"><input type="checkbox" class="chk" ' + (i !== 3 ? 'checked' : '') + '> ' + s + '</label>'; }).join('') + '</div></div></div>';
    return h;
  };

  PAGES.search = function (r) {
    var q = (r.q || '').toLowerCase();
    var hit = function (s) { return String(s).toLowerCase().indexOf(q) > -1; };
    var pr = VP().filter(function (p) { return hit(p.name + p.id + p.camps.join(' ')); });
    var st = S.staff.filter(function (s) { return hit(s.name + s.title); });
    var ap = S.approvals.filter(function (a) { return hit(a.title + a.id + a.requester); });
    var h = head('Search results', 'for “' + esc(r.q) + '”');
    h += '<div class="grid g3"><div class="card"><div class="card-h"><h3>Projects</h3></div>' + (pr.map(function (p) { return '<div class="list-item" data-act="go" data-href="#/project/' + p.id + '"><div><div class="t1">' + esc(p.name) + '</div><div class="t2">' + p.id + '</div></div></div>'; }).join('') || '<div class="empty">None</div>') + '</div>';
    h += '<div class="card"><div class="card-h"><h3>Staff</h3></div>' + (st.map(function (s) { return '<div class="list-item" data-act="openStaff" data-i="' + s.id + '"><div><div class="t1">' + esc(s.name) + '</div><div class="t2">' + esc(s.title) + '</div></div></div>'; }).join('') || '<div class="empty">None</div>') + '</div>';
    h += '<div class="card"><div class="card-h"><h3>Approvals</h3></div>' + (ap.map(function (a) { return '<div class="list-item" data-act="openApproval" data-id="' + a.id + '"><div><div class="t1">' + esc(a.title) + '</div><div class="t2">' + a.id + ' · ' + a.status + '</div></div></div>'; }).join('') || '<div class="empty">None</div>') + '</div></div>';
    return h;
  };

  // ---------- Overlays ----------
  function closeOverlay() { var o = document.getElementById('overlay'); if (o) o.remove(); ui.dropdown = null; var d = document.getElementById('dd'); if (d) d.remove(); }
  function overlay(inner, center) { closeOverlay(); var o = document.createElement('div'); o.id = 'overlay'; o.className = 'overlay' + (center ? ' center' : ''); o.innerHTML = inner; o.addEventListener('click', function (e) { if (e.target === o) closeOverlay(); }); document.body.appendChild(o); var f = o.querySelector('input,select,textarea'); if (f && center) f.focus(); }

  function fieldH(label, input, full) { return '<div class="field ' + (full ? 'full' : '') + '"><label>' + label + '</label>' + input + '</div>'; }
  function opts(list, sel) { return list.map(function (x) { var v = Array.isArray(x) ? x[0] : x, l = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(v) + '" ' + (v === sel ? 'selected' : '') + '>' + esc(l) + '</option>'; }).join(''); }
  function projOpts(sel) { return opts(VP().filter(function (p) { return p.status !== 'Completed'; }).map(function (p) { return [p.id, p.id + ' - ' + p.name]; }), sel); }

  // ---------- Searchable picker: projects and people (type to filter, several people allowed) ----------
  function staffItems() { return S.staff.map(function (s) { return [s.name, s.name, s.title + ' · ' + s.dept]; }); }
  function projItems() { return VP().filter(function (p) { return p.status !== 'Completed'; }).map(function (p) { return [p.id, p.name, p.id + ' · ' + prjWord(p)]; }); }
  function picker(name, items, o) {
    o = o || {}; var vals = [].concat(o.value == null ? [] : o.value).filter(Boolean);
    function lab(v) { var it = items.filter(function (x) { return x[0] === v; })[0]; return it ? it[1] : v; }
    return '<div class="pk"' + (o.multi ? ' data-multi="1"' : '') + (o.req ? ' data-req="' + esc(o.what || name) + '"' : '') + '>' +
      '<input type="hidden" name="' + name + '" value="' + esc(vals.join('|')) + '">' +
      (o.multi ? '<div class="pk-chips">' + vals.map(function (v) { return pkChip(v, lab(v)); }).join('') + '</div>' : '') +
      '<div class="pk-box">' + ic('search') + '<input class="input pk-q" autocomplete="off" placeholder="' + esc(o.ph || 'Type to search') + '" value="' + (o.multi || !vals[0] ? '' : esc(lab(vals[0]))) + '"></div>' +
      '<div class="pk-list hidden">' + items.map(function (x) { return '<div class="pk-opt" data-act="pkPick" data-v="' + esc(x[0]) + '" data-l="' + esc(x[1]) + '" data-s="' + esc((x[0] + ' ' + x[1] + ' ' + (x[2] || '')).toLowerCase()) + '"><b>' + esc(x[1]) + '</b>' + (x[2] ? '<span>' + esc(x[2]) + '</span>' : '') + '</div>'; }).join('') + '<div class="pk-none hidden">No match</div></div></div>';
  }
  function pkChip(v, l) { return '<span class="pk-chip" data-v="' + esc(v) + '">' + esc(l) + '<button type="button" data-act="pkDel" aria-label="Remove ' + esc(l) + '">' + ic('x') + '</button></span>'; }
  function pkVals(pk) { var h = pk.querySelector('input[type=hidden]'); return h.value ? h.value.split('|') : []; }
  function pkFilter(pk) {
    var q = pk.querySelector('.pk-q').value.toLowerCase().trim(), sel = pkVals(pk), n = 0;
    if (!pk.dataset.multi && sel[0]) q = ''; // a chosen single value shows the whole list again
    pk.querySelectorAll('.pk-opt').forEach(function (o) { var show = (!q || o.dataset.s.indexOf(q) > -1) && !(pk.dataset.multi && sel.indexOf(o.dataset.v) > -1); o.classList.toggle('hidden', !show); if (show) n++; });
    pk.querySelector('.pk-none').classList.toggle('hidden', n > 0);
  }
  function pkOpen(pk) { pkFilter(pk); pk.querySelector('.pk-list').classList.remove('hidden'); }
  function pkCloseAll(except) {
    document.querySelectorAll('.pk-list:not(.hidden)').forEach(function (l) {
      var pk = l.closest('.pk'); if (pk === except) return; l.classList.add('hidden');
      if (!pk.dataset.multi && !pkVals(pk)[0]) pk.querySelector('.pk-q').value = '';
    });
  }
  var pkPick = function (el) {
    var pk = el.closest('.pk'), h = pk.querySelector('input[type=hidden]'), q = pk.querySelector('.pk-q');
    pk.classList.remove('err');
    if (pk.dataset.multi) { var v = pkVals(pk); if (v.indexOf(el.dataset.v) < 0) { v.push(el.dataset.v); pk.querySelector('.pk-chips').insertAdjacentHTML('beforeend', pkChip(el.dataset.v, el.dataset.l)); } h.value = v.join('|'); q.value = ''; pkFilter(pk); q.focus(); }
    else { h.value = el.dataset.v; q.value = el.dataset.l; pk.querySelector('.pk-list').classList.add('hidden'); }
  };
  var pkDel = function (el) { var pk = el.closest('.pk'), c = el.closest('.pk-chip'); pk.querySelector('input[type=hidden]').value = pkVals(pk).filter(function (v) { return v !== c.dataset.v; }).join('|'); c.remove(); pkFilter(pk); };
  document.addEventListener('focusin', function (e) { var q = e.target; if (!q.classList || !q.classList.contains('pk-q')) return; var pk = q.closest('.pk'); pkCloseAll(pk); pkOpen(pk); if (!pk.dataset.multi) q.select(); });
  document.addEventListener('input', function (e) { var q = e.target; if (!q.classList || !q.classList.contains('pk-q')) return; var pk = q.closest('.pk'); if (!pk.dataset.multi) pk.querySelector('input[type=hidden]').value = ''; pkOpen(pk); });
  document.addEventListener('mousedown', function (e) { var pk = e.target.closest && e.target.closest('.pk'); pkCloseAll(pk); });
  document.addEventListener('keydown', function (e) {
    var q = e.target; if (!q.classList || !q.classList.contains('pk-q')) return;
    if (e.key === 'Enter') { e.preventDefault(); var f = q.closest('.pk').querySelector('.pk-opt:not(.hidden)'); if (f) pkPick(f); }
    if (e.key === 'Escape') { e.stopPropagation(); q.closest('.pk').querySelector('.pk-list').classList.add('hidden'); }
  }, true);
  function pkMissing(root) { return Array.prototype.filter.call(root.querySelectorAll('.pk[data-req]'), function (pk) { return !pkVals(pk).length; })[0]; }
  function pkFlag(pk) { pk.classList.add('err'); pk.querySelector('.pk-q').focus(); toast('Choose ' + pk.dataset.req); }

  // ---------- Who assigned whom ----------
  function ownersOf(x) { return x.owners || (x.owner ? [x.owner] : []); }
  function assignLine(x) { return (x.by ? '<b>' + esc(x.by) + '</b> → ' : '') + esc(ownersOf(x).join(', ')) + (x.at ? ' · ' + date(x.at) : ''); }
  function staffTitle(n) { var s = S.staff.filter(function (x) { return x.name === n; })[0]; return s ? s.title : ''; }
  function teamOf(p) {
    if (p.team) return p.team;
    var t = [{ n: p.manager, r: 'Project manager', by: 'Afzalur Rahman', at: p.start }], seen = [p.manager];
    S.activities.concat(S.tasks).forEach(function (x) { if (x.project !== p.id) return; ownersOf(x).forEach(function (n) { if (seen.indexOf(n) < 0) { seen.push(n); t.push({ n: n, r: 'Member', by: x.by || 'Rafiqul Islam', at: x.at || p.start }); } }); });
    return t;
  }
  function teamCard(p) {
    var tm = teamOf(p);
    return '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Project team</h3><span class="small muted">' + tm.length + ' people</span><div class="spacer"></div>' + (access('projects') === 'edit' || p.manager === me().name ? '<button class="btn sm" data-act="changeManager" data-id="' + p.id + '">' + ic('swap') + 'Change manager</button><button class="btn sm primary" data-act="assignPerson" data-id="' + p.id + '">' + ic('plus') + 'Assign person</button>' : '') + '</div>' +
      table([
        { t: 'Name', v: function (m) { return '<div class="row"><span class="avatar sm">' + initials(m.n) + '</span><div><b>' + esc(m.n) + '</b><div class="small muted">' + esc(staffTitle(m.n)) + '</div></div></div>'; } },
        { t: 'Role in project', v: function (m) { return m.r === 'Project manager' ? '<span class="badge info">Project manager</span>' : esc(m.r); } },
        { t: 'Assigned', v: function (m) { return '<span class="small"><b>' + esc(m.by) + '</b> → ' + esc(m.n) + ' · ' + date(m.at) + '</span>'; } },
        { t: '', cls: 'right', v: function (m, i) { return m.r === 'Project manager' ? '' : '<button class="btn sm ghost" data-act="removeMember" data-id="' + p.id + '" data-n="' + esc(m.n) + '" title="Remove from project">' + ic('x') + '</button>'; } }
      ], tm) + '</div>';
  }

  var formCb = null;
  function form(title, sub, fields, submitLabel, cb) {
    formCb = cb;
    overlay('<form class="modal" id="mform"><div class="dh"><div style="flex:1"><h3>' + title + '</h3>' + (sub ? '<div class="small muted" style="margin-top:3px">' + sub + '</div>' : '') + '</div><button type="button" class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div><div class="db"><div class="form-grid">' + fields + '</div></div><div class="df"><button type="button" class="btn" data-act="close">Cancel</button><button class="btn primary" type="submit">' + submitLabel + '</button></div></form>', true);
  }
  function formVals() { var v = {}; document.querySelectorAll('#mform [name]').forEach(function (el) { v[el.name] = el.type === 'checkbox' ? (el.checked ? 'on' : '') : el.type === 'file' ? Array.prototype.map.call(el.files || [], function (f) { return f.name; }).join('|') : el.value; }); return v; }

  function openApproval(id) {
    var a = S.approvals.filter(function (x) { return x.id === id; })[0]; if (!a) return;
    var steps = a.chain.map(function (s, i) {
      var cls = i < a.step ? 'done' : i === a.step ? (a.status === 'Rejected' ? 'bad' : a.status === 'Returned' ? 'ret' : a.status === 'Approved' ? 'done' : 'cur') : '';
      if (a.status === 'Approved') cls = 'done';
      return '<div class="step ' + cls + '"><div class="dotc">' + (cls === 'done' ? '✓' : cls === 'bad' ? '✕' : cls === 'ret' ? '↺' : i + 1) + '</div>' + esc(s) + '</div>';
    }).join('');
    var act = canAct(a);
    var hist = '<div><b>' + esc(a.requester) + '</b> submitted the request<div class="small muted">' + date(a.date) + '</div></div>';
    for (var i = 0; i < Math.min(a.step, a.chain.length); i++) { var lg = (a.log || [])[i]; hist += '<div><b>' + esc(a.chain[i]) + '</b> approved' + (lg ? ' (' + esc(lg[1]) + ')' : '') + '<div class="small muted">' + date(lg ? lg[2] : a.date) + '</div></div>'; }
    if (a.remark) hist += '<div><b>' + esc(a.status) + '</b> by ' + esc(a.chain[Math.min(a.step, a.chain.length - 1)]) + ': “' + esc(a.remark) + '”</div>';
    overlay('<div class="drawer"><div class="dh"><div style="flex:1"><div class="small muted">' + a.id + ' · ' + a.type + ' request</div><h3 style="margin-top:4px">' + esc(a.title) + '</h3><div style="margin-top:8px">' + badge(a.status) + (a.priority === 'High' ? ' ' + badge('High') : '') + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div>' +
      '<div class="db"><div class="section-t" style="margin-top:0">Approval chain</div><div class="chain">' + steps + '</div>' +
      '<div class="section-t">Details</div><dl class="kv"><dt>Requested by</dt><dd>' + esc(a.requester) + '</dd><dt>Project</dt><dd>' + (a.project !== '-' ? '<a href="#/project/' + a.project + '">' + esc(pname(a.project)) + '</a>' : '-') + '</dd><dt>Amount</dt><dd>' + (a.amount ? money(a.amount) : '-') + '</dd><dt>Budget line</dt><dd>' + esc(a.budgetLine) + '</dd><dt>Submitted</dt><dd>' + date(a.date) + '</dd></dl>' +
      (a.req ? '<div class="row wrap" style="margin-top:14px"><button class="btn sm" data-act="openReq" data-id="' + a.req + '">' + ic('list') + 'Open requisition</button><button class="btn sm" data-act="printReq" data-id="' + a.req + '">' + ic('print') + 'Requisition letter</button></div>' : '') +
      (a.type === 'Distribution' ? letterStatus(a.project) : '') +
      (a.type === 'Project' && a.project !== '-' ? '<div class="row wrap" style="margin-top:14px"><button class="btn sm" data-act="openPPF" data-id="' + a.project + '">' + ic('file') + 'Open project PPF</button></div>' : '') +
      aprQuotes(a) +
      '<div class="section-t">Attachments</div>' + (a.docs.length ? a.docs.map(function (d) { return '<div class="file">' + ic('file') + esc(d) + '<div class="spacer"></div><button class="btn sm ghost" data-act="toast" data-msg="Preview of ' + esc(d) + ' (demo)">' + ic('eye') + '</button></div>'; }).join('') : '<p class="muted small">No attachments.</p>') +
      '<div class="section-t">History</div><div class="timeline">' + hist + '</div>' + hqPanel(a) +
      (act ? '<div class="section-t">Remarks</div><textarea class="input" id="remark" rows="3" style="width:100%" placeholder="Optional for approve, required for return or reject"></textarea>' : (a.status === 'Pending' ? '<div class="notice" style="margin-top:18px">' + ic('clock') + '<span>Waiting for <b>' + esc(curStep(a)) + '</b>. ' + (isAdmin() ? 'First-level steps are handled by moderators.' : 'You will be notified when it moves.') + '</span></div>' : '')) +
      '</div>' + (act ? '<div class="df"><button class="btn bad" data-act="decide" data-id="' + a.id + '" data-d="Rejected">Reject</button><button class="btn warn" data-act="decide" data-id="' + a.id + '" data-d="Returned">Return</button>' + (a.type === 'Project' ? '<button class="btn" data-act="decide" data-id="' + a.id + '" data-d="Deferred">Defer</button>' : '') + '<button class="btn ok" data-act="decide" data-id="' + a.id + '" data-d="Approved">' + ic('ok') + 'Approve</button></div>' : '') + '</div>');
  }

  function openStaff(id) {
    var s = S.staff.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    overlay('<div class="drawer"><div class="dh"><span class="avatar" style="width:48px;height:48px;font-size:16px">' + initials(s.name) + '</span><div style="flex:1"><h3>' + esc(s.name) + '</h3><div class="small muted">' + esc(s.title) + ' · ' + s.id + '</div><div style="margin-top:6px">' + badge(s.status) + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div><div class="db">' +
      '<dl class="kv"><dt>Department</dt><dd>' + esc(s.dept) + '</dd><dt>Location</dt><dd>' + esc(s.location) + '</dd><dt>Staff type</dt><dd>' + s.type + '</dd><dt>Joined</dt><dd>' + date(s.joined) + '</dd>' + (isAdmin() && s.salary ? '<dt>Gross salary</dt><dd>' + money(s.salary) + '</dd>' : '') + '</dl>' +
      '<div class="section-t">Leave balance</div><div class="grid g3"><div class="card card-b"><div class="small muted">Annual</div><b>14 / 20</b></div><div class="card card-b"><div class="small muted">Sick</div><b>12 / 14</b></div><div class="card card-b"><div class="small muted">Casual</div><b>8 / 10</b></div></div>' +
      '<div class="section-t">Documents</div><div class="file">' + ic('file') + 'Appointment letter.pdf</div><div class="file">' + ic('file') + 'NID copy.pdf</div>' +
      (isAdmin() ? '<div class="section-t">HR actions</div><div class="row wrap"><button class="btn sm" data-act="toast" data-msg="Increment form (demo)">Increment</button><button class="btn sm" data-act="toast" data-msg="Training record (demo)">Training</button><button class="btn sm" data-act="toast" data-msg="Performance review (demo)">Performance review</button></div>' : '') +
      '</div></div>');
  }

  function toast(msg) {
    var b = document.getElementById('toasts'); if (!b) { b = document.createElement('div'); b.id = 'toasts'; b.className = 'toast-box'; document.body.appendChild(b); }
    var t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ic('ok') + '<span>' + esc(msg) + '</span>'; b.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }
  function audit(action, target) { S.audit.unshift({ time: today() + ' ' + new Date().toTimeString().slice(0, 5), user: me().name, action: action, target: target, ip: '127.0.0.1' }); }

  // ---------- Actions ----------
  var ACT = {
    go: function (el) { location.hash = el.dataset.href; },
    close: closeOverlay,
    m3: function (el) { var p = el.parentNode, o = !p.classList.contains('open'); m3Close(); p.classList.toggle('open', o); el.setAttribute('aria-expanded', o); },
    menu: function () { if (UIV === 3 || window.innerWidth <= 860) document.getElementById('side').classList.toggle('open'); else { ui.sideOff = !ui.sideOff; document.querySelector('.shell').classList.toggle('side-off', ui.sideOff); } },
    pickrole: function (el) { ui.loginRole = el.dataset.r; render(); },
    login: function () { role = ui.loginRole || 'admin'; safeSet(ROLE, role); location.hash = '#/dashboard'; render(); toast('Signed in as ' + me().name); },
    logout: function () { role = null; safeSet(ROLE, null); location.hash = ''; render(); },
    switchRole: function (el) { var r = el && el.dataset && el.dataset.r; role = S.users[r] ? r : isAdmin() ? 'moderator' : 'admin'; ui.loginRole = role; safeSet(ROLE, role); location.hash = '#/dashboard'; render(); toast('Now viewing as ' + roleName(role)); },
    reset: function () { S = clone(window.SEED); save(); render(); toast('Demo data reset'); },
    tab: function (el) { ui.tab[el.dataset.k] = el.dataset.v; render(); },
    navMod: function (el) { var m = el.parentNode, o = !m.classList.contains('open'); m.classList.toggle('open', o); (ui.navOpen = ui.navOpen || {})[el.dataset.s] = o; },
    goDept: function (el) { ui.tab.dept = el.dataset.v; location.hash = '#/programs'; },
    goPrjTab: function (el) { ui.tab.prj = el.dataset.t; location.hash = '#/project/' + el.dataset.id; },
    toast: function (el) { toast(el.dataset.msg); },
    usermenu: function () {
      if (document.getElementById('dd')) { closeOverlay(); return; }
      var d = document.createElement('div'); d.id = 'dd'; d.className = 'dropdown';
      d.innerHTML = '<div class="lbl">Signed in as</div><div style="padding:2px 10px 8px"><b>' + esc(me().name) + '</b><div class="small muted">' + esc(me().email) + '</div></div><hr>' +
        ['admin', 'moderator', 'finance'].filter(function (r) { return r !== role && S.users[r]; }).map(function (r) { return '<button data-act="switchRole" data-r="' + r + '">' + ic('swap') + 'Switch to ' + roleName(r) + ' view</button>'; }).join('') + '<button data-act="reset">' + ic('refresh') + 'Reset demo data</button><hr><button data-act="logout">' + ic('logout') + 'Sign out</button>';
      document.body.appendChild(d);
    },
    notif: function () {
      if (document.getElementById('dd')) { closeOverlay(); return; }
      var d = document.createElement('div'); d.id = 'dd'; d.className = 'dropdown'; d.style.minWidth = '320px'; d.style.right = '70px';
      var mine = myNotifs();
      d.innerHTML = '<div class="lbl row">Notifications' + (myUnread() ? ' · ' + myUnread() + ' unread<span class="spacer"></span><a href="#" class="small" data-act="notifAllRead">Mark all read</a>' : '') + '</div>' + (mine.length ? mine.slice(0, 12).map(function (n) { var un = !isRead(n); return '<button class="' + (un ? 'unread' : '') + '" data-act="notifOpen" data-id="' + n.id + '"><span class="ndot' + (un ? ' on' : '') + '"></span><span style="flex:1"><span style="display:block">' + esc(n.text) + '</span><span class="small muted">' + esc(nWhen(n)) + '</span></span></button>'; }).join('') : '<div class="empty">No notifications.</div>');
      document.body.appendChild(d);
    },
    openApproval: function (el) { openApproval(el.dataset.id || el.dataset.i); },
    openStaff: function (el) { openStaff(el.dataset.i); },
    decide: function (el) {
      var a = S.approvals.filter(function (x) { return x.id === el.dataset.id; })[0], d = el.dataset.d, rm = (document.getElementById('remark') || {}).value || '';
      if (d !== 'Approved' && !rm.trim()) { var r = document.getElementById('remark'); r.style.borderColor = 'var(--bad)'; r.placeholder = 'Please write a remark to ' + d.toLowerCase().replace(/e?d$/, '') + ' this request'; r.focus(); return; }
      var stepName = curStep(a);
      if (d === 'Approved') { (a.log = a.log || [])[a.step] = [stepName, me().name, today()]; a.step++; if (a.step >= a.chain.length) a.status = 'Approved'; }
      else { a.status = d; a.remark = rm; }
      afterDecide(a, stepName, d, rm);
      if (a.status !== 'Pending') notify(a.requester, 'Your request was ' + (a.status === 'Approved' ? 'approved' : a.status.toLowerCase()) + ' by ' + me().name + ': ' + a.title + (rm ? ' (“' + rm + '”)' : ''), 'apr:' + a.id, null, 'decision');
      if (a.status === 'Approved' && !a.hq && hqNeeded(a)) hqFlag(a);
      audit(d === 'Approved' ? 'Approved' : d, a.id + ' (' + stepName + ')');
      save(); render();
      toast(d === 'Approved' ? (a.status === 'Approved' ? a.id + ' fully approved' + (a.hq ? '. Ready for the Country Director to send to HQ' : '') : a.id + ' approved, sent to ' + curStep(a)) : a.id + ' ' + d.toLowerCase());
    },
    filter: function () {},
    procStage: function (el) { ui.filter.procStage = el.dataset.v; render(); },
    advanceProc: function (el) { var p = S.procurement.filter(function (x) { return x.id === el.dataset.id; })[0], nx = STAGES[STAGES.indexOf(p.stage) + 1];
      if (preOrder(p)) return;
      if (nx === 'GRN') p.delivered = today();
      p.stage = nx; audit('Moved to ' + p.stage, p.id); save(); render(); toast(p.id + ' moved to ' + p.stage); },
    moveTask: function (el) { var c = ['To do', 'In progress', 'Review', 'Done'], t = S.tasks.filter(function (x) { return x.id === el.dataset.id; })[0], nx = c[(c.indexOf(t.col) + 1) % 4]; if (nx === 'Done') { taskDone(t); return; } t.col = nx; save(); render(); toast('“' + t.title + '” → ' + t.col); },
    doneActivity: function (el) { S.activities.forEach(function (a) { if (a.name === el.dataset.n) a.status = 'Done'; }); save(); render(); toast('Activity marked done'); },
    completeDist: function (el) { var d = S.distributions.filter(function (x) { return x.id === el.dataset.id; })[0]; d.status = 'Completed'; var p = project(d.project); if (p) p.beneficiaries += d.households; audit('Completed distribution', d.id); save(); render(); toast(d.id + ' completed: stock reduced, ' + d.households.toLocaleString('en-IN') + ' households added'); },
    submitProject: function (el) {
      var p = project(el.dataset.id); submitProjectObj(p); save(); render(); toast(p.id + ' submitted, waiting for ' + curStep(prjApproval(p)));
    },
    openPPF: function (el) { ui.tab.prj = 'ppf'; closeOverlay(); location.hash = '#/project/' + el.dataset.id; render(); },
    hqDecision: function (el) {
      var p = project(el.dataset.id);
      form('Record HQ decision', p.id + ' · ' + esc(p.name) + (p.hqReg ? ' · sent as ' + p.hqReg : ''),
        fieldH('HQ decision', '<select class="select" name="dec">' + opts(['Approved', 'Deferred', 'Rejected']) + '</select>') +
        fieldH('Decision date', '<input class="input" type="date" name="d" value="' + today() + '">') +
        fieldH('HQ letter / reference', '<input class="input" name="ref" placeholder="e.g. TDV-HQ-2026-3402">', true), 'Save decision',
        function (v) { hqApply(p, v.dec, v.d, v.ref); save(); render(); toast(p.id + ': HQ ' + v.dec.toLowerCase() + (v.dec === 'Approved' ? ', project is now Ongoing' : '')); });
    },
    completeProject: function (el) {
      var p = project(el.dataset.id); p.status = 'Completed'; p.progress = 100; p.completed = today(); var cr = prjReg(p); if (cr && cr.status !== 'Project Implemented') { cr.status = 'Project Implemented'; cr.history.push([today(), 'Project Implemented']); } hist(p, 'Project implemented. ' + ppfNo(p) + ' is ready as PDF');
      audit('Completed project', p.id); save(); ui.tab.prj = 'ppf'; render(); toast(p.id + ' completed. ' + ppfNo(p) + ' is ready to download');
    },
    runPayroll: function () { if (S.payrollRun) { toast('December 2026 payroll is already posted'); return; } S.payrollRun = true; var by = {}; S.payroll.forEach(function (p) { by[p.project] = (by[p.project] || 0) + p.basic + p.allow + p.ot - p.deduct; }); S.cash = S.cash || []; Object.keys(by).forEach(function (pid) { S.cash.unshift({ id: nextId('CB-', S.cash, 'id', 3), dir: 'out', date: today(), project: pid, amount: by[pid], kind: 'Payroll', line: 'Staff cost', payee: 'Salaries', note: 'December 2026', by: me().name }); }); audit('Posted payroll', 'December 2026'); save(); render(); toast('Payroll posted: money out in Cash Receipts and Staff cost on each project'); },
    toggleUser: function (el) { var u = S.sysUsers[+el.dataset.i]; u.status = u.status === 'Active' ? 'Disabled' : 'Active'; audit(u.status === 'Active' ? 'Enabled user' : 'Disabled user', u.email); save(); render(); toast(u.name + ' ' + u.status.toLowerCase()); },
    permOld: function (el) { S.perms[el.dataset.r][+el.dataset.m] = el.checked ? 1 : 0; audit('Changed permission', el.dataset.r + ' / ' + S.permModules[+el.dataset.m]); save(); toast('Permission updated for ' + el.dataset.r); },
    pickChain: function (el) { ui.filter.chain = +el.dataset.i; render(); },
    chainMove: function (el) { var c = S.chains[ui.filter.chain || 0].steps, i = +el.dataset.i, j = i + (+el.dataset.d); var t = c[i]; c[i] = c[j]; c[j] = t; audit('Changed approval chain', S.chains[ui.filter.chain || 0].name); save(); render(); },
    chainDel: function (el) { S.chains[ui.filter.chain || 0].steps.splice(+el.dataset.i, 1); audit('Changed approval chain', S.chains[ui.filter.chain || 0].name); save(); render(); toast('Step removed'); },
    chainAdd: function () { var v = document.getElementById('chainAdd').value; S.chains[ui.filter.chain || 0].steps.push(v); audit('Changed approval chain', S.chains[ui.filter.chain || 0].name); save(); render(); toast(v + ' added to the chain'); },

    newProject: function () { ui.editPrj = null; location.hash = '#/project/new'; render(); },
    editProject: function (el) { ui.editPrj = el.dataset.id; location.hash = '#/project/new'; render(); },
    copyProject: function (el) {
      var o = project(el.dataset.id), id = nextId('PRJ-' + today().slice(0, 4) + '-', S.projects, 'id', 3);
      var n = { id: id, name: o.name, program: o.program, camps: o.camps.slice(), budget: o.budget, spent: 0, status: 'Draft', progress: 0, start: o.start, end: o.end, manager: o.manager, beneficiaries: 0, target: o.target, ppf: JSON.parse(JSON.stringify(ppfOf(o))), history: [], team: [{ n: o.manager, r: 'Project manager', by: me().name, at: today() }] };
      delete n.ppf.missing; n.ppf.docs = {};
      hist(n, 'New draft copied from ' + o.id + ' (rejected)'); hist(o, 'Copied to a new draft ' + id);
      S.projects.unshift(n); audit('Copied project', o.id + ' → ' + id); save(); location.hash = '#/project/' + id; render(); toast(id + ' created as a draft. Edit the details, then submit it.');
    },
    newPR: function () {
      form('New purchase request', 'Goes to the coordinator of the department, Finance, then the Country Director. Above ৳10,00,000 the Country Director then sends it to HQ.',
        fieldH('Items', '<input class="input" name="item" required placeholder="e.g. Hygiene kits x 1,000">', true) +
        fieldH('Project', picker('project', projItems(), { value: '', req: true, what: 'a project', ph: 'Search project by name or code' }), true) +
        fieldH('Estimated amount (BDT)', '<input class="input" name="amount" type="number" min="0" required placeholder="850000">') +
        fieldH('Needed by', '<input class="input" name="date" type="date" value="2026-12-30">') +
        fieldH('Justification', '<textarea class="input" name="why" rows="3" placeholder="Why is this needed?"></textarea>', true), 'Submit request',
        function (v) {
          var id = nextId('PR-', S.procurement);
          S.procurement.unshift({ id: id, item: v.item, project: v.project, amount: +v.amount, stage: 'PR', supplier: '-', date: today() });
          var chain = purchaseChain(v.project);
          S.approvals.unshift({ id: nextId('APR-', S.approvals), type: 'Purchase', title: id + ': ' + v.item, project: v.project, requester: me().name, amount: +v.amount, date: today(), chain: chain, step: firstByMod(chain) ? 1 : 0, log: firstByMod(chain) ? [[chain[0], me().name, today()]] : [], status: 'Pending', budgetLine: 'Checked against project budget', docs: [], priority: 'Normal' });
          audit('Created', id); save(); if (canSee('procurement')) location.hash = '#/procurement'; render(); toast(id + ' submitted for approval');
        });
    },
    newLeave: function () {
      form('Leave request', 'Goes to your supervisor, then HR.',
        fieldH('Leave type', '<select class="select" name="type">' + opts(['Annual leave', 'Sick leave', 'Casual leave', 'Maternity / paternity leave']) + '</select>') +
        fieldH('Days', '<input class="input" name="days" type="number" min="1" value="2">') +
        fieldH('From', '<input class="input" name="from" type="date" value="2026-12-16">') +
        fieldH('To', '<input class="input" name="to" type="date" value="2026-12-17">') +
        fieldH('Reason', '<textarea class="input" name="reason" rows="2"></textarea>', true), 'Submit',
        function (v) {
          S.approvals.unshift({ id: nextId('APR-', S.approvals), type: 'Leave', title: v.type + ', ' + v.days + ' days (' + date(v.from).slice(0, 6) + ' - ' + date(v.to).slice(0, 6) + ')', project: '-', requester: me().name, amount: 0, date: today(), chain: isAdmin() ? ['HR Manager'] : ['HR Manager'], step: 0, status: 'Pending', budgetLine: 'Leave balance: 14 days', docs: [], priority: 'Normal' });
          save(); render(); toast('Leave request sent to HR');
        });
    },
    newTask: function (el) {
      var pre = (el && el.dataset) || {}, ty = pre.type || 'General', pp = pre.project ? project(pre.project) : null;
      form('New task', ty === 'General' ? '' : TT_NAME[ty] + ' is a recommended task. A letter upload is required to mark it done.',
        fieldH('Task type', '<select class="select" name="type">' + ['General', 'CiC', 'RRRC'].map(function (k) { return '<option value="' + k + '"' + (k === ty ? ' selected' : '') + '>' + TT_NAME[k] + (k === 'General' ? '' : ' (Recommended)') + '</option>'; }).join('') + '</select>') +
        fieldH('Priority', '<select class="select" name="pri">' + opts(['Normal', 'High', 'Low'], ty === 'General' ? 'Normal' : 'High') + '</select>') +
        fieldH('Title', '<input class="input" name="title" required value="' + (ty !== 'General' && pp ? esc(TT_NAME[ty] + ' - ' + pp.name) : '') + '">', true) +
        fieldH('Purpose *', '<input class="input" name="purpose" required placeholder="e.g. Monitoring visit, Pre-distribution check, Meeting with CiC" value="' + (ty !== 'General' ? 'Permission letter for the distribution' : '') + '">', true) +
        fieldH('Project', picker('project', projItems(), { value: pre.project || '', req: true, what: 'a project', ph: 'Search project by name or code' }), true) +
        fieldH('Assign to (one or more)', picker('owners', staffItems(), { multi: true, req: true, what: 'who does the task', ph: 'Search staff by name or title', value: pp && ty !== 'General' ? pp.manager : '' }), true) +
        fieldH('Assigned by', '<input class="input" value="' + esc(me().name) + ' · ' + date(today()) + '" readonly>') +
        fieldH('Deadline *', '<input class="input" name="due" type="date" required value="2026-12-20">'), 'Create task',
        function (v) { var ow = v.owners.split('|'), tk = { id: nextId('T-', S.tasks, 'id', 3), title: v.title, purpose: v.purpose.trim(), type: v.type, project: v.project, owners: ow, by: me().name, at: today(), due: v.due, col: 'To do', pri: v.pri }; S.tasks.unshift(tk); notify(ow, '“' + v.title + '” was assigned to you by ' + me().name, '#/tasks', null, 'assign'); var tp = project(v.project); if (tp) hist(tp, (v.type === 'General' ? 'Task' : TT_NAME[v.type] + ' task') + ' "' + v.title + '" assigned to ' + ow.join(', ')); audit('Assigned task', tk.id + ' → ' + ow.join(', ')); save(); render(); toast('Task created and assigned to ' + ow.join(', ')); });
    },
    newActivity: function (el) {
      form('New activity', esc(pname(el.dataset.id)),
        fieldH('Activity', '<input class="input" name="name" required>', true) +
        fieldH('Assign to (one or more)', picker('owners', staffItems(), { multi: true, req: true, what: 'who does the activity', ph: 'Search staff by name or title' }), true) +
        fieldH('Assigned by', '<input class="input" value="' + esc(me().name) + ' · ' + date(today()) + '" readonly>') +
        fieldH('Deadline *', '<input class="input" name="due" type="date" required value="2026-12-30">'), 'Add activity',
        function (v) { var ow = v.owners.split('|'), ap = project(el.dataset.id); S.activities.push({ project: el.dataset.id, name: v.name, due: v.due, status: 'Planned', owners: ow, by: me().name, at: today() }); notify(ow, 'Activity “' + v.name + '” was assigned to you by ' + me().name, '#/project/' + el.dataset.id, null, 'assign'); if (ap) hist(ap, 'Activity "' + v.name + '" assigned to ' + ow.join(', ')); ui.tab.prj = 'activities'; save(); render(); toast('Activity added and assigned to ' + ow.join(', ')); });
    },
    newDistribution: function (el) {
      form('Plan distribution', 'Goes to the coordinator of the department, then the Country Director, for approval before the date.',
        fieldH('Project', picker('project', projItems(), { value: el.dataset.id, req: true, what: 'a project', ph: 'Search project by name or code' }), true) +
        fieldH('Camp', '<select class="select" name="camp">' + opts(['Camp 1W', 'Camp 4', 'Camp 8E', 'Camp 13', 'Camp 15', 'Camp 26']) + '</select>') +
        fieldH('Date', '<input class="input" name="date" type="date" value="2026-12-28">') +
        fieldH('Item', '<select class="select" name="item">' + opts(S.stock.map(function (s) { return s.item; })) + '</select>') +
        fieldH('Households', '<input class="input" name="hh" type="number" min="1" value="1000">') +
        fieldH('', '<label class="row chkline"><input type="checkbox" class="chk" name="mk" checked> Create CiC and RRRC permission tasks (Recommended)</label>', true), 'Send for approval',
        function (v) { var r = planDist(v); save(); render(); toast(r); });
    },

    visitDone: function (el) { var v = byId(S.visits, el.dataset.id); v.status = 'Completed'; v.doneAt = today(); audit('Visit completed', v.id + ' ' + v.place); save(); render(); toast('Visit marked completed'); },
    newVisit: function () {
      form('Assign visit', 'The person gets a notification and a pop-up.',
        fieldH('Place', '<input class="input" name="place" required placeholder="e.g. Distribution Point A, Camp 4">', true) +
        fieldH('Project', '<select class="select" name="project"><option value="">No project</option>' + S.projects.filter(function (p) { return p.status === 'Ongoing'; }).map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join('') + '</select>', true) +
        fieldH('Assign to', '<select class="select" name="by">' + opts(S.staff.map(function (s) { return s.name; })) + '</select>') +
        fieldH('Date', '<input class="input" name="date" type="date" required value="' + addDays(today(), 3) + '">') +
        fieldH('Purpose', '<input class="input" name="purpose" required placeholder="e.g. Monthly monitoring, Pre-distribution check">', true), 'Assign',
        function (v) {
          var id = nextId('VS-', S.visits, 'id', 3);
          S.visits.unshift({ id: id, date: v.date, place: v.place.trim(), project: v.project, by: v.by, purpose: v.purpose.trim(), status: 'Assigned', at: today(), assigner: me().name });
          notify(v.by, 'Visit to ' + v.place.trim() + ' on ' + date(v.date) + ' was assigned to you by ' + me().name, '#/visits', null, 'assign');
          audit('Assigned visit', id); save(); render(); toast('Visit assigned to ' + v.by);
        });
    },
    newAnnouncement: function () {
      form('New announcement', '',
        fieldH('Title', '<input class="input" name="title" required>', true) +
        fieldH('Type', '<select class="select" name="type">' + opts(['Announcement', 'Notice', 'Deadline', 'Emergency']) + '</select>') +
        fieldH('Audience', '<select class="select" name="audience">' + opts(isAdmin() ? ['All staff', 'All field staff', 'Project coordinators', 'Finance team'] : ['My project team', 'Camp 13 team', 'Camp 4 team']) + '</select>') +
        fieldH('Channels', '<select class="select" name="channel">' + opts(['In-app', 'SMS + In-app', 'Email + In-app', 'SMS + Email + In-app']) + '</select>', true) +
        fieldH('Message', '<textarea class="input" name="msg" rows="3"></textarea>', true), 'Send',
        function (v) { S.announcements.unshift({ title: v.title, type: v.type, audience: v.audience, date: today(), channel: v.channel }); save(); render(); toast('Sent to ' + v.audience); });
    },
    newUser: function () {
      form('Invite user', 'They get an email to set a password. Admin and finance roles must enable 2FA.',
        fieldH('Full name', '<input class="input" name="name" required>') +
        fieldH('Email', '<input class="input" name="email" type="email" required>') +
        fieldH('Role', '<select class="select" name="role">' + opts(curUser().base === 'Admin' ? BASES.map(function (b) { return [b, b === 'Admin' ? 'Admin (Country Director)' : b === 'Moderator' ? 'Moderator (Coordinator)' : b]; }) : [['Staff', 'Staff']], 'Staff') + '</select>') +
        fieldH('Office', '<select class="select" name="office">' + opts(['Dhaka', 'Cox\'s Bazar', 'Ukhiya', 'Camp 4', 'Camp 13']) + '</select>'), 'Send invite',
        function (v) { S.sysUsers.push({ id: nextId('U-', S.sysUsers, 'id', 3), name: v.name, email: v.email, base: v.role, custom: {}, temp: [], log: [[today(), 'Invited as ' + v.role, me().name]], office: v.office, last: 'Invited', status: 'Active', twofa: false }); audit('Invited user', v.email); save(); render(); toast('Invitation sent to ' + v.email); });
    },
    newStaff: function () {
      form('Add staff', '',
        fieldH('Full name', '<input class="input" name="name" required>') +
        fieldH('Title', '<input class="input" name="title" required>') +
        fieldH('Department', '<select class="select" name="dept">' + opts(['Programs', 'WASH', 'Education', 'Finance', 'Procurement', 'M&E', 'Logistics', 'Security', 'Shelter']) + '</select>') +
        fieldH('Location', '<input class="input" name="location" value="Cox\'s Bazar">') +
        fieldH('Joining date', '<input class="input" name="joined" type="date" value="2027-01-01">') +
        fieldH('Staff type', '<select class="select" name="type">' + opts(['National', 'Expat', 'Volunteer']) + '</select>'), 'Add',
        function (v) { S.staff.unshift({ id: nextId('EMP-', S.staff, 'id', 3), name: v.name, dept: v.dept, title: v.title, location: v.location, type: v.type, status: 'Active', joined: v.joined, salary: 0 }); save(); render(); toast(v.name + ' added'); });
    }
  };

  // =====================================================================
  // Client forms: Requisitions (5 department forms), project PPF,
  // Payment receipts (Form 250), Document register (TDF reference sheets), Organisation.
  // =====================================================================
  function byId(list, id, key) { return list.filter(function (x) { return x[key || 'id'] === id; })[0]; }
  function apr(id) { return byId(S.approvals, id); }
  function dept(code) { return byId(S.departments, code, 'code'); }
  function daysSince(d) { return -daysTo(d); }
  function addDays(d, n) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }
  function dmy(d) { return d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : ''; }
  function trn(n) { return Number(n || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function usd(n, c) { return (c || 'USD') + ' ' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function words(n) {
    n = Math.round(n || 0); if (!n) return 'Zero';
    var a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    var b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    function two(x) { return x < 20 ? a[x] : b[Math.floor(x / 10)] + (x % 10 ? '-' + a[x % 10] : ''); }
    function three(x) { return (x >= 100 ? a[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 ? two(x % 100) : ''); }
    var out = [], cr = Math.floor(n / 1e7); n %= 1e7; var lk = Math.floor(n / 1e5); n %= 1e5; var th = Math.floor(n / 1000); n %= 1000;
    if (cr) out.push(words(cr) + ' Crore'); if (lk) out.push(two(lk) + ' Lakh'); if (th) out.push(two(th) + ' Thousand'); if (n) out.push(three(n));
    return out.join(' ');
  }
  function printView(title, html) {
    overlay('<div class="print-wrap"><div class="print-bar"><b>' + esc(title) + '</b><div class="spacer"></div><button class="btn" data-act="close">Close</button><button class="btn primary" data-act="doPrint">' + ic('print') + 'Print / save as PDF</button></div><div class="paper">' + html + '</div></div>', true);
  }
  function chainSteps(labels, names, a, extra) {
    // labels: [[label, role]], a: approval (or null)
    return '<div class="chain">' + labels.map(function (st, i) {
      var cls = '';
      if (i === 0) cls = 'done';
      else if (a) { var k = i - 1; cls = a.status === 'Approved' || k < a.step ? 'done' : k === a.step ? (a.status === 'Rejected' ? 'bad' : a.status === 'Returned' || a.status === 'Deferred' ? 'ret' : 'cur') : ''; }
      return '<div class="step ' + cls + '"><div class="dotc">' + (cls === 'done' ? '✓' : cls === 'bad' ? '✕' : cls === 'ret' ? '↺' : i + 1) + '</div><div class="small muted">' + esc(st[0]) + '</div>' + esc(st[1]) + (names && names[i] ? '<div class="small muted">' + esc(names[i]) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }

  // ---------- Requisitions ----------
  var REQ_CATS = ['Construction', 'Welfare', 'Religious', 'Education', 'Social and Cultural Development'];
  function reqStatus(r) { if (r.pr) return 'Converted'; var a = apr(r.apr); return a ? a.status : 'Draft'; }
  function reqLabels(r) { var t = S.reqTemplates[r.cat]; return [['Requested by', r.reqTitle || t.requester]].concat(t.steps); }
  function reqNames(r) {
    var t = S.reqTemplates[r.cat], a = apr(r.apr);
    return [r.requester].concat(t.steps.map(function (st, i) { var lg = a && a.log && a.log[i]; return lg ? lg[1] : (S.people[st[1]] || ''); }));
  }

  PAGES.requisitions = function () {
    var cat = ui.filter.reqCat || '';
    var mine = myQueue().filter(function (a) { return a.type === 'Requisition'; }).map(function (a) { return a.req; });
    var t = tabs('req', [['mine', 'Waiting for me', mine.length], ['Pending', 'In approval', S.requisitions.filter(function (r) { return reqStatus(r) === 'Pending'; }).length], ['Approved', 'Approved'], ['Returned', 'Returned'], ['Converted', 'Sent to procurement'], ['all', 'All']], 'mine');
    var list = S.requisitions.filter(function (r) { var st = reqStatus(r); return (t.cur === 'all' || (t.cur === 'mine' ? mine.indexOf(r.id) > -1 : st === t.cur)) && (!cat || r.cat === cat); });
    var h = head('Requisitions', 'The five department requisition forms (Construction, Welfare, Religious, Education, Social and Cultural Development). Each one follows its own signature chain and prints in the same letter format.', '<button class="btn primary" data-act="newReq">' + ic('plus') + 'New requisition</button>');
    h += '<div class="req-cats">' + REQ_CATS.map(function (c) {
      var tp = S.reqTemplates[c], n = S.requisitions.filter(function (r) { return r.cat === c; }).length;
      return '<button class="req-cat ' + (cat === c ? 'on' : '') + '" data-act="reqFilter" data-v="' + (cat === c ? '' : c) + '"><span class="row"><b>' + c + '</b><div class="spacer"></div><span class="tag">' + tp.dept + '</span></span><span class="small muted">' + [tp.requester].concat(tp.steps.map(function (s) { return s[1]; })).join(' → ') + '</span><span class="small"><b>' + n + '</b> requisitions</span></button>';
    }).join('') + '</div>';
    h += t.html + '<div class="card">' + (cat ? '<div class="toolbar"><span class="small muted">Category: <b>' + cat + '</b> · <a href="javascript:void 0" data-act="reqFilter" data-v="">show all</a></span></div>' : '') + table([
      { t: 'Requisition', v: function (r) { return '<b>' + esc(r.subject) + '</b><div class="small muted">' + r.id + ' · ' + date(r.date) + '</div>'; } },
      { t: 'Form', v: function (r) { return '<span class="tag">' + r.cat + '</span>'; } },
      { t: 'Requested by', v: function (r) { return esc(r.requester) + '<div class="small muted">' + esc(r.reqTitle) + '</div>'; } },
      { t: 'Items', cls: 'num', v: function (r) { return r.items.length; } },
      { t: 'Project', v: function (r) { return r.project ? esc(pname(r.project)) : '-'; } },
      { t: 'Now with', v: function (r) { var a = apr(r.apr); return a && a.status === 'Pending' ? esc(curStep(a)) : '-'; } },
      { t: 'Status', v: function (r) { var a = apr(r.apr); return badge(reqStatus(r)) + (a && canAct(a) ? ' <span class="badge info">Your turn</span>' : ''); } }
    ], list, { rowAct: 'openReq', rowKey: 'id', empty: 'No requisitions here.' }) + '</div>';
    return h;
  };

  function openReq(id) {
    var r = byId(S.requisitions, id); if (!r) return; var a = apr(r.apr), st = reqStatus(r);
    var acts = '<button class="btn" data-act="printReq" data-id="' + r.id + '">' + ic('print') + 'Print letter</button>';
    if (a && canAct(a)) acts += '<button class="btn primary" data-act="openApproval" data-id="' + a.id + '">' + ic('check') + 'Review and sign</button>';
    if (st === 'Approved') acts += '<button class="btn" data-act="toast" data-msg="Store issue note created from ' + r.id + ' (demo)">' + ic('box') + 'Issue from stock</button><button class="btn primary" data-act="reqToPR" data-id="' + r.id + '">' + ic('cart') + 'Send to procurement</button>';
    overlay('<div class="drawer"><div class="dh"><div style="flex:1"><div class="small muted">' + r.id + ' · ' + r.cat + ' requisition · ' + S.reqTemplates[r.cat].dept + '</div><h3 style="margin-top:4px">' + esc(r.subject) + '</h3><div style="margin-top:8px">' + badge(st) + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div>' +
      '<div class="db"><div class="section-t" style="margin-top:0">Signature chain (as on the paper form)</div>' + chainSteps(reqLabels(r), reqNames(r), a) +
      (a && a.remark ? '<div class="notice warn" style="margin-top:12px">' + ic('alert') + '<span><b>' + esc(a.status) + ':</b> ' + esc(a.remark) + '</span></div>' : '') +
      '<div class="section-t">Details</div><dl class="kv"><dt>Date</dt><dd>' + date(r.date) + '</dd><dt>Requested by</dt><dd>' + esc(r.requester) + ', ' + esc(r.reqTitle) + (r.school ? '<div class="small muted">' + esc(r.school) + '</div>' : '') + '</dd><dt>Project</dt><dd>' + (r.project ? '<a href="#/project/' + r.project + '">' + esc(pname(r.project)) + '</a>' : '-') + '</dd><dt>Approval</dt><dd>' + (a ? a.id : '-') + '</dd>' + (r.pr ? '<dt>Purchase request</dt><dd>' + (canSee('procurement') ? '<a href="#/purchase/' + r.pr + '">' + r.pr + '</a>' : r.pr) + '</dd>' : '') + '</dl>' +
      '<div class="section-t">Why it is needed</div><p style="margin:0">' + esc(r.reason) + '</p>' +
      '<div class="section-t">Item details</div>' + table([{ t: 'Sl.', v: function (x, i) { return i + 1; } }, { t: 'Particular', v: function (x) { return esc(x.p); } }, { t: 'Quantity', v: function (x) { return esc(x.q); } }, { t: 'Remarks', v: function (x) { return esc(x.r) || '-'; } }], r.items) +
      '</div><div class="df">' + acts + '</div></div>');
  }

  function reqLetter(r) {
    var labels = reqLabels(r), names = reqNames(r), a = apr(r.apr);
    var signs = labels.map(function (l, i) {
      var signed = i === 0 || (a && (a.status === 'Approved' || i - 1 < a.step)), lg = i > 0 && a && a.log && a.log[i - 1];
      return '<div class="sg"><div class="sl">' + (signed ? '<span class="dsig">✓ Signed in ERP' + (lg ? ' · ' + date(lg[2]) : i === 0 ? ' · ' + date(r.date) : '') + '</span>' : '') + '</div><div class="sk">' + l[0] + '</div><b>' + esc(names[i] || '[Name]') + '</b><span>' + esc(l[1]) + '</span>' + (i === 0 && r.school ? '<span>' + esc(r.school) + '</span>' : '') + '</div>';
    }).reverse();
    return '<div class="lh"><img src="assets/logo-full.png" alt=""><div class="lh-t"><b>Türkiye Diyanet Foundation</b><span>Bangladesh Coordination Office</span><span>Cox\'s Bazar, Bangladesh</span></div><div class="lh-r"><div>Ref: <b>' + r.id + '</b></div><div>Date: ' + date(r.date) + '</div><div>Department: ' + S.reqTemplates[r.cat].dept + '</div></div></div>' +
      '<p>Date: ' + date(r.date) + '</p><p>To<br>Türkiye Diyanet Foundation<br>Bangladesh Coordination Office</p>' +
      '<p class="subj">Subject: Requisition for ' + esc(r.subject) + '</p><p>Dear Concern,</p><p>' + esc(r.reason) + '</p><p><b>Item Details:</b></p>' +
      '<table class="pt"><thead><tr><th style="width:46px">Sl.</th><th>Particular</th><th style="width:130px">Quantity</th><th>Remarks</th></tr></thead><tbody>' + r.items.map(function (it, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(it.p) + '</td><td>' + esc(it.q) + '</td><td>' + esc(it.r) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<div class="signs" style="grid-template-columns:repeat(' + signs.length + ',1fr)">' + signs.join('') + '</div>' +
      '<div class="pfoot">Printed from TDV ERP · ' + r.id + (a ? ' · approval ' + a.id + ' (' + a.status + ')' : '') + '</div>';
  }

  function itemRows(n, cols) {
    var h = '<div class="table-wrap"><table class="t rows"><thead><tr><th style="width:34px">#</th>' + cols.map(function (c) { return '<th style="' + (c.w ? 'width:' + c.w : '') + '">' + c.t + '</th>'; }).join('') + '</tr></thead><tbody>';
    for (var i = 0; i < n; i++) h += '<tr><td class="muted">' + (i + 1) + '</td>' + cols.map(function (c) { return '<td>' + c.f(i) + '</td>'; }).join('') + '</tr>';
    return h + '</tbody></table></div>';
  }
  function reqChainPreview(cat) { var t = S.reqTemplates[cat]; return chainSteps([['Requested by', t.requester]].concat(t.steps), [''].concat(t.steps.map(function (s) { return S.people[s[1]] || ''; })), null); }

  // ---------- PPF form constants ----------
  // Project types: English name and the Turkish name used in the TDF reference list
  var PTYPE_TR = { 'Orphan Project': 'Yetim Projesi', 'Ramadan Project': 'Ramazan Projesi', 'Qurban Project': 'Kurban Projesi', 'Religious Affairs': 'Dini İşleri Departmanı', 'Mosque Project': 'Cami Projesi', 'Ablution Facility Project': 'Abdesthane Geliştirme Projesi', 'Multipurpose Center Project': 'Çok Amaçlı Merkez Projesi', 'Soap Workshop': 'Sabun Atölyesi', 'University Scholarship': 'Üniversite Bursu', 'Education Project': 'Eğitim Projesi', 'Shelter Project': 'Barınak Projesi', 'Playground Project': 'Oyun Alanı Projesi', 'Sports and Culture Project': 'Spor ve Kültür Projesi', 'Camp Office Project': 'Kamp Ofis Projesi', "Cox's Bazar Office Project": "Cox's Bazar Ofis Projesi", 'Water Well Project': 'Su Kuyusu Projesi', 'Construction Project': 'İnşaat Projesi', 'Emergency / Relief': 'Acil Yardım Projesi', 'Health Project': 'Sağlık Projesi', 'Monthly Report': 'Aylık Raporu' };
  var PPF_TYPES = Object.keys(PTYPE_TR).filter(function (k) { return k !== 'Monthly Report'; });
  function ptl(t) { return t ? t + (PTYPE_TR[t] ? ' · ' + PTYPE_TR[t] : '') : '-'; }
  var BEN_CATS = ['Orphans', 'Disabled', 'Refugees', 'IDP (Internally Displaced Person)', 'Asylum Seeker', 'Local Community', 'Students'];
  var BEN_TYPES = ['Teachers', 'Imams', 'Students', 'Orphans', 'Disabled', 'Children', 'Widows', 'Elders', 'Others'];
  var PPF_DOCS = [['quotes', 'At least three quotations for bulk procurement'], ['photos', 'Pictures of products with brand, detail and quantity'], ['design', 'Architect\'s design and bill of quantities (construction)'], ['boq', 'Bill of quantities and approximate depth (water wells)']];
  var PPF_FIRST = [['reg', 'Registration documents'], ['accounts', 'Copy of annual accounts'], ['trustees', 'List of trustees with contact, address and passport copies'], ['bank', 'Bank name, account number and signatories']];
  var PPF_DELIVER = [['ack', 'Acknowledgment receipt within 7 working days of payment'], ['pcr', 'Project Completion Report (PCR) form'], ['fin', 'Full financial statement'], ['inv', 'Invoice(s)'], ['media', 'Photos and videos with date, location and TDF logo (min. 1 MB)'], ['benlist', 'Beneficiary list with fingerprints or signatures']];
  function ppfTotals(p) { var t = { Direct: 0, Logistic: 0, Admin: 0 }; p.budget.forEach(function (b) { t[b.c] = (t[b.c] || 0) + b.u * b.q; }); t.total = t.Direct + t.Logistic + t.Admin; t.local = t.total * p.rate; return t; }
  function ppfBen(p) { return p.bens.reduce(function (s, b) { return s + (+b.q || 0); }, 0); }

  // ---------- Project PPF: filled in from the project, complete as PDF when the project is completed ----------
  var PRJ_WAIT = ['Pending approval', 'To send to HQ', 'Sent to HQ', 'HQ query'], PRJ_OK = ['Ongoing', 'Completed', 'On hold', 'Waiting for Permission'];
  // Project status shown in the words of the client's list
  var PRJ_WORD = { 'Pending approval': 'Submitted', 'To send to HQ': 'Approved in the office', 'Sent to HQ': 'Waiting for Headquarter Permission', Completed: 'Project Implemented' };
  function prjWord(p) { return PRJ_WORD[p.status] || p.status; }
  function prjBadge(p) {
    var w = prjWord(p), c = { Submitted: 'info', 'Approved in the office': 'violet', 'Waiting for Headquarter Permission': 'violet', 'Waiting for Permission': 'warn', 'Project Implemented': 'ok' }[w], r = p.status === 'Ongoing' && prjReg(p);
    return (c ? '<span class="badge ' + c + '">' + w + '</span>' : badge(w)) + (r && /^Approved by/.test(r.status) ? ' <span class="badge ok">' + esc(r.status) + '</span>' : '');
  }
  function ppfNo(p) { return p.id + '-PPF'; }
  function ppfOf(p) {
    if (p.ppf) return p.ppf;
    var g = byId(S.programs, p.program) || {};
    return { missing: true, region: 'Cox\'s Bazar', type: p.type || g.name || '-', need: '', pressing: '', aid: '', improve: '', cats: [], bens: [], families: 0, male: 0, female: 0, children: 0,
      locations: p.camps.map(function (c) { return { v: c, gps: '', date: p.start, n: 0 }; }), plan: [], currency: 'BDT', rate: 1, budget: [{ i: 'Approved project budget', c: 'Direct', u: p.budget, q: 1 }], docs: {}, prepared: { n: p.manager, p: 'Project manager', d: p.start } };
  }
  function hist(p, text) { (p.history = p.history || []).push([today(), text, me().name]); }
  function prjApproval(p) { return S.approvals.filter(function (a) { return a.type === 'Project' && a.project === p.id; })[0]; }
  function hqText(p) {
    if (p.hq) return p.hq.status + ' · ' + date(p.hq.date) + (p.hq.ref ? ' · ' + p.hq.ref : '');
    if (p.status === 'Sent to HQ') return 'Waiting for HQ' + (p.hqReg ? ' (' + p.hqReg + ')' : '');
    if (p.status === 'To send to HQ') return 'Approved in the office, not yet sent to HQ';
    if (p.status === 'HQ query') return 'HQ asked a question';
    if (PRJ_OK.indexOf(p.status) > -1) return 'Approved';
    return 'Not sent yet';
  }

  function ppfTab(p) {
    var x = ppfOf(p), tot = ppfTotals(x), done = p.status === 'Completed', a = prjApproval(p), id = p.id;
    function box(title, body) { return '<div class="card"><div class="card-h"><h3>' + title + '</h3></div><div class="card-b">' + body + '</div></div>'; }
    function para(label, v) { return '<div class="section-t">' + label + '</div><p style="margin:0">' + (v ? esc(v) : '<span class="muted">Not filled in yet</span>') + '</p>'; }
    function ticks(list, obj) { return list.map(function (d) { return '<div class="tick ' + (obj[d[0]] ? 'on' : '') + '">' + (obj[d[0]] ? ic('ok') : ic('x')) + '<span>' + d[1] + '</span></div>'; }).join(''); }
    var h = '<div class="card card-b" style="margin-bottom:14px"><div class="row wrap" style="gap:12px;align-items:center"><div style="flex:1;min-width:240px"><div class="small muted">PPF number</div><b class="num" style="font-size:16px">' + ppfNo(p) + '</b><div class="small muted" style="margin-top:4px">' +
      (done ? 'Complete. This is the final report for HQ.' : 'Fills in while the project runs. The full PDF is ready when the project is marked Completed.') + '</div></div>' +
      (done ? '<button class="btn primary" data-act="toast" data-msg="' + ppfNo(p) + '.pdf downloaded in the PPF V3 layout (demo)">' + ic('down') + 'Download PPF (PDF)</button>' : '<button class="btn" data-act="toast" data-msg="The PPF PDF is available after the project is marked Completed">' + ic('lock') + 'PDF after completion</button>') + '</div>' +
      (x.missing ? '<div class="notice warn" style="margin-top:12px">' + ic('alert') + '<span>This project was set up before the PPF fields existed. Only the basic details are filled in.</span></div>' : '') + '</div>';
    var t = tabs('ppfsub', [['s2', 'Proposed project'], ['ben', 'Beneficiaries & locations'], ['plan', 'Implementation plan'], ['s3', 'Budget'], ['s4', 'Documents & feedback'], ['s5', 'Prepared by & official use']]);
    h += t.html;
    if (t.cur === 's2') {
      h += box('Proposed project', '<dl class="kv"><dt>Region</dt><dd>' + esc(x.region) + '</dd><dt>Project name</dt><dd>' + esc(p.name) + '</dd><dt>Project type</dt><dd>' + esc(ptl(x.type)) + '</dd></dl>' + para('Situation and need', x.need) + para('Greatest / most pressing needs', x.pressing) + para('Aid / services provided', x.aid) + para('How the situation will improve', x.improve));
    } else if (t.cur === 'ben') {
      var tb = ppfBen(x);
      h += '<div class="grid g2">' + box('Beneficiary selection', '<div class="row wrap" style="margin-bottom:12px">' + BEN_CATS.map(function (c) { var on = x.cats.indexOf(c) > -1; return '<span class="tag" style="' + (on ? 'background:var(--brand-50);border-color:var(--brand-100);color:var(--brand-700)' : 'opacity:.5') + '">' + (on ? '✓ ' : '') + c + '</span>'; }).join('') + '</div>' +
        table([{ t: 'Beneficiary type', v: function (b) { return esc(b.t); } }, { t: 'Distribution (%)', cls: 'right num', v: function (b) { return b.pct + '%'; } }, { t: 'Quantity', cls: 'right num', v: function (b) { return (+b.q).toLocaleString('en-IN'); } }], x.bens, { empty: 'Not filled in yet.' })) +
        box('Totals', '<dl class="kv"><dt>Total beneficiaries</dt><dd>' + tb.toLocaleString('en-IN') + '</dd><dt>Families</dt><dd>' + x.families.toLocaleString('en-IN') + '</dd><dt>Male</dt><dd>' + x.male.toLocaleString('en-IN') + '</dd><dt>Female</dt><dd>' + x.female.toLocaleString('en-IN') + '</dd><dt>Children</dt><dd>' + x.children.toLocaleString('en-IN') + '</dd></dl>') + '</div>';
      h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Project area and GPS locations</h3><div class="spacer"></div><button class="btn sm" data-act="toast" data-msg="Map view with the GPS points opens here (demo)">' + ic('map') + 'Map</button></div>' + table([{ t: '#', v: function (l, i) { return i + 1; } }, { t: 'Village / town', v: function (l) { return '<b>' + esc(l.v) + '</b>'; } }, { t: 'GPS location', cls: 'num', v: function (l) { return esc(l.gps) || '-'; } }, { t: 'Implementation date', v: function (l) { return date(l.date); } }, { t: 'Beneficiaries', cls: 'right num', v: function (l) { return (+l.n).toLocaleString('en-IN'); } }], x.locations) + '</div>';
    } else if (t.cur === 'plan') {
      h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('cal', '', 'Start', date(p.start), '', '#/project/' + id) + kpi('cal', '', 'End', date(p.end), '', '#/project/' + id) + kpi('clock', 'ok', 'Duration', Math.round((new Date(p.end) - new Date(p.start)) / 86400000) + ' days', '', '#/project/' + id) + kpi('file', 'warn', 'Feedback report due', date(addDays(p.end, 14)), '2 weeks after delivery', '#/project/' + id) + '</div>';
      h += '<div class="card">' + table([{ t: 'No', v: function (s, i) { return i + 1; } }, { t: 'Stage / action / outcome', v: function (s) { return '<b>' + esc(s.s) + '</b>'; } }, { t: 'Start', v: function (s) { return date(s.from); } }, { t: 'End', v: function (s) { return date(s.to); } }, { t: 'Explanation', v: function (s) { return esc(s.e) || '-'; } }], x.plan, { empty: 'Not filled in yet.' }) + '</div>';
    } else if (t.cur === 's3') {
      h += '<div class="card">' + table([{ t: '#', v: function (b, i) { return i + 1; } }, { t: 'Item', v: function (b) { return '<b>' + esc(b.i) + '</b>'; } }, { t: 'Cost type', v: function (b) { return '<span class="tag">' + b.c + '</span>'; } }, { t: 'Unit cost', cls: 'right num', v: function (b) { return usd(b.u, x.currency); } }, { t: 'Quantity', cls: 'right num', v: function (b) { return (+b.q).toLocaleString('en-IN'); } }, { t: 'Total cost', cls: 'right num', v: function (b) { return '<b>' + usd(b.u * b.q, x.currency) + '</b>'; } }], x.budget) + '</div>';
      h += '<div class="grid g2" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Exchange rate</h3></div><div class="card-b"><dl class="kv"><dt>Project currency</dt><dd>' + x.currency + '</dd><dt>Local currency</dt><dd>BDT</dd><dt>Rate</dt><dd>1 ' + x.currency + ' = ' + x.rate + ' BDT</dd></dl></div></div>' +
        '<div class="card">' + table([{ t: '', v: function (r) { return '<b>' + r[0] + '</b>'; } }, { t: 'Local (BDT)', cls: 'right num', v: function (r) { return money(Math.round(r[1] * x.rate)); } }, { t: 'Project (' + x.currency + ')', cls: 'right num', v: function (r) { return usd(r[1], x.currency); } }], [['Direct project costs', tot.Direct], ['Logistic costs', tot.Logistic], ['Administration costs', tot.Admin], ['Total costs', tot.total]]) + '</div></div>';
      var adm = pct(tot.Admin, tot.total); if (adm > 10) h += '<div class="notice warn" style="margin-top:14px">' + ic('alert') + '<span>Administration costs are ' + adm + '% of the total. Check the TDF limit before approval.</span></div>';
    } else if (t.cur === 's4') {
      h += '<div class="grid g2">' + box('Documents with the project', ppfDocTicks(p, PPF_DOCS) + '<div class="section-t">Organisation documents (optional)</div>' + ppfDocTicks(p, PPF_FIRST)) +
        box('Feedback after completion', coSummary(p)) + '</div>';
    } else {
      var hqs = p.hq ? p.hq.status : '';
      h += '<div class="grid g2">' + box('Prepared by', table([{ t: 'Name', v: function (s) { return '<b>' + esc(s.n) + '</b>'; } }, { t: 'Position', v: function (s) { return esc(s.p); } }, { t: 'Date', v: function (s) { return date(s.d); } }], [x.prepared])) +
        box('For TDF official use only', '<dl class="kv"><dt>Project amount</dt><dd>' + usd(Math.round(tot.total), x.currency) + ' (' + money(Math.round(tot.local)) + ')</dd><dt>Submitted</dt><dd>' + (a ? date(a.date) : '-') + '</dd>' +
          (a ? a.chain.map(function (c, i) { var lg = a.log && a.log[i]; return '<dt>' + esc(c) + '</dt><dd>' + (lg ? esc(lg[1]) + ' · ' + date(lg[2]) : (a.status === 'Approved' ? 'Signed' : '<span class="muted">Not yet</span>')) + '</dd>'; }).join('') : '') +
          '<dt>HQ decision</dt><dd>' + ['Approved', 'Rejected', 'Deferred'].map(function (s) { var on = hqs === s || (!hqs && s === 'Approved' && PRJ_OK.indexOf(p.status) > -1); return '<span class="tag" style="' + (on ? 'background:var(--brand-50);border-color:var(--brand-100);color:var(--brand-700);font-weight:600' : '') + '">' + (on ? '☑ ' : '☐ ') + s + '</span> '; }).join('') + '<div class="small muted" style="margin-top:4px">' + esc(hqText(p)) + '</div></dd></dl>') + '</div>';
    }
    return h;
  }

  function projectForm() {
    function txt(name, label, ph, full, req, val) { return fieldH(label + (req ? ' *' : ''), '<input class="input" name="' + name + '" ' + (req ? 'required' : '') + ' placeholder="' + esc(ph || '') + '" value="' + esc(val || '') + '">', full); }
    function area(name, label, ph) { return fieldH(label + ' *', '<textarea class="input" name="' + name + '" rows="3" required placeholder="' + esc(ph || '') + '"></textarea>', true); }
    function sec(n, title, sub, body) { return '<div class="card ppf-sec"><div class="card-h"><span class="secn">' + n + '</span><div><h3>' + title + '</h3>' + (sub ? '<div class="small muted">' + sub + '</div>' : '') + '</div></div><div class="card-b">' + body + '</div></div>'; }
    function checks(list, name) { return list.map(function (d) { return '<label class="row chkline"><input type="checkbox" class="chk" name="' + name + '" value="' + esc(d[0]) + '"> ' + esc(d[1]) + '</label>'; }).join(''); }
    var E = ui.editPrj && project(ui.editPrj), EX = E ? ppfOf(E) : null, back = E ? '#/project/' + E.id : '#/projects';
    var h = E ? head('Edit project', E.id + ' · ' + esc(E.name) + '. Change what needs fixing, then save it as a draft or submit it for approval again.', '<a class="btn" href="' + back + '">Cancel</a>', '<a href="#/projects">Projects</a> / <a href="' + back + '">' + E.id + '</a> / Edit')
      : head('New project', 'The details you enter here become the project\'s PPF. Fields marked * are needed to submit for approval; a draft can be saved at any time.', '<a class="btn" href="#/projects">Cancel</a>', '<a href="#/projects">Projects</a> / New');
    h += '<form id="ppfForm" class="ppf">';
    h += sec('1', 'Project', '', '<div class="form-grid">' + txt('name', 'Project name', 'e.g. Winter Support for Host Community Elders', true, true) +
      fieldH('Program *', '<select class="select" name="program">' + opts(S.programs.map(function (g) { return [g.id, g.name]; })) + '</select>') + fieldH('Project type *', '<select class="select" name="type">' + opts(PPF_TYPES.map(function (t) { return [t, ptl(t)]; })) + '</select>') +
      txt('camps', 'Camps', 'Camp 4, Camp 15', false, true) + fieldH('Project manager *', picker('manager', staffItems(), { value: E ? E.manager : me().name, req: true, what: 'the project manager', ph: 'Search staff' })) +
      fieldH('Region *', '<select class="select" name="region">' + opts(['Cox\'s Bazar', 'Chattogram', 'Dhaka', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh']) + '</select>') + '</div>');
    h += sec('2', 'Proposed project', '', '<div class="form-grid">' + area('need', 'What is the situation and need for the project?', 'Describe the situation affecting people in the area') + area('pressing', 'What are the greatest / most pressing needs?') + area('aid', 'What aid / services will be provided?', 'Details of the aid or service') + area('improve', 'How will the situation improve in the targeted areas?') + '</div>');
    h += sec('', 'Beneficiaries', 'Orphans, disabled, refugees, IDPs, asylum seekers, local community and students are the priority groups. In an emergency the immediate needs of the local population come first.',
      '<div class="row wrap" style="gap:6px 16px;margin-bottom:14px">' + BEN_CATS.map(function (c) { return '<label class="row chkline"><input type="checkbox" class="chk" name="cat" value="' + esc(c) + '"> ' + c + '</label>'; }).join('') + '</div><div class="grid g2"><div>' +
      itemRows(BEN_TYPES.length, [{ t: 'Beneficiary type', f: function (i) { return '<b>' + BEN_TYPES[i] + '</b>'; } }, { t: 'Distribution (%)', w: '120px', f: function (i) { return '<input class="input sm" type="number" min="0" max="100" name="bp' + i + '">'; } }, { t: 'Quantity', w: '120px', f: function (i) { return '<input class="input sm" type="number" min="0" name="bq' + i + '" data-sum="ben">'; } }]) +
      '</div><div class="form-grid" style="align-content:start">' + fieldH('Total beneficiaries (target)', '<input class="input" id="benTotal" readonly value="0">', true) + fieldH('Total no. of families *', '<input class="input" type="number" min="0" name="families" required>') + fieldH('Total male *', '<input class="input" type="number" min="0" name="male" required>') + fieldH('Total female *', '<input class="input" type="number" min="0" name="female" required>') + fieldH('Total children *', '<input class="input" type="number" min="0" name="children" required>') + '</div></div>');
    h += sec('', 'Project area with GPS location', 'Up to 12 villages / towns. A map is drawn from the GPS points.', '<div id="tLoc">' + itemRows(Math.max(3, EX ? EX.locations.length : 0), [{ t: 'Name of village / town', f: function () { return '<input class="input sm" name="lv">'; } }, { t: 'GPS location', w: '170px', f: function () { return '<input class="input sm" name="lg" placeholder="21.21, 92.14">'; } }, { t: 'Implementation date', w: '150px', f: function () { return '<input class="input sm" type="date" name="ld">'; } }, { t: 'No. of beneficiaries', w: '130px', f: function () { return '<input class="input sm" type="number" min="0" name="ln">'; } }]) + '</div><button type="button" class="btn sm" data-act="ppfAddRow" data-t="tLoc" data-max="12">' + ic('plus') + 'Add location</button>');
    h += sec('', 'Implementation plan *', 'How the project will be delivered from start to finish.', '<div id="tPlan">' + itemRows(Math.max(3, EX ? EX.plan.length : 0), [{ t: 'Stages / actions / outcome', f: function () { return '<input class="input sm" name="ps">'; } }, { t: 'Start date', w: '150px', f: function () { return '<input class="input sm" type="date" name="pf">'; } }, { t: 'End date', w: '150px', f: function () { return '<input class="input sm" type="date" name="pt">'; } }, { t: 'Explanation', f: function () { return '<input class="input sm" name="pe">'; } }]) + '</div><button type="button" class="btn sm" data-act="ppfAddRow" data-t="tPlan" data-max="10">' + ic('plus') + 'Add stage</button>' +
      '<div class="form-grid" style="margin-top:16px;grid-template-columns:repeat(4,1fr)">' + fieldH('Project start date *', '<input class="input" type="date" name="start" required value="2027-01-01">') + fieldH('Project end date (deadline) *', '<input class="input" type="date" name="end" required value="2027-03-31">') + fieldH('Project duration', '<input class="input" id="ppfDur" readonly>') + fieldH('Feedback report due', '<input class="input" id="ppfFb" readonly title="2 weeks after the project is delivered">') + '</div>');
    h += sec('3', 'Project budget *', 'Full budget details. Totals and currency conversion are calculated automatically. The project budget is the total in BDT.', '<div id="tBud">' + itemRows(Math.max(4, EX ? EX.budget.length : 0), [{ t: 'Item', f: function () { return '<input class="input sm" name="bi">'; } }, { t: 'Cost type', w: '130px', f: function () { return '<select class="select sm" name="bc">' + opts(['Direct', 'Logistic', 'Admin']) + '</select>'; } }, { t: 'Unit cost', w: '120px', f: function () { return '<input class="input sm" type="number" min="0" step="0.01" name="bu">'; } }, { t: 'Quantity', w: '110px', f: function () { return '<input class="input sm" type="number" min="0" name="bqq">'; } }, { t: 'Total cost', w: '130px', f: function () { return '<span class="num btot">0.00</span>'; } }]) + '</div><button type="button" class="btn sm" data-act="ppfAddRow" data-t="tBud" data-max="15">' + ic('plus') + 'Add item</button>' +
      '<div class="grid g2" style="margin-top:16px"><div class="form-grid">' + fieldH('Project currency', '<select class="select" name="currency">' + opts(['USD', 'EUR', 'GBP']) + '</select>') + fieldH('Local currency', '<input class="input" value="BDT" readonly>') + fieldH('Exchange rate (1 unit = BDT)', '<input class="input" type="number" step="0.01" name="rate" value="122.50">') + fieldH('Rate date', '<input class="input" type="date" name="rdate" value="' + today() + '">') + '</div><div id="ppfSum"></div></div>');
    h += sec('4', 'Documents', 'Tick the documents that come with the project.', '<div class="grid g2"><div>' + checks(PPF_DOCS, 'doc') + '</div><div><div class="section-t" style="margin-top:0">Organisation documents (optional)</div>' + checks(PPF_FIRST, 'doc') + '</div></div>');
    h += sec('5', 'Prepared by', '', '<div class="form-grid" style="grid-template-columns:repeat(3,1fr)">' + txt('s1n', 'Name', '', false, true, me().name) + txt('s1p', 'Position', '', false, true, me().title.split(',')[0]) + fieldH('Date *', '<input class="input" type="date" name="s1d" required value="' + today() + '">') + '</div><label class="row chkline" style="margin-top:14px"><input type="checkbox" class="chk" name="agree" required> I confirm the information above is correct *</label>');
    h += '<div class="row" style="justify-content:flex-end;gap:8px;margin:18px 0 30px"><a class="btn" href="' + back + '">Cancel</a><button class="btn" type="submit" name="mode" value="draft" formnovalidate>Save as draft</button><button class="btn primary" type="submit" name="mode" value="submit">' + ic('check') + 'Submit for approval</button></div></form>';
    return h;
  }

  // ---------- Files: upload, new version, remove to the archive, delete for good (Admin) ----------
  var DOC_TYPES = ['CiC letter', 'RRRC letter', 'Government', 'NGOAB permission', 'Contract', 'Agreement', 'Lease', 'Vehicle', 'Quotation', 'Photos', 'Design / BoQ', 'Organisation', 'Report', 'Other'];
  var DOC_KTYPE = { quotes: 'Quotation', photos: 'Photos', design: 'Design / BoQ', boq: 'Design / BoQ', reg: 'Organisation', accounts: 'Organisation', trustees: 'Organisation', bank: 'Organisation' };
  function docPrj(d) { return d.project && d.project !== '-' ? project(d.project) : null; }
  function docUpOK(pid) { return pid && project(pid) ? (pv(pid).lv.docs || 'none') === 'edit' : access('documents') === 'edit'; }
  function docCan(d) { var p = docPrj(d); return docUpOK(p ? p.id : '') && (isAdmin() || d.owner === me().name || (p && p.manager === me().name)); }
  function docVers(d) { return d.versions && d.versions.length ? d.versions : [{ v: d.version, file: d.file || '', by: d.owner, at: d.at || '' }]; }
  function docLog(d, text) { var p = docPrj(d); if (p) hist(p, text); }
  function ppfDocKey(p, k, on) { if (!p.ppf) p.ppf = ppfOf(p); delete p.ppf.missing; p.ppf.docs = p.ppf.docs || {}; p.ppf.docs[k] = on; }
  function docMeta(d) {
    var vs = docVers(d), old = vs.slice(0, -1);
    return '<span class="muted small">' + esc(d.version) + ' · ' + esc(d.type) + (d.task ? ' · from task ' + d.task : '') + (d.at ? ' · uploaded by ' + esc(d.owner) + ' on ' + date(d.at) : '') + '</span>' +
      (old.length ? '<div class="small muted">Earlier: ' + old.map(function (x) { return x.v + (x.at ? ' (' + date(x.at) + ')' : ''); }).join(', ') + '</div>' : '');
  }
  function docBtns(d) {
    if (d.archived) return isAdmin() ? '<button class="btn sm ghost" data-act="docDel" data-id="' + d.id + '">' + ic('x') + 'Delete permanently</button>' : '';
    return docCan(d) ? '<button class="btn sm" data-act="docRep" data-id="' + d.id + '">' + ic('down') + 'Replace</button><button class="btn sm ghost" data-act="docRem" data-id="' + d.id + '">' + ic('x') + 'Remove</button>' : '';
  }
  function docArchNote(d) { return '<div class="small" style="color:var(--bad)">Removed by ' + esc(d.archived.by) + ' on ' + date(d.archived.at) + ': ' + esc(d.archived.why) + '</div>'; }
  function ppfDocTicks(p, list) {
    var x = ppfOf(p), up = docUpOK(p.id) && p.status !== 'Rejected';
    return list.map(function (dd) {
      var on = !!(x.docs || {})[dd[0]], f = S.documents.filter(function (d) { return d.project === p.id && d.ppfKey === dd[0] && !d.archived; })[0];
      return '<div class="tick ' + (on ? 'on' : '') + '" style="align-items:flex-start">' + (on ? ic('ok') : ic('x')) + '<span style="flex:1">' + dd[1] + (f ? '<div class="small muted">' + esc(f.file || f.name) + ' · ' + f.version + '</div>' : '') + '</span>' +
        (!f && up ? '<button class="btn sm" data-act="docUp" data-p="' + p.id + '" data-k="' + dd[0] + '" data-n="' + esc(dd[1]) + '">' + ic('plus') + 'Upload</button>' : '') + '</div>';
    }).join('');
  }
  ACT.docUp = function (el) {
    var pid = el.dataset.p || '', k = el.dataset.k || '', p = pid ? project(pid) : null;
    form('Upload file', p ? p.id + ' · ' + esc(p.name) + (k ? '. The tick in the PPF is set when the file is saved.' : '') : 'The file is kept in the Document Library.',
      fieldH('Name', '<input class="input" name="name" required value="' + esc(el.dataset.n || '') + '">', true) +
      fieldH('Type', '<select class="select" name="type">' + opts(DOC_TYPES, DOC_KTYPE[k] || 'Other') + '</select>') +
      (p ? '' : fieldH('Project', '<select class="select" name="project"><option value="-">Office (no project)</option>' + VP().map(function (q) { return '<option value="' + q.id + '">' + q.id + ' - ' + esc(q.name) + '</option>'; }).join('') + '</select>')) +
      fieldH('Valid until (if it expires)', '<input class="input" type="date" name="expiry">') +
      fieldH('Who can see it', '<select class="select" name="access">' + opts(['Project team', 'Country Director', 'Finance', 'Procurement', 'Logistics', 'Everyone']) + '</select>') +
      fieldH('File', '<input class="input" type="file" name="file" required>', true), 'Upload',
      function (v) {
        if (!v.file) { toast('Choose a file to upload'); return; }
        var id = nextId('DOC-', S.documents, 'id', 3), pr = p ? p.id : (v.project || '-'), d = { id: id, name: v.name.trim() || v.file, file: v.file, type: v.type, project: pr, version: 'v1', versions: [{ v: 'v1', file: v.file, by: me().name, at: today() }], owner: me().name, at: today(), expiry: v.expiry || '-', access: v.access };
        if (k) { d.ppfKey = k; ppfDocKey(p, k, true); }
        S.documents.unshift(d); docLog(d, 'File "' + d.name + '" uploaded' + (k ? ' for the PPF' : '')); audit('Uploaded file', id + ' ' + d.name); save(); render(); toast(d.name + ' uploaded' + (k ? ', ticked in the PPF' : ''));
      });
  };
  ACT.docRep = function (el) {
    var d = byId(S.documents, el.dataset.id), vs = docVers(d), nv = 'v' + (vs.length + 1); closeOverlay();
    form('Replace file', esc(d.name) + ' · now ' + d.version + '. The new file becomes ' + nv + '; the old one stays in the version history.',
      fieldH('New file', '<input class="input" type="file" name="file" required>', true) + fieldH('What changed', '<input class="input" name="note" placeholder="e.g. Signed copy">', true), 'Save as ' + nv,
      function (v) {
        if (!v.file) { toast('Choose the new file'); return; }
        d.versions = vs.concat([{ v: nv, file: v.file, by: me().name, at: today(), note: v.note }]); d.version = nv; d.file = v.file; d.at = today();
        docLog(d, 'File "' + d.name + '" replaced with ' + nv + (v.note ? ': ' + v.note : '')); audit('Replaced file', d.id + ' ' + nv); save(); render(); toast(d.name + ' is now ' + nv);
      });
  };
  ACT.docRem = function (el) {
    var d = byId(S.documents, el.dataset.id);
    form('Remove file', esc(d.name) + '. It moves to the archive with all its versions; only Admin can delete it for good.' + (d.ppfKey ? ' The PPF tick for it goes back to a cross.' : ''),
      fieldH('Why is it removed?', '<textarea class="input" name="why" rows="3" required placeholder="e.g. Wrong file uploaded"></textarea>', true), 'Move to archive',
      function (v) {
        if (!(v.why || '').trim()) { toast('Write why the file is removed'); return; }
        d.archived = { by: me().name, at: today(), why: v.why.trim() };
        var p = docPrj(d); if (d.ppfKey && p && !S.documents.some(function (x) { return x !== d && x.project === p.id && x.ppfKey === d.ppfKey && !x.archived; })) ppfDocKey(p, d.ppfKey, false);
        docLog(d, 'File "' + d.name + '" moved to the archive: ' + d.archived.why); audit('Removed file to archive', d.id + ' ' + d.name); save(); render(); toast(d.name + ' moved to the archive');
      });
  };
  ACT.docDel = function (el) {
    var d = byId(S.documents, el.dataset.id), n = docVers(d).length;
    if (!isAdmin()) return;
    form('Delete permanently', esc(d.name) + ' and its ' + n + ' version' + (n > 1 ? 's' : '') + ' are deleted for good. A line with the name, your name, the date and the reason stays in the project history and the Audit Log.',
      fieldH('Why is it deleted?', '<textarea class="input" name="why" rows="3" required placeholder="e.g. Contains personal data uploaded by mistake"></textarea>', true) +
      '<label class="row chkline full"><input type="checkbox" class="chk" name="sure" required> I understand this cannot be undone.</label>', 'Delete permanently',
      function (v) {
        if (!(v.why || '').trim() || v.sure !== 'on') { toast('Write the reason and tick the box to delete'); return; }
        S.documents.splice(S.documents.indexOf(d), 1);
        docLog(d, 'File "' + d.name + '" (' + n + ' version' + (n > 1 ? 's' : '') + ') deleted permanently: ' + v.why.trim()); audit('Deleted file permanently', d.id + ' ' + d.name + ': ' + v.why.trim()); save(); render(); toast(d.name + ' deleted permanently');
      });
  };

  // Edit: put a project's saved details back into the form
  function ppfFill(p) {
    var f = document.getElementById('ppfForm'), x = ppfOf(p); if (!f) return;
    function set(n, v) { var el = f.querySelector('[name="' + n + '"]'); if (el && v != null) el.value = v; }
    function rows(id, list, map) { var trs = f.querySelectorAll('#' + id + ' tbody tr'); list.forEach(function (r, i) { var tr = trs[i]; if (!tr) return; Object.keys(map).forEach(function (n) { var el = tr.querySelector('[name="' + n + '"]'); if (el && r[map[n]] != null) el.value = r[map[n]]; }); }); }
    set('name', p.name); set('program', p.program); set('type', x.type); set('camps', p.camps.join(', ')); set('region', x.region);
    ['need', 'pressing', 'aid', 'improve', 'families', 'male', 'female', 'children', 'currency', 'rate'].forEach(function (n) { set(n, x[n]); });
    f.querySelectorAll('[name="cat"]').forEach(function (c) { c.checked = x.cats.indexOf(c.value) > -1; });
    (x.bens || []).forEach(function (b) { var i = BEN_TYPES.indexOf(b.t); if (i > -1) { set('bp' + i, b.pct); set('bq' + i, b.q); } });
    rows('tLoc', x.locations, { lv: 'v', lg: 'gps', ld: 'date', ln: 'n' });
    rows('tPlan', x.plan, { ps: 's', pf: 'from', pt: 'to', pe: 'e' });
    rows('tBud', x.budget, { bi: 'i', bc: 'c', bu: 'u', bqq: 'q' });
    set('start', p.start); set('end', p.end);
    f.querySelectorAll('[name="doc"]').forEach(function (c) { c.checked = !!(x.docs || {})[c.value]; });
    if (x.prepared) { set('s1n', x.prepared.n); set('s1p', x.prepared.p); set('s1d', x.prepared.d); }
  }
  function ppfCalc() {
    var f = document.getElementById('ppfForm'); if (!f) return;
    var b = 0; f.querySelectorAll('[data-sum="ben"]').forEach(function (i) { b += +i.value || 0; }); var bt = document.getElementById('benTotal'); if (bt) bt.value = b.toLocaleString('en-IN');
    var s = f.elements.start.value, e = f.elements.end.value;
    document.getElementById('ppfDur').value = s && e ? Math.max(0, Math.round((new Date(e) - new Date(s)) / 86400000)) + ' days' : '';
    document.getElementById('ppfFb').value = e ? date(addDays(e, 14)) : '';
    var cur = f.elements.currency.value, rate = +f.elements.rate.value || 0, t = { Direct: 0, Logistic: 0, Admin: 0 };
    f.querySelectorAll('#tBud tbody tr').forEach(function (tr) { var u = +tr.querySelector('[name=bu]').value || 0, q = +tr.querySelector('[name=bqq]').value || 0, c = tr.querySelector('[name=bc]').value; t[c] += u * q; tr.querySelector('.btot').textContent = (u * q).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); });
    var tot = t.Direct + t.Logistic + t.Admin;
    document.getElementById('ppfSum').innerHTML = '<div class="table-wrap"><table class="t" style="min-width:0"><thead><tr><th></th><th class="right">Local (BDT)</th><th class="right">Project (' + cur + ')</th></tr></thead><tbody>' + [['Direct project costs', t.Direct], ['Logistic costs', t.Logistic], ['Administration costs', t.Admin], ['Total costs', tot]].map(function (r, i) { return '<tr><td>' + (i === 3 ? '<b>' + r[0] + '</b>' : r[0]) + '</td><td class="right num">' + money(Math.round(r[1] * rate)) + '</td><td class="right num">' + usd(r[1], cur) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }

  function projectSubmit(f, btn) {
    var draft = btn && btn.value === 'draft';
    var v = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name && el.type !== 'checkbox') v[el.name] = el.value; });
    function checked(n) { return Array.prototype.filter.call(f.querySelectorAll('[name="' + n + '"]'), function (c) { return c.checked; }).map(function (c) { return c.value; }); }
    function rows(id, fn) { var out = []; f.querySelectorAll('#' + id + ' tbody tr').forEach(function (tr) { var r = fn(function (n) { var el = tr.querySelector('[name="' + n + '"]'); return el ? el.value : ''; }); if (r) out.push(r); }); return out; }
    if (!v.name || !v.name.trim()) { toast('Enter the project name'); f.elements.name.focus(); return; }
    var pm = pkMissing(f); if (pm) { pkFlag(pm); return; }
    var budget = rows('tBud', function (g) { return g('bi') ? { i: g('bi'), c: g('bc'), u: +g('bu') || 0, q: +g('bqq') || 0 } : null; });
    var plan = rows('tPlan', function (g) { return g('ps') ? { s: g('ps'), from: g('pf'), to: g('pt'), e: g('pe') } : null; });
    if (!draft && (!budget.length || !plan.length)) { toast('Add at least one budget item and one implementation stage'); return; }
    var docs = {}; checked('doc').forEach(function (k) { docs[k] = true; });
    var x = { region: v.region, type: v.type, need: v.need, pressing: v.pressing, aid: v.aid, improve: v.improve, cats: checked('cat'),
      bens: BEN_TYPES.map(function (t, i) { return { t: t, pct: +v['bp' + i] || 0, q: +v['bq' + i] || 0 }; }).filter(function (b) { return b.q; }), families: +v.families || 0, male: +v.male || 0, female: +v.female || 0, children: +v.children || 0,
      locations: rows('tLoc', function (g) { return g('lv') ? { v: g('lv'), gps: g('lg'), date: g('ld'), n: +g('ln') || 0 } : null; }), plan: plan, currency: v.currency, rate: +v.rate || 1, budget: budget, docs: docs,
      prepared: { n: v.s1n, p: v.s1p, d: v.s1d } };
    var tot = ppfTotals(x), E = ui.editPrj && project(ui.editPrj);
    if (E) {
      var c0 = (v.camps || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean), was = E.ppf || {};
      Object.keys(was.docs || {}).forEach(function (k) { if (was.docs[k] && S.documents.some(function (d) { return d.project === E.id && d.ppfKey === k && !d.archived; })) x.docs[k] = true; });
      E.name = v.name.trim(); E.program = v.program; E.camps = c0.length ? c0 : E.camps; E.budget = Math.round(tot.local); E.start = v.start; E.end = v.end; E.target = ppfBen(x); E.ppf = x;
      if (E.manager !== v.manager) { E.manager = v.manager; hist(E, v.manager + ' assigned as project manager'); }
      hist(E, 'Details edited'); audit('Edited project', E.id); ui.editPrj = null;
      if (!draft) submitProjectObj(E);
      save(); location.hash = '#/project/' + E.id; render();
      toast(draft ? E.id + ' saved' : E.id + ' submitted again, waiting for ' + curStep(prjApproval(E))); return;
    }
    var id = nextId('PRJ-' + today().slice(0, 4) + '-', S.projects, 'id', 3);
    var camps = (v.camps || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var p = { id: id, name: v.name.trim(), program: v.program, camps: camps.length ? camps : x.locations.map(function (l) { return l.v; }).slice(0, 3), budget: Math.round(tot.local), spent: 0, status: 'Draft', progress: 0, start: v.start, end: v.end, manager: v.manager, beneficiaries: 0, target: ppfBen(x), ppf: x, history: [], team: [{ n: v.manager, r: 'Project manager', by: me().name, at: today() }] };
    hist(p, 'Project created'); hist(p, v.manager + ' assigned as project manager');
    S.projects.unshift(p); audit('Created project', id);
    if (!draft) submitProjectObj(p);
    save(); location.hash = '#/project/' + id;
    toast(draft ? id + ' saved as draft' : id + ' submitted for approval, waiting for ' + curStep(prjApproval(p)));
  }

  function submitProjectObj(p) {
    var chain = chainFor('New project', p.id);
    var skip = firstByMod(chain), x = ppfOf(p), tot = ppfTotals(x);
    var old = prjApproval(p); if (old) S.approvals.splice(S.approvals.indexOf(old), 1);
    S.approvals.unshift({ id: nextId('APR-', S.approvals), type: 'Project', title: 'New project: ' + p.name, project: p.id, requester: me().name, amount: p.budget, date: today(), chain: chain, step: skip ? 1 : 0, status: 'Pending', budgetLine: x.missing ? 'Program envelope' : usd(Math.round(tot.total), x.currency) + ' (project budget)', docs: [ppfNo(p) + '.pdf'], priority: 'Normal', log: skip ? [[chain[0], me().name, today()]] : [] });
    p.status = 'Pending approval'; hist(p, 'Submitted for approval'); if (skip) hist(p, 'Approved by ' + chain[0]);
    audit('Submitted project', p.id);
  }

  // A new-project approval moves the project through its statuses
  function projectAfterDecide(a, stepName, d, rm) {
    var p = project(a.project); if (!p) return;
    if (d === 'Approved') {
      hist(p, 'Approved by ' + stepName);
      if (a.status === 'Approved') { p.status = 'To send to HQ'; hist(p, 'Approved inside the office. Ready for the Country Director to send to HQ'); }
    } else {
      p.status = d === 'Returned' ? 'Draft' : d;
      hist(p, d + ' by ' + stepName + (rm ? ': ' + rm : ''));
    }
  }

  function hqApply(p, dec, d, ref) {
    p.hq = { status: dec, date: d || today(), ref: ref || '' };
    var wr = prjReg(p), hold = dec === 'Approved' && wr && wr.status === 'Waiting for Permission';
    p.status = dec === 'Approved' ? (hold ? 'Waiting for Permission' : 'Ongoing') : dec;
    hist(p, 'HQ ' + dec.toLowerCase() + (ref ? ' (' + ref + ')' : '') + (dec === 'Approved' ? (hold ? '. Waiting for camp permission' : '. Project is Ongoing') : ''));
    var r = p.hqReg && byId(S.register, p.hqReg, 'ref'), rs = dec === 'Approved' ? 'Approved by Headquarter' : dec === 'Rejected' ? 'Not Approved' : '';
    if (r && rs && r.status !== rs) { r.status = rs; r.history.push([p.hq.date, rs]); if (ref) r.hq = ref; }
    if (dec === 'Approved' && !S.closeouts.some(function (c) { return c.project === p.id; })) S.closeouts.unshift({ project: p.id, stage: 'Whole project', delivered: p.end, paid: '', items: { ack: false, pcr: false, fin: false, inv: false, media: false, benlist: false } });
    audit('HQ decision: ' + dec, p.id);
  }


  // ---------- Payment receipts (Form 250) ----------
  var UNITS = { Pc: 'Adet / Pcs', Kg: 'Kilogram / Kg', Lt: 'Litre / Lt' };
  function rcTotal(r) { return r.items.reduce(function (s, i) { return s + i.q * i.p; }, 0); }
  // ---------- Cash Receipts: the cash book. Money in (HQ advances, other) minus money out (spending, Form 250, payroll, fuel) ----------
  var CASH_LINES = ['Food items', 'Transport & logistics', 'Staff cost', 'Monitoring & evaluation', 'Admin overhead (7%)', 'Contingency'];
  function cashAll() {
    var L = (S.cash || []).map(function (c) { return c; });
    S.receipts.forEach(function (r) { L.push({ id: r.id, dir: 'out', date: r.date, project: r.project, amount: rcTotal(r), kind: 'Form 250', payee: r.name, note: r.items[0].d, line: '', rc: r.id }); });
    (S.fuel || []).forEach(function (f) { L.push({ id: f.id, dir: 'out', date: f.date, project: f.project, amount: f.amount, kind: 'Fuel', payee: f.vehicle, note: f.litres + ' litres', line: 'Transport & logistics' }); });
    return L.filter(function (c) { return allPrj(curUser()) || (c.project && pOK(c.project)); }).sort(function (x, y) { return x.date < y.date ? 1 : x.date > y.date ? -1 : 0; });
  }
  function cashSum(list, dir) { return list.filter(function (c) { return c.dir === dir; }).reduce(function (x, c) { return x + c.amount; }, 0); }
  function cashLineOut(pid, line) { return (S.cash || []).filter(function (c) { return c.dir === 'out' && c.project === pid && c.line === line; }).reduce(function (x, c) { return x + c.amount; }, 0); }
  function cashKind(k) { return '<span class="badge ' + ({ 'HQ advance': 'ok', 'Other income': 'info', 'Spending': 'warn', 'Form 250': 'violet', 'Payroll': 'info', 'Fuel': '' }[k] || '') + '">' + esc(k) + '</span>'; }
  function cashChart(list) {
    var by = {}; list.filter(function (c) { return c.dir === 'out'; }).forEach(function (c) { var k = c.project || 'Office'; by[k] = (by[k] || 0) + c.amount; });
    var rows = Object.keys(by).map(function (k) { return [k, by[k]]; }).sort(function (x, y) { return y[1] - x[1]; });
    if (rows.length > 5) { var rest = rows.slice(5).reduce(function (x, r) { return x + r[1]; }, 0); rows = rows.slice(0, 5).concat([['Other', rest]]); }
    var tin = cashSum(list, 'in'), tout = cashSum(list, 'out'), bal = tin - tout, cols = ['#008dd2', '#17915a', '#e0a020', '#5b5bd6', '#d6463a', '#0b2a43'], acc = 0, stops = [];
    rows.forEach(function (r, i) { var a0 = acc; acc += tout ? r[1] / tout * 100 : 0; stops.push(cols[i] + ' ' + a0 + '% ' + acc + '%'); });
    var mx = Math.max(tin, tout, 1), bar = function (lbl, v, col) { return '<div style="margin-bottom:10px"><div class="row small"><span>' + lbl + '</span><span class="spacer"></span><b class="num">' + short(v) + '</b></div><div style="height:10px;background:#eef3f7;border-radius:5px;margin-top:4px"><div style="height:10px;border-radius:5px;width:' + Math.max(0, Math.round(v / mx * 100)) + '%;background:' + col + '"></div></div></div>'; };
    return '<div class="row" style="gap:22px;align-items:center;flex-wrap:wrap"><div class="donut" style="background:' + (stops.length ? 'conic-gradient(' + stops.join(',') + ')' : '#eef3f7') + '"><div><span><b>' + short(bal).replace('৳ ', '') + '</b><span class="small muted">balance</span></span></div></div>' +
      '<div style="display:grid;gap:7px;font-size:12.5px;min-width:170px">' + (rows.length ? rows.map(function (r, i) { return '<div><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:' + cols[i] + ';margin-right:6px"></i>' + esc(r[0] === 'Office' ? 'Office (no project)' : r[0] === 'Other' ? 'Other projects' : pname(r[0])) + '<div class="muted small" style="margin-left:16px">spent ' + short(r[1]) + '</div></div>'; }).join('') : '<span class="muted">No spending yet</span>') + '</div>' +
      '<div style="flex:1;min-width:200px">' + bar('Money in', tin, 'var(--ok)') + bar('Money out', tout, 'var(--bad)') + bar('Balance', Math.max(bal, 0), 'var(--brand)') + '</div></div>';
  }
  function cashCard() {
    return '<div class="card span2"><div class="card-h"><h3>Money in and out</h3><div class="spacer"></div><a href="#/receipts" class="small">Cash Receipts</a></div><div class="card-b">' + cashChart(cashAll()) + '</div></div>';
  }
  PAGES.receipts = function () {
    var ed = access('receipts') === 'edit', fm = ui.filter.cashM || '', every = cashAll(), allM = every.map(function (c) { return c.date.slice(0, 7); }).filter(function (m, i, x) { return x.indexOf(m) === i; }).sort().reverse();
    var list = every.filter(function (c) { return !fm || c.date.slice(0, 7) === fm; });
    var t = tabs('cash', [['sum', 'Summary'], ['in', 'Money in', list.filter(function (c) { return c.dir === 'in'; }).length], ['out', 'Money out', list.filter(function (c) { return c.dir === 'out'; }).length], ['f250', 'Form 250 receipts', S.receipts.length]].concat(canSee('payroll') ? [['pay', 'Payroll', S.payroll.length]] : []), 'sum');
    var h = head('Cash Receipts', 'The cash book: money that came in (HQ advances and other) minus every payment (spending, Form 250, payroll, fuel). The balance is what is in the accounts now.', ed ? '<button class="btn" data-act="cashIn">' + ic('plus') + 'Add money in</button><button class="btn" data-act="cashOut">' + ic('plus') + 'Add spending</button><button class="btn primary" data-act="newReceipt">' + ic('plus') + 'Form 250 receipt</button>' : '');
    h += '<div class="row wrap" style="margin-bottom:12px"><span class="small muted">Month</span><select class="select" data-chg="cashM" style="width:190px"><option value="">All months</option>' + allM.map(function (m) { return '<option value="' + m + '"' + (m === fm ? ' selected' : '') + '>' + monthName(m) + '</option>'; }).join('') + '</select>' + (allPrj(curUser()) ? '' : '<span class="small muted">Only the projects you can open are counted.</span>') + '</div>';
    var tin = cashSum(list, 'in'), tout = cashSum(list, 'out');
    h += '<div class="grid g3" style="margin-bottom:16px">' + kpi('down', 'ok', 'Money in', short(tin), fm ? monthName(fm) : 'all time', '#/receipts') + kpi('wallet', 'bad', 'Money out', short(tout), fm ? monthName(fm) : 'all time', '#/receipts') + kpi('coins', tin - tout < 0 ? 'bad' : '', fm ? 'Net for the month' : 'Balance', short(tin - tout), fm ? 'in minus out' : 'in the accounts now', '#/receipts') + '</div>';
    h += t.html;
    if (t.cur === 'sum') {
      var ps = {}; list.forEach(function (c) { var k = c.project || ''; ps[k] = ps[k] || { p: k, i: 0, o: 0 }; ps[k][c.dir === 'in' ? 'i' : 'o'] += c.amount; });
      var rows = Object.keys(ps).map(function (k) { return ps[k]; }).sort(function (x, y) { return y.i - x.i; });
      h += '<div class="grid g3"><div class="card span2"><div class="card-h"><h3>By project</h3><div class="spacer"></div><span class="small muted">Where the money came in for, and where it went</span></div>' + table([
        { t: 'Project', v: function (r) { return r.p ? '<b>' + esc(pname(r.p)) + '</b><div class="small muted">' + r.p + '</div>' : '<b>Office</b><div class="small muted">not tied to a project</div>'; } },
        { t: 'Money in', cls: 'right num', v: function (r) { return money(r.i); } },
        { t: 'Money out', cls: 'right num', v: function (r) { return money(r.o); } },
        { t: 'Balance', cls: 'right num', v: function (r) { return '<b style="color:' + (r.i - r.o < 0 ? 'var(--bad)' : 'inherit') + '">' + money(r.i - r.o) + '</b>'; } },
        { t: 'Used', v: function (r) { if (!r.i) return '<span class="small muted">no money in</span>'; var u = pct(r.o, r.i); return '<div class="row" style="min-width:110px">' + barHtml(u, burnCls(u)) + '<span class="small">' + u + '%</span></div>'; } }
      ], rows, { empty: 'Nothing recorded for this month.' }) + '</div>' +
        '<div class="card"><div class="card-h"><h3>At a glance</h3></div><div class="card-b">' + cashChart(list) + '</div></div></div>';
    } else if (t.cur === 'pay') {
      h += payrollBody();
    } else if (t.cur === 'in' || t.cur === 'out') {
      var dir = t.cur;
      h += '<div class="card">' + table([
        { t: 'Date', v: function (c) { return '<b>' + date(c.date) + '</b><div class="small muted">' + esc(c.id) + '</div>'; } },
        { t: dir === 'in' ? 'Source' : 'Type', v: function (c) { return cashKind(c.kind) + (c.adv ? '<div class="small muted" style="margin-top:3px">' + c.adv + '</div>' : ''); } },
        { t: 'Project', v: function (c) { return c.project ? esc(pname(c.project)) : '<span class="muted">Office</span>'; } },
        dir === 'in' ? { t: 'Reference', v: function (c) { return esc(c.ref || '-') + (c.note ? '<div class="small muted">' + esc(c.note) + '</div>' : ''); } } : { t: 'Paid to / for', v: function (c) { return esc(c.payee || '-') + '<div class="small muted">' + esc(c.line ? c.line + (c.note ? ' · ' + c.note : '') : c.note || '') + '</div>'; } },
        { t: 'Amount', cls: 'right num', v: function (c) { return '<b style="color:' + (dir === 'in' ? 'var(--ok)' : 'var(--bad)') + '">' + (dir === 'in' ? '+ ' : '- ') + money(c.amount) + '</b>'; } }
      ], list.filter(function (c) { return c.dir === dir; }), { empty: dir === 'in' ? 'No money came in this month.' : 'Nothing spent this month.' }) + '</div>';
    } else {
    var month = S.receipts.filter(function (r) { return r.date.slice(0, 7) === today().slice(0, 7); });
    h += '<div class="notice" style="margin-bottom:14px">' + ic('alert') + '<span>Every receipt needs the payee\'s signature and two TDV employees in charge. The amount is written in words automatically, and the printout matches the bilingual Turkish / English Form 250.</span></div>';
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('wallet', '', 'Paid this month', money(month.reduce(function (s, r) { return s + rcTotal(r); }, 0)), month.length + ' receipts', '#/receipts') + kpi('refresh', 'ok', 'Monthly recurring', S.receipts.filter(function (r) { return r.recurring; }).length, 'e.g. imam honorarium', '#/receipts') + kpi('clock', 'warn', 'Not posted to finance', S.receipts.filter(function (r) { return r.status !== 'Posted'; }).length, 'Admin posts them', '#/receipts') + kpi('file', '', 'All receipts', S.receipts.length, 'this year', '#/receipts') + '</div>';
    h += '<div class="card">' + table([
      { t: 'Receipt', v: function (r) { return '<b>' + r.id + '</b><div class="small muted">' + date(r.date) + '</div>'; } },
      { t: 'Item / service', v: function (r) { return esc(r.items[0].d) + (r.items.length > 1 ? ' <span class="muted small">+' + (r.items.length - 1) + ' more</span>' : '') + (r.recurring ? ' <span class="tag">Monthly</span>' : ''); } },
      { t: 'Paid to', v: function (r) { return esc(r.name) + '<div class="small muted">' + esc(r.org === '-' ? r.addr : r.org) + '</div>'; } },
      { t: 'Project', v: function (r) { return esc(pname(r.project)); } },
      { t: 'Amount', cls: 'right num', v: function (r) { return money(rcTotal(r)); } },
      { t: 'Status', v: function (r) { return badge(r.status); } }
    ], S.receipts, { rowAct: 'openReceipt', rowKey: 'id' }) + '</div>';
    }
    return h;
  };
  function openReceipt(id) {
    var r = byId(S.receipts, id); if (!r) return;
    var acts = '<button class="btn" data-act="printReceipt" data-id="' + r.id + '">' + ic('print') + 'Print Form 250</button>';
    if (r.recurring) acts += '<button class="btn" data-act="repeatReceipt" data-id="' + r.id + '">' + ic('refresh') + 'Next month</button>';
    if (r.status !== 'Posted' && isAdmin()) acts += '<button class="btn primary" data-act="postReceipt" data-id="' + r.id + '">' + ic('coins') + 'Post to finance</button>';
    overlay('<div class="drawer"><div class="dh"><div style="flex:1"><div class="small muted">Form 250 · Payment receipt</div><h3 style="margin-top:4px">' + r.id + '</h3><div style="margin-top:8px">' + badge(r.status) + (r.recurring ? ' <span class="tag">Monthly recurring</span>' : '') + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div><div class="db">' +
      table([{ t: 'Item', v: function (i) { return esc(i.d); } }, { t: 'Qty', cls: 'right num', v: function (i) { return i.q + ' ' + i.u; } }, { t: 'Unit price', cls: 'right num', v: function (i) { return money(i.p); } }, { t: 'Total', cls: 'right num', v: function (i) { return money(i.q * i.p); } }], r.items) +
      '<div class="row" style="margin:10px 2px"><span class="muted">Total</span><div class="spacer"></div><b style="font-size:18px">' + money(rcTotal(r)) + '</b></div><div class="small muted" style="margin:0 2px 8px">In words: ' + words(rcTotal(r)) + ' taka only.</div>' +
      '<div class="section-t">Paid to (organisation details)</div><dl class="kv"><dt>Company / organisation</dt><dd>' + esc(r.org) + '</dd><dt>Name</dt><dd>' + esc(r.name) + '</dd><dt>Telephone</dt><dd>' + esc(r.phone) + '</dd><dt>Address</dt><dd>' + esc(r.addr) + '</dd></dl>' +
      '<div class="section-t">Signatures</div><dl class="kv"><dt>Payee</dt><dd>' + esc(r.name) + '</dd><dt>Employee in charge</dt><dd>' + esc(r.staff1) + '</dd><dt>Employee in charge</dt><dd>' + esc(r.staff2) + '</dd><dt>Project</dt><dd>' + esc(pname(r.project)) + '</dd><dt>Date</dt><dd>' + date(r.date) + '</dd></dl>' +
      '<div class="section-t">Scanned signed copy</div><button class="btn sm" data-act="toast" data-msg="Upload of the signed paper copy (demo)">' + ic('camera') + 'Upload signed copy</button>' +
      '</div><div class="df">' + acts + '</div></div>');
  }
  function f250(r) {
    var tot = rcTotal(r), rows = r.items.slice(); while (rows.length < 5) rows.push(null);
    function sig(label, name) { return '<div class="sg"><div class="sl"></div><div class="sk">' + label + '</div><b>' + esc(name) + '</b></div>'; }
    return '<div class="f250"><div class="f-top"><img src="assets/logo-full.png" alt=""><div class="f-title"><b>TÜRKİYE DİYANET VAKFI</b><span>TÜRKİYE DİYANET FOUNDATION</span><h2>GİDER (ÖDEME) MAKBUZU</h2><span>PAYMENT RECEIPT</span></div><div class="f-no">FORM<b>250</b><span>' + r.id + '</span></div></div>' +
      '<div class="f-addr"><div><b>TÜRKİYE DİYANET VAKFI</b><br>Dr. Mediha Eldem Sokak No: 72/B<br>06420 Kocatepe - Çankaya / ANKARA</div><div class="f-slogan">ÜLKEMİZDE VE YEDİ KITADA<br>İNSANLIĞIN HİZMETİNDE</div><div class="f-date">Tarih / Date<b>' + dmy(r.date) + '</b></div></div>' +
      '<table class="pt"><thead><tr><th>İşin Mahiyeti<small>Item for Purchase</small></th><th style="width:70px">Miktar<small>Amount</small></th><th style="width:110px">Birim<small>Unit</small></th><th style="width:110px">Birim Fiyatı<small>Unit Price</small></th><th style="width:120px">Toplam Fiyat<small>Total Price</small></th></tr></thead><tbody>' +
      rows.map(function (it) { return it ? '<tr><td>' + esc(it.d) + '</td><td class="r">' + it.q + '</td><td>' + (UNITS[it.u] || it.u) + '</td><td class="r">' + trn(it.p) + '</td><td class="r">' + trn(it.q * it.p) + '</td></tr>' : '<tr><td>&nbsp;</td><td></td><td></td><td></td><td class="r">0,00</td></tr>'; }).join('') +
      '<tr class="tot"><td colspan="4" class="r">Toplam / Total</td><td class="r">' + trn(tot) + '</td></tr></tbody></table>' +
      '<div class="f-h">Hizmet Alınan Kişi / Firma / Kurum Bilgileri · Organization Details</div><table class="pt kvt"><tbody><tr><td>Firma / Kurum Adı · Company Name</td><td>' + esc(r.org) + '</td></tr><tr><td>Adı Soyadı · Name and Surname</td><td>' + esc(r.name) + '</td></tr><tr><td>Telefon Numarası · Telephone Number</td><td>' + esc(r.phone) + '</td></tr><tr><td>Adres · Address</td><td>' + esc(r.addr) + '</td></tr></tbody></table>' +
      '<p class="f-words"><b>Yalnız:</b> ' + words(tot) + ' taka only.</p>' +
      '<p class="small">Türkiye Diyanet Vakfı görevlilerinden yukarıda belirtilen mal / iş / hizmet bedelini nakit olarak aldım.<br><i>I received the above mentioned amount for the goods / work / service in cash from Türkiye Diyanet Foundation staff.</i></p>' +
      '<div class="signs" style="grid-template-columns:1fr 1fr 1fr">' + sig('Görevli Personel · Employee in Charge', r.staff1) + sig('Görevli Personel · Employee in Charge', r.staff2) + sig('Adı Soyadı ve İmza · Name and Signature', r.name) + '</div>' +
      '<p class="f-note"><b>Önemli Not:</b> Bu belge sadece mal / iş / hizmet bedeli karşılığı FATURA temin edilemediği durumlarda düzenlenmektedir.<br><i>Important: this document is issued only when an INVOICE cannot be obtained for the goods / work / service.</i></p></div>';
  }

  // ---------- Document register (TDF reference) ----------
  var MPC_PRG = 'PRG-06'; // Multipurpose Center: under Education (Program Coordinator), its letters are numbered TDF-MPC-…
  var REG_FLOW = {
    Official: ['Submitted', 'Waiting for Permission (CiC)', 'Approved by CiC', 'Waiting for Permission (RRRC)', 'Approved by RRRC', 'Waiting for Headquarter Permission', 'Approved by Headquarter', 'Project Implemented', 'Not Approved'],
    Finance: ['Submitted', 'Waiting for Headquarter Permission', 'Approved by Headquarter', 'Not Approved']
  };
  // 'Waiting for Permission (CiC)': the bracket stays in the history, the status shows the client's words
  function regWord(x) { return String(x).replace(/ \((CiC|RRRC)\)$/, ''); }
  function regWait(r) { return /^Waiting/.test(r.status); }
  function regLast(r) { return r.history.length ? r.history[r.history.length - 1][0] : (r.date || today()); }
  function regWho(r) { var w = r.history.filter(function (x) { return /\((CiC|RRRC)\)$/.test(x[1]); }).pop(); return w ? w[1].replace(/^.*\(|\)$/g, '') : 'CiC / RRRC'; }
  function regOpen(r) { return !/^Approved|^Not Approved|^Project Implemented/.test(r.status); }
  function regBadge(s) { if (!s) return '<span class="muted small">No status yet</span>'; var c = /^Not/.test(s) ? 'bad' : /^Approved|^Project Implemented/.test(s) ? 'ok' : /Headquarter/.test(s) ? 'violet' : /^Waiting/.test(s) ? 'warn' : 'info'; return '<span class="badge ' + c + '">' + esc(s) + '</span>'; }
  function refCode(pid, dp) { var p = pid && project(pid); return p && p.program === MPC_PRG ? 'MPC' : dp; }
  function prjRef(p) { var r = prjReg(p); return r ? r.ref : ''; }
  function prjReg(p) { return S.register.filter(function (x) { return x.kind === 'Official' && x.about && x.about[0] === 'Project' && x.about[1] === p.id; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0]; }
  function regRef(kind, dp, d, code) { var yr = d.slice(0, 4), n = 1 + S.register.filter(function (r) { return r.kind === kind && (kind === 'Official' || r.dept === dp) && r.date.slice(0, 4) === yr; }).reduce(function (m, r) { return Math.max(m, +String(r.ref).split('-').pop() || 0); }, 0); return (kind === 'Finance' ? 'BD' : 'TDF') + '-' + (code || dp) + '-' + d.replace(/-/g, '') + '-' + String(n).padStart(3, '0'); }
  PAGES.register = function () {
    var t = tabs('reg', [['Official', 'Official documents', S.register.filter(function (r) { return r.kind === 'Official'; }).length], ['Finance', 'Finance documents', S.register.filter(function (r) { return r.kind === 'Finance'; }).length]]);
    var dp = ui.filter.regDept || '';
    var list = S.register.filter(function (r) { return r.kind === t.cur && (!dp || r.dept === dp); }).sort(function (a, b) { return (a.date || a.at) < (b.date || b.at) ? 1 : -1; });
    var h = head('Document Register', 'Official and finance documents sent from the Bangladesh Coordination Office, with their reference numbers and approval status at CiC, RRRC and TDV Headquarter. Replaces the TDF reference Excel sheets.', '<button class="btn" data-act="toast" data-msg="Register exported to Excel in the TDF reference layout (demo)">' + ic('down') + 'Excel</button><button class="btn primary" data-act="newReg">' + ic('plus') + 'New entry</button>');
    var all = S.register;
    var cnt = function (f) { return all.filter(f).length; }, wt = all.filter(function (r) { return r.status === 'Waiting for Permission'; });
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('file', '', 'Submitted', cnt(function (r) { return r.status === 'Submitted'; }), cnt(function (r) { return !r.status; }) + ' with no status yet', '#/register') + kpi('shield', 'warn', 'Waiting for Permission', wt.length, wt.filter(function (r) { return regWho(r) === 'CiC'; }).length + ' at CiC, ' + wt.filter(function (r) { return regWho(r) === 'RRRC'; }).length + ' at RRRC', '#/register') + kpi('mega', '', 'Waiting for Headquarter Permission', cnt(function (r) { return r.status === 'Waiting for Headquarter Permission'; }), 'sent to Ankara', '#/register') + kpi('check', 'ok', 'Approved or implemented', cnt(function (r) { return /^Approved|^Project Implemented/.test(r.status); }), cnt(function (r) { return r.status === 'Not Approved'; }) + ' not approved', '#/register') + '</div>';
    h += t.html + '<div class="card"><div class="toolbar"><select class="select" data-act="filter" data-k="regDept"><option value="">All departments</option>' + S.departments.map(function (d) { return '<option value="' + d.code + '" ' + (dp === d.code ? 'selected' : '') + '>' + d.code + ' - ' + esc(d.name) + '</option>'; }).join('') + '</select><span class="small muted">Reference format: <b>' + (t.cur === 'Finance' ? 'BD' : 'TDF') + '-DEPT-YYYYMMDD-SERIAL</b>, generated automatically</span></div>';
    var cols = [
      { t: 'SL', cls: 'num muted', v: function (r, i) { return i + 1; } },
      { t: 'Particular', v: function (r) { return '<b>' + esc(r.particular) + '</b>' + (r.type ? '<div class="small muted">' + esc(ptl(r.type)) + '</div>' : '') + (r.about ? '<div class="small muted">' + esc(aboutText(r)) + '</div>' : ''); } },
      { t: 'Dept', v: function (r) { var c = String(r.ref).split('-')[1]; return '<span class="tag">' + r.dept + '</span>' + (c && c !== r.dept ? '<div class="small muted">' + esc(c) + '</div>' : ''); } },
      { t: 'Date', v: function (r) { return date(r.date); } },
      { t: 'BD Coordination Office ref.', cls: 'num', v: function (r) { return '<b>' + esc(r.ref) + '</b>'; } },
      { t: 'Status', v: function (r) { return regBadge(r.status) + (regWait(r) ? '<div class="small muted">' + (r.status === 'Waiting for Permission' ? regWho(r) + ' · ' : '') + daysSince(regLast(r)) + ' days</div>' : ''); } }
    ];
    if (t.cur === 'Official') cols.push({ t: 'RRRC / CiC ref.', cls: 'num', v: function (r) { return esc(r.ext) || '-'; } });
    cols.push({ t: 'TDV HQ ref.', cls: 'num', v: function (r) { return esc(r.hq) || '-'; } });
    cols.push({ t: t.cur === 'Official' ? 'PCR' : 'Approved doc.', v: function (r) { return r.link ? '<span class="row small">' + ic('file') + esc(r.link) + '</span>' : '-'; } });
    h += table(cols, list, { rowAct: 'openReg', rowKey: 'ref', empty: 'No entries.' }) + '</div>';
    return h;
  };
  function openReg(ref) {
    var r = byId(S.register, ref, 'ref'); if (!r) return; var d = dept(r.dept) || {};
    var flow = REG_FLOW[r.kind], next = flow.filter(function (s) { return regWord(s) !== r.status && r.history.map(function (x) { return x[1]; }).indexOf(s) < 0; });
    overlay('<div class="drawer"><div class="dh"><div style="flex:1"><div class="small muted">' + r.kind + ' document · ' + esc(d.name || r.dept) + '</div><h3 style="margin-top:4px">' + esc(r.particular) + '</h3><div style="margin-top:8px">' + regBadge(r.status) + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div><div class="db">' +
      '<dl class="kv"><dt>BD office ref.</dt><dd><b>' + esc(r.ref) + '</b></dd><dt>Date</dt><dd>' + date(r.date) + '</dd><dt>Department</dt><dd>' + r.dept + '</dd><dt>Linked to</dt><dd>' + aboutLink(r) + '</dd>' + (r.kind === 'Official' ? '<dt>RRRC / CiC ref.</dt><dd>' + (esc(r.ext) || '-') + '</dd>' : '') + '<dt>TDV HQ ref.</dt><dd>' + (esc(r.hq) || '-') + '</dd><dt>' + (r.kind === 'Official' ? 'PCR' : 'Approved document') + '</dt><dd>' + (r.link ? esc(r.link) : '-') + '</dd></dl>' +
      '<div class="section-t">Status history</div><div class="timeline">' + (r.history.length ? r.history.map(function (x) { return '<div><b>' + esc(x[1]) + '</b><div class="small muted">' + date(x[0]) + '</div></div>'; }).join('') : '<div class="muted">No status recorded yet</div>') + '</div>' +
      (regOpen(r) ? '<div class="section-t">Update status</div><div class="form-grid"><div class="field"><label>New status</label><select class="select" id="regNext">' + opts(next) + '</select></div><div class="field"><label>Date</label><input class="input" type="date" id="regDate" value="' + today() + '"></div>' + (r.kind === 'Official' ? '<div class="field"><label>RRRC / CiC ref.</label><input class="input" id="regExt" value="' + esc(r.ext) + '"></div>' : '') + '<div class="field"><label>TDV HQ ref.</label><input class="input" id="regHq" value="' + esc(r.hq) + '"></div><div class="field full"><label>' + (r.kind === 'Official' ? 'PCR file' : 'Approved document') + '</label><input class="input" id="regLink" value="' + esc(r.link) + '" placeholder="Upload or file name"></div></div>' : '<div class="notice" style="margin-top:14px">' + ic('check') + '<span>Closed. No further status changes.</span></div>') +
      '</div>' + (regOpen(r) ? '<div class="df"><button class="btn primary" data-act="regUpdate" data-id="' + esc(r.ref) + '">Save status</button></div>' : '') + '</div>');
  }

  // ---------- Organisation ----------
  PAGES.org = function () {
    var o = S.org, P = S.people;
    function boxp(title, name, cls) { return '<div class="ob ' + (cls || '') + '"><b>' + esc(title) + '</b>' + (name ? '<span>' + esc(name) + '</span>' : '') + '</div>'; }
    var unitName = {}; S.staff.forEach(function (s) { unitName[s.title] = s.name; }); unitName['Purchase and Procurement'] = 'Tanvir Ahmed'; unitName['Civil Engineer'] = 'Engr. Tariqul Alam'; unitName['Multipurpose Center'] = unitName['Soap Training Center'] = P['Social and Cultural Development Coordinator'];
    var h = head('Organisation', 'Bangladesh Coordination Office, Cox\'s Bazar. Approval chains and permissions follow this structure.', isAdmin() ? '<a class="btn" href="#/workflow">' + ic('list') + 'Approval workflows</a>' : '');
    h += '<div class="card card-b"><div class="orgc"><div class="ol">' + boxp(o.top, P[o.top], 'top') + '</div><div class="ol">' + boxp(o.middle, P[o.middle], 'mid') + '</div><div class="obr">' + o.branches.map(function (b) {
      return '<div class="ocol">' + boxp(b.title, P[b.title], 'br') + '<div class="ounits">' + b.units.map(function (u) { return boxp(u, unitName[u] || (o.notes || {})[u] || ''); }).join('') + '</div></div>';
    }).join('') + '</div></div></div>';
    h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Departments and their requisition forms</h3></div>' + table([
      { t: 'Code', v: function (d) { return '<span class="tag">' + d.code + '</span>'; } },
      { t: 'Department', v: function (d) { return '<b>' + esc(d.name) + '</b>'; } },
      { t: 'Head', v: function (d) { return esc(d.head) + '<div class="small muted">' + esc(d.title) + '</div>'; } },
      { t: 'Reports to', v: function (d) { return esc(d.line === '-' ? '-' : d.line); } },
      { t: 'Requisition chain', v: function (d) { var k = Object.keys(S.reqTemplates).filter(function (c) { return S.reqTemplates[c].dept === d.code; })[0]; if (!k) return '<span class="muted small">Document register, finance advances</span>'; var tp = S.reqTemplates[k]; return '<span class="small">' + [tp.requester].concat(tp.steps.map(function (s) { return s[1]; })).join(' → ') + '</span>'; } }
    ], S.departments) + '</div>';
    var holders = Object.keys(S.people).filter(function (k) { return ['HQ Approval', 'RRRC / CiC'].indexOf(k) < 0; });
    h += '<div class="card" style="margin-top:16px"><div class="card-h"><div><h3>Role holders</h3><div class="small muted">Approval chains use roles. Change the person here when staff change; no chain needs editing.</div></div></div>' + table([
      { t: 'Role', v: function (k) { return '<b>' + esc(k) + '</b>'; } },
      { t: 'Held by', v: function (k) { return isAdmin() ? '<select class="select sm" data-chg="holder" data-role="' + esc(k) + '" style="max-width:260px">' + opts(S.staff.map(function (x) { return x.name; }).concat(S.staff.some(function (x) { return x.name === S.people[k]; }) ? [] : [S.people[k]]), S.people[k]) + '</select>' : esc(S.people[k]); } },
      { t: 'Signs in', v: function (k) { var n = S.chains.filter(function (c) { return c.steps.indexOf(k) > -1; }).length; return n ? n + ' chain' + (n > 1 ? 's' : '') : '<span class="muted small">-</span>'; } }
    ], holders) + '</div>';
    return h;
  };

  // ---------- Actions for the client forms ----------
  ACT.reqFilter = function (el) { ui.filter.reqCat = el.dataset.v; render(); };
  ACT.openReq = function (el) { openReq(el.dataset.id || el.dataset.i); };
  ACT.printReq = function (el) { var r = byId(S.requisitions, el.dataset.id); if (r) printView('Requisition letter · ' + r.id, '<div class="letter">' + reqLetter(r) + '</div>'); };
  ACT.doPrint = function () { window.print(); };
  ACT.newReq = function () {
    var cat = 'Education', d0 = dept(S.reqTemplates[cat].dept);
    form('New requisition', 'Pick the department form. The signature chain is set automatically from the form.',
      fieldH('Requisition form', '<select class="select" name="cat" data-chg="reqCat">' + opts(REQ_CATS.map(function (c) { return [c, c + ' (' + S.reqTemplates[c].dept + ')']; }), cat) + '</select>') +
      fieldH('Date', '<input class="input" name="date" type="date" value="' + today() + '">') +
      '<div class="full" id="reqChainPrev">' + reqChainPreview(cat) + '</div>' +
      fieldH('Subject: Requisition for', '<input class="input" name="subject" required placeholder="e.g. Teaching materials for Learning Centre 3">', true) +
      fieldH('Why are these materials needed?', '<textarea class="input" name="reason" rows="2" required></textarea>', true) +
      fieldH('Requested by (name)', '<input class="input" name="requester" required value="' + esc(d0 ? '' : '') + '" placeholder="Name">') +
      fieldH('Designation', '<input class="input" name="reqTitle" id="reqTitle" value="' + esc(S.reqTemplates[cat].requester) + '">') +
      fieldH('School / centre (Education and Social and Cultural Development)', '<input class="input" name="school" placeholder="e.g. TDV Learning Centre 3, Camp 8E">') +
      fieldH('Project', '<select class="select" name="project"><option value="">No project</option>' + projOpts() + '</select>') +
      '<div class="full"><label class="small" style="font-weight:600;color:var(--ink-2)">Item details</label>' + itemRows(5, [{ t: 'Particular', f: function (i) { return '<input class="input sm" name="ip' + i + '"' + (i ? '' : ' required') + '>'; } }, { t: 'Quantity', w: '120px', f: function (i) { return '<input class="input sm" name="iq' + i + '"' + (i ? '' : ' required') + ' placeholder="e.g. 50 pcs">'; } }, { t: 'Remarks', f: function (i) { return '<input class="input sm" name="ir' + i + '">'; } }]) + '</div>',
      'Submit requisition',
      function (v) {
        var tp = S.reqTemplates[v.cat], items = [];
        for (var i = 0; i < 5; i++) if (v['ip' + i]) items.push({ p: v['ip' + i], q: v['iq' + i] || '', r: v['ir' + i] || '' });
        var id = nextId('REQ-2026-', S.requisitions, 'id', 4), aid = nextId('APR-', S.approvals);
        S.requisitions.unshift({ id: id, cat: v.cat, date: v.date, subject: v.subject, reason: v.reason, requester: v.requester, reqTitle: v.reqTitle || tp.requester, school: v.school, project: v.project, apr: aid, items: items });
        S.approvals.unshift({ id: aid, type: 'Requisition', req: id, title: id + ': ' + v.subject, project: v.project || '-', requester: v.requester, amount: 0, date: v.date, chain: tp.steps.map(function (s) { return s[1]; }), step: 0, status: 'Pending', budgetLine: v.cat + ' requisition', docs: [], priority: 'Normal' });
        audit('Created requisition', id); save(); location.hash = '#/requisitions'; ui.tab.req = 'Pending'; render(); toast(id + ' sent to ' + tp.steps[0][1]);
      });
    var m = document.querySelector('#mform'); if (m) m.style.width = '760px';
  };
  ACT.reqToPR = function (el) {
    var r = byId(S.requisitions, el.dataset.id);
    form('Send to procurement', r.id + ' · ' + esc(r.subject),
      fieldH('Items', '<input class="input" name="item" value="' + esc(r.items.map(function (x) { return x.p + ' x ' + x.q; }).join('; ')) + '">', true) +
      fieldH('Estimated amount (BDT)', '<input class="input" name="amount" type="number" min="0" required placeholder="250000">') +
      fieldH('Project', picker('project', projItems(), { value: r.project, req: true, what: 'a project', ph: 'Search project by name or code' })), 'Create purchase request',
      function (v) {
        var id = nextId('PR-', S.procurement), chain = purchaseChain(r.project);
        S.procurement.unshift({ id: id, item: v.item, project: v.project, amount: +v.amount, stage: 'PR', supplier: '-', date: today(), req: r.id });
        S.approvals.unshift({ id: nextId('APR-', S.approvals), type: 'Purchase', title: id + ': from ' + r.id, project: v.project, requester: me().name, amount: +v.amount, date: today(), chain: chain, step: 0, status: 'Pending', budgetLine: 'From approved requisition ' + r.id, docs: [r.id + '.pdf'], priority: 'Normal' });
        r.pr = id; audit('Sent to procurement', r.id + ' → ' + id); save(); if (canSee('procurement')) location.hash = '#/procurement'; render(); toast(id + ' created from ' + r.id);
      });
  };
  ACT.newReceipt = function () {
    form('New payment receipt (Form 250)', 'Only when an invoice cannot be obtained. Up to 5 lines, as on the paper form.',
      fieldH('Date', '<input class="input" name="date" type="date" value="' + today() + '">') +
      fieldH('Project', picker('project', projItems(), { value: '', req: true, what: 'a project', ph: 'Search project by name or code' })) +
      '<div class="full">' + itemRows(5, [{ t: 'Item for purchase (İşin mahiyeti)', f: function (i) { return '<input class="input sm" name="d' + i + '"' + (i ? '' : ' required') + '>'; } }, { t: 'Amount', w: '80px', f: function (i) { return '<input class="input sm" type="number" min="0" step="any" name="q' + i + '" value="' + (i ? '' : 1) + '">'; } }, { t: 'Unit', w: '90px', f: function (i) { return '<select class="select sm" name="u' + i + '">' + opts([['Pc', 'Pcs'], ['Kg', 'Kg'], ['Lt', 'Litre']]) + '</select>'; } }, { t: 'Unit price', w: '110px', f: function (i) { return '<input class="input sm" type="number" min="0" step="any" name="p' + i + '">'; } }]) + '</div>' +
      fieldH('Company / organisation', '<input class="input" name="org" placeholder="- if a person">') +
      fieldH('Name and surname of payee', '<input class="input" name="name" required>') +
      fieldH('Telephone', '<input class="input" name="phone">') +
      fieldH('Address', '<input class="input" name="addr">') +
      fieldH('Employee in charge 1', '<select class="select" name="staff1">' + opts(S.staff.map(function (s) { return s.name; }), me().name) + '</select>') +
      fieldH('Employee in charge 2', '<select class="select" name="staff2">' + opts(S.staff.map(function (s) { return s.name; }), 'Afzalur Rahman') + '</select>') +
      fieldH('Monthly recurring payment?', '<select class="select" name="recurring">' + opts([['no', 'No'], ['yes', 'Yes, e.g. honorarium or rent']]) + '</select>'), 'Save receipt',
      function (v) {
        var items = []; for (var i = 0; i < 5; i++) if (v['d' + i]) items.push({ d: v['d' + i], q: +v['q' + i] || 1, u: v['u' + i], p: +v['p' + i] || 0 });
        var id = nextId('F250-2026-', S.receipts, 'id', 4);
        S.receipts.unshift({ id: id, date: v.date, project: v.project, items: items, org: v.org || '-', name: v.name, phone: v.phone, addr: v.addr, staff1: v.staff1, staff2: v.staff2, recurring: v.recurring === 'yes', status: 'Signed' });
        audit('Created Form 250', id); save(); location.hash = '#/receipts'; render(); toast(id + ' saved: ' + words(items.reduce(function (s, x) { return s + x.q * x.p; }, 0)) + ' taka');
      });
    var m = document.querySelector('#mform'); if (m) m.style.width = '760px';
  };
  function cashPrjOpts() { return '<option value="">Office (no project)</option>' + VP().filter(function (p) { return ['Ongoing', 'Completed', 'Waiting for Permission', 'Sent to HQ', 'To send to HQ'].indexOf(p.status) > -1; }).map(function (p) { return '<option value="' + p.id + '">' + p.id + ' - ' + esc(p.name) + '</option>'; }).join(''); }
  ACT.cashIn = function () {
    form('Add money in', 'Money that came into the accounts. HQ advances are best recorded from the advance itself (Record money received).',
      fieldH('Date', '<input class="input" type="date" name="date" value="' + today() + '" required>') +
      fieldH('Source', '<select class="select" name="kind"><option>Other income</option><option>HQ advance</option></select>') +
      fieldH('Project', '<select class="select" name="project">' + cashPrjOpts() + '</select>') +
      fieldH('Amount (BDT)', '<input class="input" type="number" min="1" name="amount" required>') +
      fieldH('Bank / reference', '<input class="input" name="ref" placeholder="e.g. Islami Bank deposit 4471">') +
      fieldH('Note', '<input class="input" name="note" placeholder="e.g. Refund from supplier">'), 'Add money in',
      function (v) { var id = nextId('CB-', S.cash = S.cash || [], 'id', 3); S.cash.unshift({ id: id, dir: 'in', date: v.date, project: v.project, amount: +v.amount, kind: v.kind, ref: v.ref, note: v.note, by: me().name }); audit('Money in', id + ' ' + money(+v.amount)); save(); ui.tab.cash = 'in'; render(); toast(money(+v.amount) + ' added to Cash Receipts'); });
  };
  ACT.cashOut = function () {
    form('Add spending', 'A payment from the accounts. It is taken off the balance and added to the project budget line (Actual).',
      fieldH('Date', '<input class="input" type="date" name="date" value="' + today() + '" required>') +
      fieldH('Project', '<select class="select" name="project">' + cashPrjOpts() + '</select>') +
      fieldH('Budget line', '<select class="select" name="line">' + opts(CASH_LINES) + '</select>') +
      fieldH('Paid to', '<input class="input" name="payee" required placeholder="Person or company">') +
      fieldH('Amount (BDT)', '<input class="input" type="number" min="1" name="amount" required>') +
      fieldH('Paid by', '<select class="select" name="method"><option>Bank transfer</option><option>Cheque</option><option>Cash</option></select>') +
      fieldH('Receipt / invoice', '<input class="input" type="file" name="file">') +
      fieldH('Note', '<input class="input" name="note" placeholder="What it was for">'), 'Add spending',
      function (v) { var id = nextId('CB-', S.cash = S.cash || [], 'id', 3); S.cash.unshift({ id: id, dir: 'out', date: v.date, project: v.project, amount: +v.amount, kind: 'Spending', line: v.project ? v.line : '', payee: v.payee, note: (v.note || '') + (v.method ? (v.note ? ' · ' : '') + v.method : ''), file: v.file, by: me().name }); audit('Money out', id + ' ' + money(+v.amount)); save(); ui.tab.cash = 'out'; render(); toast(money(+v.amount) + ' taken off the balance'); });
  };
  ACT.advReceive = function (el) {
    var ad = byId(S.advances, el.dataset.id), left = ad.received - advIn(ad), ps = VP().filter(function (p) { return projDept(p.id) === ad.dept && p.status === 'Ongoing'; });
    closeOverlay();
    form('Record money received', ad.id + ' · ' + esc(advLabel(ad)) + '. HQ approved ' + money(ad.received) + (advIn(ad) ? ', ' + money(advIn(ad)) + ' already recorded' : '') + '. Split what arrived between the projects it is for.',
      fieldH('Date received', '<input class="input" type="date" name="date" value="' + today() + '" required>') +
      fieldH('Bank reference', '<input class="input" name="ref" required placeholder="e.g. HQ transfer TRF-26-1182">') +
      '<div class="full"><table class="t"><thead><tr><th>For</th><th style="width:170px">Amount (BDT)</th></tr></thead><tbody>' + ps.map(function (p, i) { return '<tr><td><b>' + esc(p.name) + '</b><div class="small muted">' + p.id + '</div></td><td><input class="input sm" type="number" min="0" name="a_' + p.id + '"' + (i === 0 ? ' value="' + left + '"' : '') + '></td></tr>'; }).join('') + '<tr><td><b>Office</b><div class="small muted">not tied to a project</div></td><td><input class="input sm" type="number" min="0" name="a_office"' + (ps.length ? '' : ' value="' + left + '"') + '></td></tr></tbody></table></div>', 'Record money in',
      function (v) {
        var rows = Object.keys(v).filter(function (k) { return /^a_/.test(k) && +v[k] > 0; }); if (!rows.length) { toast('Enter at least one amount'); return; }
        S.cash = S.cash || []; var tot = 0;
        rows.forEach(function (k) { var id = nextId('CB-', S.cash, 'id', 3), pid = k === 'a_office' ? '' : k.slice(2); tot += +v[k]; S.cash.unshift({ id: id, dir: 'in', date: v.date, project: pid, amount: +v[k], kind: 'HQ advance', adv: ad.id, ref: v.ref, note: advLabel(ad), by: me().name }); });
        audit('Advance money received', ad.id + ' ' + money(tot)); save(); ui.tab.cash = 'in'; location.hash = '#/receipts'; render(); toast(money(tot) + ' from ' + ad.id + ' added to Cash Receipts');
      });
  };
  ACT.openReceipt = function (el) { openReceipt(el.dataset.id || el.dataset.i); };
  ACT.printReceipt = function (el) { var r = byId(S.receipts, el.dataset.id); if (r) printView('Form 250 · ' + r.id, f250(r)); };
  ACT.postReceipt = function (el) {
    var r = byId(S.receipts, el.dataset.id), p = project(r.project);
    var vid = nextId('PV-2026-', S.vouchers.filter(function (x) { return x.id.indexOf('PV-') === 0; }), 'id', 4);
    S.vouchers.unshift({ id: vid, date: today(), desc: 'Form 250 ' + r.id + ' - ' + r.name, project: r.project, account: '5900 Cash expense (no invoice)', debit: rcTotal(r), credit: 0 });
    r.status = 'Posted'; audit('Posted to finance', r.id + ' → ' + vid); save(); render(); toast(r.id + ' posted as ' + vid);
  };
  ACT.repeatReceipt = function (el) {
    var r = byId(S.receipts, el.dataset.id), n = JSON.parse(JSON.stringify(r));
    n.id = nextId('F250-2026-', S.receipts, 'id', 4); n.date = today(); n.status = 'Signed';
    S.receipts.unshift(n); audit('Created Form 250', n.id + ' (monthly)'); save(); render(); toast(n.id + ' created for this month; print it for signatures');
  };
  ACT.newReg = function () {
    form('New register entry', 'The BD Coordination Office reference number is generated when you save.',
      fieldH('Register', '<select class="select" name="kind">' + opts([['Official', 'Official documents (TDF-…)'], ['Finance', 'Finance documents (BD-…)']], ui.tab.reg || 'Official') + '</select>') +
      fieldH('Department', '<select class="select" name="dept">' + opts(S.departments.map(function (d) { return [d.code, d.code + ' - ' + d.name]; }).concat([['MPC', 'EDU - Multipurpose Center (numbered MPC)']])) + '</select>') +
      fieldH('Particular', '<input class="input" name="particular" required placeholder="e.g. Permission for distribution in Camp 4">', true) +
      fieldH('Date', '<input class="input" name="date" type="date" value="' + today() + '">') +
      fieldH('Status', '<select class="select" name="status">' + opts(['Submitted', 'Waiting for Permission (CiC)', 'Waiting for Permission (RRRC)', 'Waiting for Headquarter Permission']) + '</select>'), 'Save and generate reference',
      function (v) {
        var code = v.dept; if (v.dept === 'MPC') v.dept = 'EDU';
        var ref = regRef(v.kind, v.dept, v.date, code);
        S.register.unshift({ kind: v.kind, particular: v.particular, dept: v.dept, date: v.date, ref: ref, status: regWord(v.status), ext: '', hq: '', link: '', history: [[v.date, 'Submitted']].concat(v.status !== 'Submitted' ? [[v.date, v.status]] : []) });
        ui.tab.reg = v.kind; audit('Register entry', ref); save(); location.hash = '#/register'; render(); toast('Reference ' + ref + ' created');
      });
  };
  ACT.openReg = function (el) { openReg(el.dataset.id || el.dataset.i); };
  ACT.regUpdate = function (el) {
    var r = byId(S.register, el.dataset.id, 'ref'), g = function (id) { var x = document.getElementById(id); return x ? x.value : null; };
    var st = g('regNext'); if (!st) return;
    r.status = regWord(st); r.history.push([g('regDate') || today(), st]);
    if (g('regExt') !== null) r.ext = g('regExt'); r.hq = g('regHq'); r.link = g('regLink');
    var lp = r.about && r.about[0] === 'Project' && project(r.about[1]);
    var la = S.approvals.filter(function (x) { return x.hq && x.hq.reg === r.ref && hqOpen(x); })[0];
    if (la && (st === 'Approved by Headquarter' || st === 'Not Approved')) hqRecordDo(la, { dec: st === 'Approved by Headquarter' ? 'Approved' : 'Rejected', d: g('regDate') || today(), ref: r.hq, remark: 'Recorded from the Document Register', files: '' });
    else if (lp && lp.status === 'Sent to HQ' && (st === 'Approved by Headquarter' || st === 'Not Approved')) hqApply(lp, st === 'Approved by Headquarter' ? 'Approved' : 'Rejected', g('regDate') || today(), r.hq);
    else if (lp && lp.status === 'Waiting for Permission' && /^Approved by (CiC|RRRC)$/.test(st)) { lp.status = 'Ongoing'; hist(lp, st + ' (' + r.ref + '). Work can start'); }
    audit('Register status: ' + st, r.ref); save(); render(); toast(r.ref + ': ' + st);
  };
  ACT.ppfAddRow = function (el) {
    var tb = document.querySelector('#' + el.dataset.t + ' tbody'), rows = tb.querySelectorAll('tr');
    if (rows.length >= +el.dataset.max) { toast('The form allows up to ' + el.dataset.max + ' rows'); return; }
    var n = rows[rows.length - 1].cloneNode(true); n.querySelectorAll('input').forEach(function (i) { i.value = ''; }); n.querySelector('td').textContent = rows.length + 1; var bt = n.querySelector('.btot'); if (bt) bt.textContent = '0.00';
    tb.appendChild(n); ppfCalc();
  };
  ACT.pkPick = pkPick; ACT.pkDel = pkDel;
  ACT.reassign = function (el) {
    var isTask = el.dataset.k === 'task', x = isTask ? byId(S.tasks, el.dataset.id) : S.activities[+el.dataset.id]; if (!x) return;
    var before = ownersOf(x).slice(), label = isTask ? x.title : x.name;
    form('Reassign ' + (isTask ? 'task' : 'activity'), esc(label) + ' · now with ' + esc(before.join(', ')),
      fieldH('Assign to (one or more)', picker('owners', staffItems(), { multi: true, req: true, value: before, what: 'who does it', ph: 'Search staff by name or title' }), true) +
      fieldH('Assigned by', '<input class="input" value="' + esc(me().name) + ' · ' + date(today()) + '" readonly>'), 'Save',
      function (v) {
        var ow = v.owners.split('|'); x.owners = ow; delete x.owner; x.by = me().name; x.at = today();
        notify(ow.filter(function (n) { return before.indexOf(n) < 0; }), (isTask ? '“' : 'Activity “') + label + '” was reassigned to you by ' + me().name, isTask ? '#/tasks' : '#/project/' + x.project, null, 'assign');
        var p = project(x.project); if (p) hist(p, (isTask ? 'Task' : 'Activity') + ' "' + label + '" reassigned from ' + before.join(', ') + ' to ' + ow.join(', '));
        audit('Reassigned', label + ' → ' + ow.join(', ')); save(); render(); toast('Now assigned to ' + ow.join(', '));
      });
  };
  ACT.assignPerson = function (el) {
    var p = project(el.dataset.id), have = teamOf(p).map(function (m) { return m.n; });
    form('Assign person to project', esc(p.name), fieldH('People (one or more)', picker('who', staffItems().filter(function (s) { return have.indexOf(s[0]) < 0; }), { multi: true, req: true, what: 'at least one person', ph: 'Search staff by name or title' }), true) +
      fieldH('Role in project', '<input class="input" name="role" value="Member" list="roleList"><datalist id="roleList">' + ['Member', 'Field officer', 'Coordinator', 'Finance', 'M&E', 'Engineer', 'Store'].map(function (r) { return '<option value="' + r + '">'; }).join('') + '</datalist>') +
      fieldH('Assigned by', '<input class="input" value="' + esc(me().name) + ' · ' + date(today()) + '" readonly>'), 'Assign',
      function (v) {
        var ws = v.who.split('|'); p.team = teamOf(p);
        ws.forEach(function (n) { p.team.push({ n: n, r: v.role || 'Member', by: me().name, at: today() }); });
        hist(p, ws.join(', ') + ' assigned to the project as ' + (v.role || 'Member')); audit('Assigned to project', p.id + ' → ' + ws.join(', ')); save(); render(); toast(ws.join(', ') + ' added to the team');
      });
  };
  ACT.removeMember = function (el) {
    var p = project(el.dataset.id), n = el.dataset.n; p.team = teamOf(p).filter(function (m) { return m.n !== n; });
    hist(p, n + ' removed from the project'); audit('Removed from project', p.id + ' → ' + n); save(); render(); toast(n + ' removed from the team');
  };
  ACT.changeManager = function (el) {
    var p = project(el.dataset.id), old = p.manager;
    form('Change project manager', esc(p.name) + ' · now ' + esc(old), fieldH('New project manager', picker('mgr', staffItems().filter(function (s) { return s[0] !== old; }), { req: true, what: 'the new manager', ph: 'Search staff' }), true) +
      fieldH('Assigned by', '<input class="input" value="' + esc(me().name) + ' · ' + date(today()) + '" readonly>'), 'Change manager',
      function (v) {
        p.team = teamOf(p).filter(function (m) { return m.n !== v.mgr; });
        p.team.forEach(function (m) { if (m.r === 'Project manager') m.r = 'Member'; });
        p.team.unshift({ n: v.mgr, r: 'Project manager', by: me().name, at: today() }); p.manager = v.mgr;
        hist(p, 'Project manager changed from ' + old + ' to ' + v.mgr); audit('Changed project manager', p.id + ': ' + old + ' → ' + v.mgr); save(); render(); toast(v.mgr + ' is now the project manager');
      });
  };

  // ---------- CiC / RRRC permission tasks ----------
  var TT_NAME = { General: 'General', CiC: 'CiC permission', RRRC: 'RRRC permission' };
  var TT_DOC = { General: 'Task document', CiC: 'CiC letter', RRRC: 'RRRC letter' };
  function permTasks(pid, ty) { return S.tasks.filter(function (t) { return t.project === pid && t.type === ty; }); }
  function permState(pid, ty) {
    var ts = permTasks(pid, ty), done = ts.filter(function (t) { return t.col === 'Done' && t.files && t.files.length; })[0], p = project(pid);
    if (done) return { k: 'ok', t: done, txt: 'Letter uploaded: ' + done.files[0] };
    if (ts.length) return { k: 'wait', t: ts[0], txt: 'Task ' + ts[0].id + ' is ' + ts[0].col + ', assigned to ' + ownersOf(ts[0]).join(', ') };
    if (p && p.recSkip && p.recSkip[ty]) return { k: 'skip', txt: 'Marked not needed' };
    return { k: 'none', txt: 'No task yet' };
  }
  function recBox(p) {
    if (p.status !== 'Ongoing') return '';
    return '<div class="card rec" style="margin-top:16px"><div class="card-h"><div><h3>Recommended tasks</h3><div class="small muted">CiC and RRRC permission letters. Add the task when this project needs it.</div></div></div><div class="card-b">' + ['CiC', 'RRRC'].map(function (ty) {
      var st = permState(p.id, ty);
      var btns = st.k === 'none' ? '<button class="btn sm primary" data-act="newTask" data-type="' + ty + '" data-project="' + p.id + '">' + ic('plus') + 'Add task</button><button class="btn sm" data-act="recSkip" data-type="' + ty + '" data-id="' + p.id + '">Not needed</button>'
        : st.k === 'skip' ? '<button class="btn sm ghost" data-act="recSkip" data-type="' + ty + '" data-id="' + p.id + '" data-undo="1">Undo</button>'
        : st.k === 'wait' ? '<a class="btn sm" href="#/tasks">Open tasks</a>' : '';
      return '<div class="rec-row"><span class="rec-ic ' + st.k + '">' + (st.k === 'ok' ? '✓' : st.k === 'skip' ? '–' : st.k === 'wait' ? '…' : '!') + '</span><div style="flex:1"><b>' + TT_NAME[ty] + '</b><div class="small muted">' + esc(st.txt) + '</div></div><div class="row">' + btns + '</div></div>';
    }).join('') + '</div></div>';
  }
  function letterStatus(pid) {
    return '<div class="section-t">Permission letters</div>' + ['CiC', 'RRRC'].map(function (ty) {
      var st = permState(pid, ty);
      return '<div class="file">' + ic('file') + '<b>' + TT_DOC[ty] + '</b><div class="spacer"></div>' + (st.k === 'ok' ? '<span class="badge ok">✓ Uploaded</span>' : st.k === 'skip' ? '<span class="badge">Not needed</span>' : st.k === 'wait' ? '<span class="badge warn">Pending, ' + st.t.id + '</span>' : '<span class="badge">No task</span>') + '</div>';
    }).join('') + '<p class="small muted" style="margin-top:6px">Shown for information. It does not block the approval.</p>';
  }
  function taskDone(t) {
    var need = t.type === 'CiC' || t.type === 'RRRC';
    form('Mark task as done', esc(t.title) + ' · ' + esc(pname(t.project)),
      fieldH(need ? TT_DOC[t.type] + ' (required)' : 'Document (optional)', '<input class="input" type="file" name="file"' + (need ? ' required' : '') + '>', true) +
      fieldH('Note (optional)', '<input class="input" name="note" placeholder="e.g. Permission received for Camp 13">', true) +
      '<p class="small muted full" style="margin:0">' + (need ? 'The letter is saved in this project\'s Documents as a ' + TT_DOC[t.type] + '.' : 'An uploaded file is saved in this project\'s Documents.') + '</p>', 'Mark as done',
      function (v) {
        t.col = 'Done'; t.done = { by: me().name, at: today(), note: v.note };
        var p = project(t.project), msg = '“' + t.title + '” is done';
        if (v.file) {
          (t.files = t.files || []).push(v.file);
          var did = nextId('DOC-', S.documents, 'id', 3);
          S.documents.unshift({ id: did, name: need ? TT_DOC[t.type] + ' - ' + (p ? p.name : t.project) : v.file, file: v.file, type: TT_DOC[t.type || 'General'], project: t.project, version: 'v1', owner: me().name, at: today(), expiry: '-', access: 'Project team', task: t.id });
          msg += ', ' + v.file + ' saved to project Documents';
        }
        if (p) hist(p, 'Task "' + t.title + '" done' + (v.file ? ', ' + (need ? TT_DOC[t.type] : 'document') + ' uploaded (' + v.file + ')' : ''));
        audit('Completed task', t.id + (v.file ? ' + ' + v.file : ''));
        save(); render(); toast(msg);
      });
  }
  function planDist(v) {
    var id = nextId('DST-', S.distributions), p = project(v.project);
    var chain = chainFor('Distribution plan', v.project);
    var skip = firstByMod(chain), aid = nextId('APR-', S.approvals);
    var dd = { id: id, project: v.project, camp: v.camp, date: v.date, item: v.item, qty: +v.hh, households: +v.hh, status: 'Pending approval', apr: aid };
    S.distributions.push(dd);
    S.approvals.unshift({ id: aid, type: 'Distribution', dist: id, title: id + ': ' + v.item + ', ' + v.camp + ' (' + (+v.hh).toLocaleString('en-IN') + ' households)', project: v.project, requester: me().name, amount: 0, date: today(), chain: chain, step: skip ? 1 : 0, status: 'Pending', budgetLine: '-', docs: [], priority: 'Normal', log: skip ? [[chain[0], me().name, today()]] : [] });
    if (p) { hist(p, 'Distribution ' + id + ' planned for ' + v.camp + ' on ' + date(v.date) + ', sent for approval'); if (skip) hist(p, id + ' approved by ' + chain[0]); }
    var made = [];
    if (v.mk && p) ['CiC', 'RRRC'].forEach(function (ty) {
      if (permTasks(p.id, ty).some(function (t) { return t.col !== 'Done'; })) return;
      var tk = { id: nextId('T-', S.tasks, 'id', 3), title: TT_NAME[ty] + ' for ' + id + ' (' + v.camp + ')', type: ty, project: p.id, owners: [p.manager], by: me().name, at: today(), due: v.date, col: 'To do', pri: 'High' };
      S.tasks.unshift(tk); made.push(tk.id); notify(p.manager, '“' + tk.title + '” was assigned to you by ' + me().name, '#/tasks', null, 'assign'); hist(p, TT_NAME[ty] + ' task "' + tk.title + '" assigned to ' + p.manager);
    });
    audit('Planned distribution', id + ' → ' + aid);
    return id + ' sent for approval (' + aid + ', waiting for ' + chain[skip ? 1 : 0] + ')' + (made.length ? '. Tasks ' + made.join(', ') + ' created' : '');
  }
  function distAfterDecide(a, stepName, d, rm) {
    var x = byId(S.distributions, a.dist), p = project(a.project); if (!x) return;
    if (d === 'Approved') { if (p) hist(p, x.id + ' approved by ' + stepName); if (a.status === 'Approved') { x.status = 'Scheduled'; if (p) hist(p, x.id + ' scheduled for ' + date(x.date)); } }
    else { x.status = d === 'Returned' ? 'Returned' : 'Rejected'; if (p) hist(p, x.id + ' ' + d.toLowerCase() + ' by ' + stepName + (rm ? ': ' + rm : '')); }
  }
  ACT.recSkip = function (el) {
    var p = project(el.dataset.id), ty = el.dataset.type; p.recSkip = p.recSkip || {};
    if (el.dataset.undo) { delete p.recSkip[ty]; hist(p, TT_NAME[ty] + ' marked as needed again'); }
    else { p.recSkip[ty] = true; hist(p, TT_NAME[ty] + ' marked not needed'); }
    save(); render();
  };

  // ---------- HQ: The Country Director sends, and records HQ's decision ----------
  var HQ_ST = { 'To send': 'To send to HQ', Sent: 'Sent to HQ', Query: 'HQ query', Approved: 'Approved by HQ', Rejected: 'Rejected by HQ' };
  function purchaseChain(pid) { return chainFor('Purchase request', pid); }
  function hqNeeded(a) { return a.type === 'Project' || a.type === 'Advance' || a.type === 'Budget' || (a.type === 'Purchase' && a.amount > 1000000); }
  function hqOpen(a) { return !!a.hq && ['To send', 'Sent', 'Query'].indexOf(a.hq.status) > -1; }
  function hqBadge(st) { return '<span class="badge ' + (st === 'Approved' ? 'ok' : st === 'Rejected' ? 'bad' : st === 'Query' ? 'warn' : 'violet') + '">' + HQ_ST[st] + '</span>'; }
  function hqLog(a, text, files, note, d) { a.hq.log.push([d || today(), text, me().name, files || [], note || '']); }
  function hqFlag(a, manual) {
    a.hq = { status: 'To send', log: [], manual: !!manual };
    hqLog(a, manual ? 'The Country Director chose to send this to HQ' : 'Approved by the Country Director. Needs to go to HQ');
    if (!manual) notify(S.users.admin.name, 'Send to HQ: ' + a.title, 'apr:' + a.id, 'hq:' + a.id, 'hq', true);
    var p = a.type !== 'Project' && a.project && project(a.project); if (p) hist(p, a.id + ' approved, to be sent to HQ');
  }
  function hqRegFor(a) {
    var p = a.project && project(a.project), dp = (p && projDept(p.id)) || 'BCO';
    if (a.type === 'Advance') { var ad = byId(S.advances, a.adv); return { kind: 'Finance', particular: 'Advance Request for Regular Expenses (' + advLabel(ad) + ')', dept: ad.dept, about: ['Advance', ad.id], link: ad.id + '.pdf' }; }
    if (a.type === 'Project') return { kind: 'Official', particular: 'Project approval request - ' + p.name, dept: dp, about: ['Project', p.id] };
    if (a.type === 'Purchase' || a.type === 'Budget') return { kind: 'Finance', particular: (a.type === 'Budget' ? 'Budget revision request - ' : 'Purchase approval request - ') + a.title, dept: dp, about: p ? ['Project', p.id] : null };
    if (a.type === 'Requisition') return { kind: 'Official', particular: a.title, dept: dp, about: ['Requisition', a.req] };
    return { kind: 'Official', particular: a.title, dept: dp, about: p ? ['Project', p.id] : null };
  }
  function hqSendDo(a, v) {
    var files = v.files ? v.files.split('|') : [], d = v.d || today();
    if (!a.hq) hqFlag(a, true);
    var again = a.hq.status === 'Query';
    var own = a.type === 'Project' && project(a.project) && prjReg(project(a.project)); // the letter already has a number: keep it
    if (!a.hq.reg && own) a.hq.reg = own.ref;
    if (!a.hq.reg) {
      var g = hqRegFor(a), ref = regRef(g.kind, g.dept, d, g.kind === 'Official' && g.about && g.about[0] === 'Project' ? refCode(g.about[1], g.dept) : '');
      S.register.unshift({ kind: g.kind, particular: g.particular, dept: g.dept, date: d, ref: ref, about: g.about, status: 'Waiting for Headquarter Permission', ext: '', hq: '', link: g.link || '', history: [[d, 'Submitted'], [d, 'Waiting for Headquarter Permission']] });
      a.hq.reg = ref;
    } else { var r = byId(S.register, a.hq.reg, 'ref'); if (r) { r.status = 'Waiting for Headquarter Permission'; r.history.push([d, again ? 'Reply sent to Headquarter' : 'Waiting for Headquarter Permission']); } }
    a.hq.status = 'Sent'; a.hq.sent = d;
    hqLog(a, (again ? 'Reply sent to HQ' : 'Sent to HQ') + ' under ' + a.hq.reg, files, v.note, d);
    if (a.type === 'Advance') { var ad = byId(S.advances, a.adv); if (ad) ad.reg = a.hq.reg; }
    var p = a.project && project(a.project);
    if (p && a.type === 'Project') { p.status = 'Sent to HQ'; p.hqReg = a.hq.reg; }
    if (p) hist(p, (a.type === 'Project' ? '' : a.id + ': ') + (again ? 'Reply sent to HQ' : 'Sent to HQ') + ' (' + a.hq.reg + ')');
    audit(again ? 'Replied to HQ' : 'Sent to HQ', a.id + ' → ' + a.hq.reg);
  }
  function hqRecordDo(a, v) {
    var files = v.files ? v.files.split('|') : [], dec = v.dec, d = v.d || today(), p = a.project && project(a.project);
    a.hq.status = dec; a.hq.decided = { date: d, ref: v.ref || '' };
    hqLog(a, dec === 'Query' ? 'HQ asked a question' + (v.ref ? ' (' + v.ref + ')' : '') : 'HQ ' + dec.toLowerCase() + (v.ref ? ' (' + v.ref + ')' : ''), files, v.remark, d);
    var r = a.hq.reg && byId(S.register, a.hq.reg, 'ref');
    if (r) { var rs = dec === 'Approved' ? 'Approved by Headquarter' : dec === 'Rejected' ? 'Not Approved' : ''; if (rs) { if (r.status !== rs) { r.status = rs; r.history.push([d, rs]); } } else r.history.push([d, 'Query from Headquarter']); if (v.ref) r.hq = v.ref; }
    files.forEach(function (f) { if (p) S.documents.unshift({ id: nextId('DOC-', S.documents, 'id', 3), name: 'HQ letter - ' + a.title, file: f, type: 'HQ letter', project: p.id, version: 'v1', owner: me().name, at: today(), expiry: '-', access: 'Country Director', apr: a.id }); });
    if (a.type === 'Project' && p) { if (dec === 'Query') { p.status = 'HQ query'; hist(p, 'HQ asked a question' + (v.remark ? ': ' + v.remark : '')); } else hqApply(p, dec, d, v.ref); }
    else if (p) hist(p, a.id + ': HQ ' + (dec === 'Query' ? 'asked a question' : dec.toLowerCase()));
    if (a.type === 'Advance' && dec === 'Approved') { var ad = byId(S.advances, a.adv); if (ad) ad.received = advTotal(ad); }
    notify([S.users.admin.name, a.requester], 'HQ decision recorded: ' + HQ_ST[dec] + ' · ' + a.title, 'apr:' + a.id, null, 'hq');
    audit('HQ decision recorded: ' + dec, a.id);
  }
  function hqPanel(a) {
    if (!a.hq) return a.status === 'Approved' && isAdmin() ? '<div class="section-t">HQ</div><div class="row wrap"><button class="btn sm" data-act="hqMark" data-id="' + a.id + '">' + ic('mega') + 'Send to HQ</button><span class="small muted">Only if this needs HQ’s decision</span></div>' : '';
    var h = '<div class="section-t">HQ</div><div class="row wrap" style="margin-bottom:10px">' + hqBadge(a.hq.status) + (a.hq.reg ? '<button class="btn sm ghost" data-act="openReg" data-id="' + esc(a.hq.reg) + '">' + esc(a.hq.reg) + '</button>' : '') + '</div>';
    h += '<div class="timeline">' + a.hq.log.map(function (x) { return '<div><b>' + esc(x[1]) + '</b>' + (x[4] ? '<div class="small">' + esc(x[4]) + '</div>' : '') + (x[3] && x[3].length ? '<div class="kfiles">' + x[3].map(function (f) { return '<span>' + ic('file') + esc(f) + '</span>'; }).join('') + '</div>' : '') + '<div class="small muted">' + date(x[0]) + ' · ' + esc(x[2]) + '</div></div>'; }).join('') + '</div>';
    if (isAdmin()) {
      if (a.hq.status === 'To send' || a.hq.status === 'Query') h += '<div class="row wrap" style="margin-top:10px"><button class="btn sm primary" data-act="hqSend" data-id="' + a.id + '">' + ic('mega') + (a.hq.status === 'Query' ? 'Reply and send to HQ again' : 'Send to HQ') + '</button></div>';
      if (a.hq.status === 'Sent') h += '<div class="row wrap" style="margin-top:10px"><button class="btn sm primary" data-act="hqRecord" data-id="' + a.id + '">' + ic('mega') + 'Record HQ decision</button></div>';
    } else if (hqOpen(a)) h += '<p class="small muted" style="margin-top:8px">The Country Director sends this to HQ and records HQ’s decision.</p>';
    return h;
  }
  ACT.hqSend = function (el) {
    var a = apr(el.dataset.id), q = a.hq && a.hq.status === 'Query';
    form(q ? 'Reply to HQ' : 'Send to HQ', a.id + ' · ' + esc(a.title),
      fieldH('Date sent', '<input class="input" type="date" name="d" value="' + today() + '">') +
      fieldH(q ? 'Answer to HQ’s question' : 'Note to HQ (optional)', '<input class="input" name="note"' + (q ? ' required' : '') + ' placeholder="' + (q ? 'What you are sending back' : 'e.g. Sent by email to the Ankara desk') + '">', true) +
      fieldH('Attachments (PDF or other documents, optional)', '<input class="input" type="file" name="files" multiple>', true) +
      '<p class="small muted full" style="margin:0">A register entry is created and the request shows “Sent to HQ” until you record HQ’s decision.</p>', q ? 'Send reply' : 'Send to HQ',
      function (v) { hqSendDo(a, v); save(); render(); toast(a.id + ' sent to HQ under ' + a.hq.reg); });
  };
  ACT.hqRecord = function (el) {
    var a = apr(el.dataset.id);
    form('Record HQ decision', a.id + ' · ' + esc(a.title) + (a.hq.reg ? ' · sent as ' + a.hq.reg : ''),
      fieldH('HQ decision', '<select class="select" name="dec">' + opts([['Approved', 'Approved'], ['Rejected', 'Rejected'], ['Query', 'Query (HQ has a question)']]) + '</select>') +
      fieldH('Decision date', '<input class="input" type="date" name="d" value="' + today() + '">') +
      fieldH('HQ letter / reference', '<input class="input" name="ref" placeholder="e.g. TDV-HQ-2026-3402">', true) +
      fieldH('Remarks', '<textarea class="input" name="remark" rows="2" placeholder="What HQ said"></textarea>', true) +
      fieldH('HQ letter or other documents (PDF, optional)', '<input class="input" type="file" name="files" multiple>', true), 'Save decision',
      function (v) { hqRecordDo(a, v); save(); render(); toast(a.id + ': ' + HQ_ST[v.dec] + (v.files ? ', documents saved' : '')); });
  };
  ACT.hqMark = function (el) { var a = apr(el.dataset.id); hqFlag(a, true); save(); ACT.hqSend(el); };
  ACT.hqTab = function () { ui.tab.apr = 'hq'; };
  BADGE.violet.push('To send to HQ', 'HQ query'); BADGE.bad.push('Rejected by HQ');

  var CHG = {
    reqCat: function (el) { var p = document.getElementById('reqChainPrev'); if (p) p.innerHTML = reqChainPreview(el.value); var t = document.getElementById('reqTitle'); if (t) t.value = S.reqTemplates[el.value].requester; }
  };
  // ---------- Per-person access ----------
  function roleLabel(u) { return u.base === 'Admin' ? 'Admin (Country Director)' : u.base === 'Moderator' ? 'Moderator (Coordinator)' : u.base; }
  // Money pages: only Finance Manager and Admin by default; Finance Manager may give them to anyone
  var MONEY = ['advances', 'receipts', 'finance', 'procurement', 'payroll'];
  function isFinV() { return curUser().base === 'Finance Manager'; }
  function finGrant(t) { return isFinV() && t.base !== 'Admin' && t.email !== curUser().email; }
  function modOK(t, m) { var v = curUser(); if (v.base === 'Admin') return true; if (finGrant(t)) return MONEY.indexOf(m) > -1 || canManage(t); return canManage(t); }
  var LINE_KEYS = { 'Food items': /food/i, 'Transport & logistics': /transport|logistic/i, 'Staff cost': /staff|salar/i, 'Monitoring & evaluation': /monitor|evaluat/i, 'Admin overhead (7%)': /admin/i, 'Contingency': /contingen/i };
  function lineReq(pid, line) { var re = LINE_KEYS[line]; return S.approvals.filter(function (a) { return a.project === pid && re && re.test(a.budgetLine || ''); }).sort(function (x, y) { return x.date < y.date ? 1 : -1; })[0]; }
  function lineSt(a) { return a.status === 'Approved' || a.status === 'Rejected' ? a.status : 'Pending'; }
  // ---------- Supplier page: orders, dates and projects ----------
  function supByName(n) { return S.suppliers.filter(function (x) { return x.name === n; })[0]; }
  function supOrders(sp) {
    var live = S.procurement.filter(function (p) { return p.supplier === sp.name && STAGES.indexOf(p.stage) >= STAGES.indexOf('PO'); }).map(function (p) { return { pr: p.id, item: p.item, project: p.project, amount: p.amount, po: p.po || p.date, due: p.due, delivered: p.delivered, stage: p.stage }; });
    return live.concat((S.supplierOrders || []).filter(function (o) { return o.supplier === sp.name; })).sort(function (x, y) { return x.po < y.po ? 1 : -1; });
  }
  function supOnTime(sp) { var d = supOrders(sp).filter(function (o) { return o.delivered && o.due; }); return d.length ? pct(d.filter(function (o) { return o.delivered <= o.due; }).length, d.length) : null; }
  function canMoney() { return access('finance') !== 'none'; }
  function supplierPage(id) {
    var sp = byId(S.suppliers, id); if (!sp) return head('Supplier not found', '', '<a class="btn" href="#/suppliers">Back</a>');
    var list = supOrders(sp), money_ = canMoney(), ot = supOnTime(sp), prj = list.map(function (o) { return o.project; }).filter(function (p, i, a) { return a.indexOf(p) === i; }), c = sp.contact || {};
    var h = head(esc(sp.name) + ' ' + badge(sp.status), sp.id + ' · ' + esc(sp.category) + ' · ' + esc(sp.city), '', '<a href="#/suppliers">Suppliers</a> / ' + esc(sp.name));
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('cart', '', 'Orders', list.length, list.filter(function (o) { return !o.delivered; }).length + ' not delivered yet', '#/supplier/' + id) +
      (money_ ? kpi('coins', 'warn', 'Total value', short(list.reduce(function (s2, o) { return s2 + o.amount; }, 0)), 'all orders', '#/supplier/' + id) : kpi('cal', 'warn', 'Last order', list.length ? date(list[0].po) : '-', list.length ? esc(list[0].item) : '', '#/supplier/' + id)) +
      kpi('clock', ot === null ? '' : ot < 75 ? 'bad' : ot < 90 ? 'warn' : 'ok', 'On-time delivery', ot === null ? '-' : ot + '%', 'of delivered orders', '#/supplier/' + id) +
      kpi('folder', '', 'Projects', prj.length, prj.length ? 'served' : 'none yet', '#/supplier/' + id) + '</div>';
    h += '<div class="grid g3"><div class="card"><div class="card-h"><h3>Supplier details</h3></div><div class="card-b"><dl class="kv"><dt>Category</dt><dd>' + esc(sp.category) + '</dd><dt>City</dt><dd>' + esc(sp.city) + '</dd><dt>Contact</dt><dd>' + esc(c.person || '-') + '</dd><dt>Phone</dt><dd>' + esc(c.phone || '-') + '</dd><dt>Email</dt><dd>' + esc(c.email || '-') + '</dd><dt>Rating</dt><dd>' + (sp.rating ? sp.rating.toFixed(1) + ' / 5' : 'Not rated') + '</dd><dt>Status</dt><dd>' + badge(sp.status) + '</dd></dl></div></div>';
    h += '<div class="card span2"><div class="card-h"><h3>Orders</h3><div class="spacer"></div><span class="small muted">Newest first · click to open the project</span></div>' + table([
      { t: 'PR', v: function (o) { return '<b>' + o.pr + '</b>'; } },
      { t: 'Items', v: function (o) { return esc(o.item); } },
      { t: 'Project', v: function (o) { return esc(pname(o.project)); } },
      { t: 'Ordered', v: function (o) { return date(o.po); } },
      { t: 'Delivered', v: function (o) { return o.delivered ? date(o.delivered) : '<span class="muted small">Due ' + (o.due ? date(o.due) : '-') + '</span>'; } }
    ].concat(money_ ? [{ t: 'Amount', cls: 'right num', v: function (o) { return money(o.amount); } }] : []).concat([
      { t: 'Stage', v: function (o) { return '<span class="badge ' + (o.stage === 'Paid' ? 'ok' : 'info') + '">' + o.stage + '</span>'; } },
      { t: 'On time', v: function (o) { if (!o.delivered) return '<span class="muted small">-</span>'; var late = daysBetween(o.due, o.delivered); return late > 0 ? '<span class="badge warn">Late ' + late + (late > 1 ? ' days' : ' day') + '</span>' : '<span class="badge ok">On time</span>'; } }
    ]), list, { link: function (o) { return '#/project/' + o.project; }, empty: 'No orders from this supplier yet.' }) + (money_ ? '' : '<p class="small muted" style="padding:0 16px 12px">Amounts are shown to Finance and the Country Director only.</p>') + '</div></div>' + supQuotes(sp, money_);
    return h;
  }
  // ---------- Quotations: one record per supplier price, shown on the purchase, the supplier, the project budget and the approval ----------
  BADGE.ok.push('Chosen', 'Lowest price'); BADGE.bad.push('Expired');
  function prById(id) { return byId(S.procurement, id); }
  function quotesOf(pr) { return S.quotes.filter(function (q) { return q.pr === pr; }).sort(function (a, b) { return a.amount - b.amount; }); }
  function pickedOf(pr) { return quotesOf(pr).filter(function (q) { return q.picked; })[0]; }
  function preOrder(p) { return STAGES.indexOf(p.stage) < STAGES.indexOf('PO'); }
  function prApr(p) { return S.approvals.filter(function (a) { return a.type === 'Purchase' && a.title.indexOf(p.id + ':') === 0; })[0]; }
  function prEd() { return access('procurement') === 'edit'; }
  function supLink(n) { var sp = supByName(n); return sp && canSee('suppliers') ? '<a href="#/supplier/' + sp.id + '">' + esc(n) + '</a>' : esc(n); }
  function qtCount(p) { var n = quotesOf(p.id).length, m = (p.invited || []).length; return n || m ? '<b>' + n + '</b> <span class="muted small">' + (m > n ? 'of ' + m + ' received' : 'received') + '</span>' : '<span class="muted small">None yet</span>'; }
  function prSup(p) { if (!preOrder(p)) return supLink(p.supplier); var q = pickedOf(p.id); return q ? supLink(q.supplier) + '<div class="small muted">Chosen, no PO yet</div>' : '<span class="muted small">Not chosen yet</span>'; }
  function prNext(p) {
    var b = function (act, label, cls) { return '<button class="btn sm ' + (cls || '') + '" data-act="' + act + '" data-id="' + p.id + '">' + label + '</button>'; };
    if (p.stage === 'Paid' || !prEd()) return '';
    if (p.stage === 'PR') return b('inviteSup', 'Invite suppliers');
    if (p.stage === 'RFQ') return b('addQuote', 'Add quotation');
    if (p.stage === 'Quotation') return pickedOf(p.id) ? (poWait(p) ? '<span class="muted small">Waiting for approval</span>' : b('issuePO', 'Issue PO')) : b('openPurchase', 'Compare');
    return isAdmin() || p.stage === 'GRN' ? b('advanceProc', 'Next: ' + STAGES[STAGES.indexOf(p.stage) + 1]) : '';
  }
  function poWait(p) { var a = prApr(p); return a && a.status !== 'Approved' ? a : null; }
  function qtExpired(q, p) { return preOrder(p) && q.valid && q.valid < today(); }
  function qtyOf(p) { var m = / x ([\d,]+)$/.exec(p.item); return m ? +m[1].replace(/,/g, '') : 0; }
  function quoteGrid(p, act) {
    var qs = quotesOf(p.id), low = qs[0].amount, fast = Math.min.apply(null, qs.map(function (q) { return q.days; })), qty = qtyOf(p);
    var row = function (label, f) { return '<tr><th>' + label + '</th>' + qs.map(function (q) { return '<td class="' + (q.picked ? 'pick' : '') + '">' + f(q) + '</td>'; }).join('') + '</tr>'; };
    return '<div class="table-wrap"><table class="t qgrid"><thead><tr><th></th>' + qs.map(function (q) { return '<th class="' + (q.picked ? 'pick' : '') + '">' + supLink(q.supplier) + '<div>' + (q.picked ? badge('Chosen') : qtExpired(q, p) ? badge('Expired') : '') + '</div></th>'; }).join('') + '</tr></thead><tbody>' +
      row('Total price', function (q) { return '<b class="num">' + money(q.amount) + '</b>' + (q.amount === low ? ' ' + badge('Lowest price') : '<div class="small muted">' + money(q.amount - low) + ' more than the lowest</div>') + (qty ? '<div class="small muted">' + money(Math.round(q.amount / qty)) + ' each</div>' : ''); }) +
      row('Against the estimate', function (q) { var d = q.amount - (p.est || p.amount); return d > 0 ? '<span style="color:var(--bad)">' + money(d) + ' over</span>' : d < 0 ? '<span style="color:var(--ok)">' + money(-d) + ' under</span>' : 'Same'; }) +
      row('Delivery', function (q) { return q.days + ' days' + (qs.length > 1 && q.days === fast ? ' <span class="badge info">Fastest</span>' : ''); }) +
      row('Terms', function (q) { return esc(q.terms || '-'); }) +
      row('Supplier rating', function (q) { var sp = supByName(q.supplier); return sp && sp.rating ? '<b>' + sp.rating.toFixed(1) + '</b> / 5' : '<span class="muted">Not rated</span>'; }) +
      row('Past on-time delivery', function (q) { var sp = supByName(q.supplier), o = sp ? supOnTime(sp) : null; return o === null ? '<span class="muted">No deliveries yet</span>' : o + '%'; }) +
      row('Received', function (q) { return date(q.date); }) +
      row('Price valid until', function (q) { return q.valid ? date(q.valid) : '-'; }) +
      row('File', function (q) { return q.file ? '<button class="btn sm ghost" data-act="toast" data-msg="Preview of ' + esc(q.file) + ' (demo)">' + ic('file') + 'Open</button>' : '<span class="muted small">No file</span>'; }) +
      (act ? row('', function (q) { return '<div class="row wrap">' + (q.picked || qtExpired(q, p) ? '' : '<button class="btn sm primary" data-act="pickQuote" data-id="' + q.id + '">' + ic('check') + 'Choose</button>') + '<button class="btn sm" data-act="editQuote" data-id="' + q.id + '">Edit</button><button class="btn sm ghost" data-act="delQuote" data-id="' + q.id + '">Remove</button></div>'; }) : '') + '</tbody></table></div>';
  }
  function pickNote(p) { var q = pickedOf(p.id); return q ? '<div class="notice" style="margin:14px 16px">' + ic('check') + '<span><b>' + esc(q.supplier) + '</b> chosen by ' + esc(q.by) + ' on ' + date(q.at) + '.' + (q.why ? ' Reason: ' + esc(q.why) : ' Lowest price.') + '</span></div>' : ''; }
  function purchasePage(id) {
    var p = prById(id); if (!p) return head('Purchase not found', '', '<a class="btn" href="#/procurement">Back</a>');
    var qs = quotesOf(id), pre = preOrder(p), ed = prEd(), a = prApr(p), q = pickedOf(id), acts = '';
    var b = function (act, icn, label, cls) { return '<button class="btn ' + (cls || '') + '" data-act="' + act + '" data-id="' + id + '">' + ic(icn) + label + '</button>'; };
    if (pre && ed) acts = b('inviteSup', 'users', 'Invite suppliers', qs.length || (p.invited || []).length ? '' : 'primary') + b('addQuote', 'plus', 'Add quotation', q || !(qs.length || (p.invited || []).length) ? '' : 'primary') + (q && !poWait(p) ? b('issuePO', 'cart', 'Issue PO', 'primary') : '');
    var h = head(esc(p.item) + ' <span class="badge ' + (p.stage === 'Paid' ? 'ok' : 'info') + '">' + p.stage + '</span>', p.id + ' · ' + esc(pname(p.project)), acts, '<a href="#/procurement">Procurement</a> / ' + p.id);
    if (pre && q && poWait(p)) h += '<div class="notice warn" style="margin-bottom:14px">' + ic('clock') + '<span>The PO can be issued after the purchase request is approved. ' + (a.status === 'Pending' ? 'Waiting for <b>' + esc(curStep(a)) + '</b>.' : 'It was <b>' + esc(a.status.toLowerCase()) + '</b>.') + '</span></div>';
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('coins', 'warn', pre ? 'Estimated amount' : 'Order amount', short(pre ? p.est || p.amount : p.amount), pre ? 'from the purchase request' : p.est ? 'estimate was ' + short(p.est) : 'on the PO', '#/purchase/' + id) +
      kpi('list', '', 'Quotations', qs.length, (p.invited || []).length ? (p.invited || []).length + ' suppliers invited' : 'nobody invited yet', '#/purchase/' + id) +
      kpi('chart', 'ok', 'Lowest price', qs.length ? short(qs[0].amount) : '-', qs.length ? esc(qs[0].supplier) : 'no quotation yet', '#/purchase/' + id) +
      kpi('check', q ? 'ok' : '', 'Chosen supplier', q ? short(q.amount) : '-', q ? esc(q.supplier) : 'not chosen yet', '#/purchase/' + id) + '</div>';
    h += '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Compare quotations</h3><div class="spacer"></div><span class="small muted">Lowest price first</span></div>' + (qs.length ? quoteGrid(p, pre && ed) : '<div class="empty">No quotation yet. ' + ((p.invited || []).length ? 'Add each price when the supplier sends it.' : 'Invite suppliers first.') + '</div>') + pickNote(p) +
      (pre && qs.length && qs.length < 3 ? '<div class="notice warn" style="margin:14px 16px">' + ic('alert') + '<span>Only ' + qs.length + ' quotation' + (qs.length > 1 ? 's' : '') + '. Three are needed; choosing now asks for a reason.</span></div>' : '') + '</div>';
    var wait = (p.invited || []).filter(function (n) { return !qs.some(function (x) { return x.supplier === n; }); });
    h += '<div class="grid g2"><div class="card"><div class="card-h"><h3>Invited suppliers</h3></div><div class="card-b">' + ((p.invited || []).length ? (p.quoteBy ? '<p class="small muted" style="margin-top:0">Prices asked by ' + date(p.quoteBy) + '</p>' : '') + p.invited.map(function (n) { return '<div class="row" style="padding:6px 0">' + supLink(n) + '<div class="spacer"></div>' + (wait.indexOf(n) > -1 ? '<span class="badge warn">' + (pre ? 'No price yet' : 'Did not reply') + '</span>' : badge('Received')) + '</div>'; }).join('') : '<p class="muted small" style="margin:0">Nobody invited yet.</p>') + '</div></div>' +
      '<div class="card"><div class="card-h"><h3>Purchase details</h3></div><div class="card-b"><dl class="kv"><dt>Requested</dt><dd>' + date(p.date) + '</dd><dt>Project</dt><dd><a href="#/project/' + p.project + '">' + esc(pname(p.project)) + '</a></dd>' + (p.req ? '<dt>Requisition</dt><dd><button class="btn sm ghost" data-act="openReq" data-id="' + p.req + '">' + p.req + '</button></dd>' : '') + '<dt>Approval</dt><dd>' + (a ? '<button class="btn sm ghost" data-act="openApproval" data-id="' + a.id + '">' + a.id + '</button> ' + badge(a.status) : '-') + '</dd>' + (p.po ? '<dt>PO issued</dt><dd>' + date(p.po) + '</dd><dt>Delivery due</dt><dd>' + date(p.due) + '</dd><dt>Delivered</dt><dd>' + (p.delivered ? date(p.delivered) : '-') + '</dd>' : '') + '</dl></div></div></div>';
    return h;
  }
  function aprQuotes(a) {
    if (a.type !== 'Purchase') return ''; var p = prById(a.title.split(':')[0]); if (!p) return ''; var qs = quotesOf(p.id);
    return '<div class="section-t">Quotations</div>' + (qs.length ? qs.map(function (q, i) { return '<div class="file">' + ic('coins') + '<span><b>' + esc(q.supplier) + '</b> ' + (q.picked ? badge('Chosen') : i === 0 ? badge('Lowest price') : '') + '<div class="small muted">' + q.days + ' days delivery' + (q.why ? ' · ' + esc(q.why) : '') + '</div></span><div class="spacer"></div><b class="num">' + money(q.amount) + '</b></div>'; }).join('') : '<p class="muted small">No quotation yet.</p>') + (canSee('procurement') ? '<div style="margin-top:8px"><a class="btn sm" href="#/purchase/' + p.id + '">' + ic('list') + 'Compare quotations</a></div>' : '');
  }
  function prjPurchases(pid) {
    var see = canSee('procurement');
    return '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Purchases and quotations</h3></div>' + table([
      { t: 'PR', v: function (p) { return '<b>' + p.id + '</b><div class="small muted">' + date(p.date) + '</div>'; } },
      { t: 'Items', v: function (p) { return esc(p.item); } },
      { t: 'Quotations', v: function (p) { return qtCount(p) + quotesOf(p.id).map(function (q) { return '<div class="small' + (q.picked ? '' : ' muted') + '">' + esc(q.supplier) + ': ' + money(q.amount) + (q.picked ? ' (chosen)' : '') + '</div>'; }).join(''); } },
      { t: 'Supplier', v: prSup },
      { t: 'Amount', cls: 'right num', v: function (p) { return money(p.amount); } },
      { t: 'Stage', v: function (p) { return '<span class="badge ' + (p.stage === 'Paid' ? 'ok' : 'info') + '">' + p.stage + '</span>'; } }
    ], S.procurement.filter(function (p) { return p.project === pid; }), { link: see ? function (p) { return '#/purchase/' + p.id; } : null, empty: 'No purchase in the current list for this project.' }) + '</div>';
  }
  function supQuotes(sp, money_) {
    return '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Quotations given</h3></div>' + table([
      { t: 'PR', v: function (q) { return '<b>' + q.pr + '</b>'; } },
      { t: 'Items', v: function (q) { return esc((prById(q.pr) || {}).item || '-'); } },
      { t: 'Received', v: function (q) { return date(q.date); } },
      { t: 'Delivery', v: function (q) { return q.days + ' days'; } }
    ].concat(money_ ? [{ t: 'Price', cls: 'right num', v: function (q) { return money(q.amount); } }] : []).concat([
      { t: 'Result', v: function (q) { return q.picked ? badge('Chosen') : pickedOf(q.pr) ? '<span class="badge">Not chosen</span>' : '<span class="badge warn">Waiting</span>'; } }
    ]), S.quotes.filter(function (q) { return q.supplier === sp.name; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }), { link: canSee('procurement') ? function (q) { return '#/purchase/' + q.pr; } : null, empty: 'No quotation from this supplier yet.' }) + '</div>';
  }
  function goPr(p, msg) { save(); if (location.hash === '#/purchase/' + p.id) render(); else location.hash = '#/purchase/' + p.id; toast(msg); }
  ACT.openPurchase = function (el) { location.hash = '#/purchase/' + el.dataset.id; };
  ACT.inviteSup = function (el) {
    var p = prById(el.dataset.id), inv = p.invited || [];
    form('Invite suppliers for ' + p.id, esc(p.item) + ' · three or more is best. Blacklisted suppliers are not shown.',
      fieldH('Suppliers', picker('sup', S.suppliers.filter(function (x) { return x.status !== 'Blacklisted'; }).map(function (x) { return [x.name, x.name, x.category + ' · ' + x.city]; }), { value: inv, multi: true, req: true, what: 'a supplier', ph: 'Search supplier by name or category' }), true) +
      fieldH('Prices needed by', '<input class="input" type="date" name="by" required value="' + (p.quoteBy || addDays(today(), 7)) + '">'), 'Send invitation',
      function (v) {
        var got = quotesOf(p.id).map(function (q) { return q.supplier; });
        p.invited = v.sup.split('|').filter(Boolean); got.forEach(function (n) { if (p.invited.indexOf(n) < 0) p.invited.push(n); });
        p.quoteBy = v.by; if (p.stage === 'PR') p.stage = 'RFQ'; audit('Invited suppliers', p.id + ' → ' + p.invited.join(', ')); goPr(p, p.invited.length + ' suppliers invited (demo, no email is sent)');
      });
  };
  function quoteForm(p, q) {
    var used = quotesOf(p.id).filter(function (x) { return x !== q; }).map(function (x) { return x.supplier; });
    var list = S.suppliers.filter(function (x) { return x.status !== 'Blacklisted' && used.indexOf(x.name) < 0; }).map(function (x) { return x.name; });
    var first = (p.invited || []).filter(function (n) { return list.indexOf(n) > -1; }); list = first.concat(list.filter(function (n) { return first.indexOf(n) < 0; }));
    if (!list.length) { toast('Every supplier already gave a price. Add a new supplier first.'); return; }
    form(q ? 'Edit quotation ' + q.id : 'Add quotation for ' + p.id, esc(p.item) + ' · estimate ' + money(p.est || p.amount),
      fieldH('Supplier', '<select class="select" name="sup" required>' + opts(list.map(function (n) { return [n, n + (first.indexOf(n) > -1 ? ' (invited)' : '')]; }), q ? q.supplier : first[0]) + '</select>', true) +
      fieldH('Total price (BDT)', '<input class="input" type="number" min="1" name="amount" required value="' + (q ? q.amount : '') + '">') +
      fieldH('Delivery in days', '<input class="input" type="number" min="1" name="days" required value="' + (q ? q.days : 14) + '">') +
      fieldH('Received on', '<input class="input" type="date" name="date" required max="' + today() + '" value="' + (q ? q.date : today()) + '">') +
      fieldH('Price valid until', '<input class="input" type="date" name="valid" value="' + (q ? q.valid : addDays(today(), 30)) + '">') +
      fieldH('Terms', '<input class="input" name="terms" value="' + esc(q ? q.terms : '') + '" placeholder="e.g. Transport included, 1 year warranty">', true) +
      fieldH('Quotation file' + (q && q.file ? ' (now: ' + esc(q.file) + ')' : ''), '<input class="input" type="file" name="file">', true), q ? 'Save' : 'Add quotation',
      function (v) {
        var r = q || { id: nextId('QT-', S.quotes), pr: p.id }, chg = q && q.picked && (q.amount !== +v.amount || q.supplier !== v.sup);
        r.supplier = v.sup; r.amount = +v.amount; r.days = +v.days; r.date = v.date; r.valid = v.valid; r.terms = v.terms.trim(); if (v.file) r.file = v.file;
        if (chg) { r.picked = false; r.why = ''; }
        if (!q) S.quotes.push(r);
        p.invited = p.invited || []; if (p.invited.indexOf(v.sup) < 0) p.invited.push(v.sup);
        if (p.stage !== 'Quotation') p.stage = 'Quotation';
        audit(q ? 'Changed quotation' : 'Added quotation', r.id + ' · ' + p.id + ' · ' + r.supplier + ' · ' + money(r.amount)); goPr(p, r.supplier + ': ' + money(r.amount) + ' saved' + (chg ? '. Choose the supplier again' : ''));
      });
  }
  ACT.addQuote = function (el) { quoteForm(prById(el.dataset.id)); };
  ACT.editQuote = function (el) { var q = byId(S.quotes, el.dataset.id); quoteForm(prById(q.pr), q); };
  ACT.delQuote = function (el) {
    var q = byId(S.quotes, el.dataset.id), p = prById(q.pr);
    form('Remove this quotation?', esc(q.supplier) + ' · ' + money(q.amount), '', 'Remove', function () { S.quotes = S.quotes.filter(function (x) { return x !== q; }); if (!quotesOf(p.id).length) p.stage = 'RFQ'; audit('Removed quotation', q.id + ' · ' + p.id + ' · ' + q.supplier); goPr(p, q.id + ' removed'); });
  };
  ACT.pickQuote = function (el) {
    var q = byId(S.quotes, el.dataset.id), p = prById(q.pr), qs = quotesOf(p.id), a = prApr(p), why = [];
    if (q.amount > qs[0].amount) why.push('it is not the lowest price'); if (qs.length < 3) why.push('there are fewer than three quotations');
    var again = a && a.status === 'Approved' && q.amount > a.amount;
    form('Choose ' + esc(q.supplier) + '?', money(q.amount) + ' · delivery in ' + q.days + ' days',
      (again ? '<div class="notice warn full">' + ic('alert') + '<span>This is more than the approved ' + money(a.amount) + ', so the purchase request goes for approval again.</span></div>' : '') +
      fieldH(why.length ? 'Reason (needed because ' + why.join(' and ') + ')' : 'Note (optional)', '<textarea class="input" name="why" rows="3"' + (why.length ? ' required' : '') + ' placeholder="e.g. Faster delivery, better quality"></textarea>', true), 'Choose supplier',
      function (v) {
        qs.forEach(function (x) { x.picked = false; x.why = ''; }); q.picked = true; q.why = v.why.trim(); q.by = me().name; q.at = today();
        p.est = p.est || p.amount; p.amount = q.amount;
        if (a && again) { a.status = 'Pending'; a.step = 0; a.log = []; a.date = today(); a.remark = ''; delete a.hq; }
        if (a && a.status === 'Pending') a.amount = q.amount;
        audit('Chose supplier', p.id + ' → ' + q.supplier + ' · ' + money(q.amount)); goPr(p, q.supplier + ' chosen' + (poWait(p) ? '. The PO waits for the approval' : '. You can issue the PO'));
      });
  };
  ACT.issuePO = function (el) {
    var p = prById(el.dataset.id), q = pickedOf(p.id); if (!q || poWait(p)) return;
    form('Purchase order for ' + p.id, esc(p.item) + ' · ' + esc(pname(p.project)),
      fieldH('Supplier (chosen quotation)', '<input class="input" readonly value="' + esc(q.supplier) + '">') + fieldH('Amount', '<input class="input" readonly value="' + money(q.amount) + '">') +
      fieldH('Delivery due (quoted: ' + q.days + ' days)', '<input class="input" type="date" name="due" required min="' + today() + '" value="' + addDays(today(), q.days) + '">'), 'Issue PO',
      function (v) { p.stage = 'PO'; p.supplier = q.supplier; p.amount = q.amount; p.po = today(); p.due = v.due; audit('PO issued', p.id + ' → ' + q.supplier); goPr(p, 'PO issued to ' + q.supplier + '. It now shows on the supplier page'); });
  };
  function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000); }
  ACT.openSupplier = function (el) { location.hash = '#/supplier/' + (el.dataset.id || el.dataset.i); };
  ACT.newSupplier = function () {
    form('Add supplier', 'New suppliers start as Under review until the Country Director approves them.',
      fieldH('Supplier name', '<input class="input" name="name" required>', true) +
      fieldH('Category', '<input class="input" name="category" required placeholder="Food, NFI / Shelter, Hygiene…">') +
      fieldH('City', '<input class="input" name="city" required>') +
      fieldH('Contact person', '<input class="input" name="person" required>') +
      fieldH('Phone', '<input class="input" name="phone" required placeholder="+880 1…">') +
      fieldH('Email', '<input class="input" type="email" name="email">', true), 'Add supplier',
      function (v) {
        var id = nextId('SUP-', S.suppliers, 'id', 3);
        S.suppliers.push({ id: id, name: v.name.trim(), category: v.category.trim(), city: v.city.trim(), rating: 0, contact: { person: v.person.trim(), phone: v.phone.trim(), email: v.email.trim() }, status: 'Under review' });
        audit('Added supplier', id + ' ' + v.name.trim()); save(); location.hash = '#/supplier/' + id; render(); toast(v.name.trim() + ' added');
      });
  };
  // ---------- Vehicles: owner, documents, fuel ----------
  var VDOC = ['Registration', 'Fitness', 'Tax token', 'Insurance', 'Route permit', 'Rental agreement', 'Other'];
  function fuelTable(list, withVeh) {
    return table([
      { t: 'Date', v: function (f) { return date(f.date); } }
    ].concat(withVeh ? [{ t: 'Vehicle', v: function (f) { var v = byId(S.vehicles, f.vehicle); return esc(v ? v.name : f.vehicle) + '<div class="small muted">' + f.vehicle + '</div>'; } }] : []).concat([
      { t: 'Litres', cls: 'right num', v: function (f) { return f.litres + ' L'; } },
      { t: 'Amount', cls: 'right num', v: function (f) { return money(f.amount); } },
      { t: 'Odometer', cls: 'right num', v: function (f) { return f.km.toLocaleString('en-IN') + ' km'; } },
      { t: 'Project', v: function (f) { return esc(pname(f.project)); } },
      { t: 'Receipt', v: function (f) { return f.receipt ? '<span class="small">' + ic('file') + esc(f.receipt) + '</span>' : '<span class="muted small">-</span>'; } }
    ]), list.slice().sort(function (x, y) { return x.date < y.date ? 1 : -1; }), { empty: 'No fuel entries yet.' });
  }
  function fuelOf(pid) { return (S.fuel || []).filter(function (f) { return f.project === pid; }).reduce(function (x, f) { return x + f.amount; }, 0); }
  function vehiclePage(id) {
    var v = byId(S.vehicles, id); if (!v) return head('Vehicle not found', '', '<a class="btn" href="#/assets">Back</a>');
    var o = v.owner || {}, ed = access('assets') === 'edit', fm = canMoney(), fl = (S.fuel || []).filter(function (f) { return f.vehicle === id; }), mon = today().slice(0, 7);
    var h = head(esc(v.name || v.id) + ' ' + badge(v.status), v.id + ' · ' + esc(v.type), ed ? '<button class="btn" data-act="vUpload" data-id="' + id + '">' + ic('up') + 'Upload PDF</button>' : '', '<a href="#/assets">Vehicles & Assets</a> / ' + esc(v.name || v.id));
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('car', '', 'Odometer', v.km.toLocaleString('en-IN') + ' km', 'driver ' + esc(v.driver), '#/vehicle/' + id) + kpi('cog', 'warn', 'Next service', date(v.nextService), '', '#/vehicle/' + id) + kpi('shield', 'warn', 'Fitness', date(v.fitness), '', '#/vehicle/' + id) +
      (fm ? kpi('coins', 'ok', 'Fuel this month', money(fl.filter(function (f) { return f.date.slice(0, 7) === mon; }).reduce(function (x, f) { return x + f.amount; }, 0)), fl.length + ' entries in all', '#/vehicle/' + id) : kpi('file', 'ok', 'Documents', (v.docs || []).length, 'PDF files', '#/vehicle/' + id)) + '</div>';
    h += '<div class="grid g3"><div class="card"><div class="card-h"><h3>Owner and vehicle</h3></div><div class="card-b"><dl class="kv"><dt>Ownership</dt><dd>' + (o.type === 'Rented' ? '<span class="badge warn">Rented</span>' : '<span class="badge ok">Own (TDV)</span>') + '</dd><dt>Owner / vendor</dt><dd>' + esc(o.name || '-') + '</dd><dt>Phone</dt><dd>' + esc(o.phone || '-') + '</dd><dt>Vehicle</dt><dd>' + esc(v.name || '-') + '</dd><dt>Number</dt><dd>' + v.id + '</dd><dt>Type</dt><dd>' + esc(v.type) + '</dd><dt>Driver</dt><dd>' + esc(v.driver) + '</dd><dt>Status</dt><dd>' + badge(v.status) + '</dd></dl></div></div>';
    h += '<div class="card span2"><div class="card-h"><h3>Documents</h3><div class="spacer"></div>' + (ed ? '<button class="btn sm" data-act="vUpload" data-id="' + id + '">' + ic('up') + 'Upload PDF</button>' : '') + '</div>' + table([
      { t: 'Document', v: function (x) { return '<b>' + esc(x.type) + '</b><div class="small muted">' + ic('file') + esc(x.file) + '</div>'; } },
      { t: 'Valid until', v: function (x) { return x.until ? date(x.until) + ' ' + expBadge(x.until) : '<span class="muted small">No expiry</span>'; } },
      { t: 'Uploaded', v: function (x) { return date(x.at) + '<div class="small muted">' + esc(x.by) + '</div>'; } }
    ], (v.docs || []).slice().reverse(), { empty: 'No documents yet. Upload the registration, fitness, tax token, insurance or rental agreement.' }) + '</div></div>';
    if (fm) h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Fuel cost</h3><div class="spacer"></div>' + (access('finance') === 'edit' ? '<button class="btn sm" data-act="newFuel" data-id="' + id + '">' + ic('plus') + 'Add fuel entry</button>' : '') + '</div>' + fuelTable(fl, false) + '</div>';
    return h;
  }
  ACT.openVehicle = function (el) { location.hash = '#/vehicle/' + (el.dataset.id || el.dataset.i); };
  ACT.vUpload = function (el) {
    var v = byId(S.vehicles, el.dataset.id);
    form('Upload PDF', esc(v.name) + ' · ' + v.id,
      fieldH('Document', '<select class="select" name="type">' + VDOC.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>') +
      fieldH('Valid until (if it expires)', '<input class="input" type="date" name="until">') +
      fieldH('PDF file', '<input class="input" type="file" name="file" accept=".pdf,application/pdf" required>', true), 'Upload',
      function (val) {
        (v.docs = v.docs || []).push({ type: val.type, file: val.file, until: val.until, at: today(), by: me().name });
        if (val.type === 'Fitness' && val.until) v.fitness = val.until;
        audit('Uploaded vehicle document', v.id + ' ' + val.type); save(); render(); toast(val.type + ' uploaded for ' + v.name);
      });
  };
  ACT.newVehicle = function () {
    form('Add vehicle', 'Owner first: our own vehicle, or rented from a vendor.',
      fieldH('Ownership', '<select class="select" name="otype"><option value="Own">Own (TDV)</option><option value="Rented">Rented</option></select>') +
      fieldH('Owner / vendor name', '<input class="input" name="oname" required value="TDV Bangladesh Coordination Office">') +
      fieldH('Owner phone', '<input class="input" name="ophone" placeholder="+880 1…">') +
      fieldH('Vehicle name (model and colour)', '<input class="input" name="name" required placeholder="Toyota Hilux (white)">') +
      fieldH('Number plate', '<input class="input" name="id" required placeholder="CXB-GA-1234">') +
      fieldH('Type', '<input class="input" name="type" required placeholder="Pickup (4x4)">') +
      fieldH('Driver', '<input class="input" name="driver" required>') +
      fieldH('Odometer (km)', '<input class="input" type="number" min="0" name="km" value="0">') +
      fieldH('Next service', '<input class="input" type="date" name="svc" required>') +
      fieldH('Fitness valid until', '<input class="input" type="date" name="fit" required>'), 'Add vehicle',
      function (val) {
        var id = val.id.trim().toUpperCase();
        if (byId(S.vehicles, id)) { toast(id + ' is already in the list'); return; }
        S.vehicles.push({ id: id, name: val.name.trim(), owner: { type: val.otype, name: val.oname.trim(), phone: val.ophone.trim() }, docs: [], type: val.type.trim(), driver: val.driver.trim(), status: 'Available', km: +val.km || 0, nextService: val.svc, fitness: val.fit });
        audit('Added vehicle', id); save(); location.hash = '#/vehicle/' + id; render(); toast(val.name.trim() + ' added');
      });
  };
  ACT.newFuel = function (el) {
    var pre = el.dataset.id || '';
    form('Add fuel entry', 'The cost is added to the project’s Transport & logistics line.',
      fieldH('Date', '<input class="input" type="date" name="date" required value="' + today() + '">') +
      fieldH('Vehicle', '<select class="select" name="vehicle">' + S.vehicles.map(function (v) { return '<option value="' + v.id + '"' + (v.id === pre ? ' selected' : '') + '>' + esc(v.name) + ' · ' + v.id + '</option>'; }).join('') + '</select>') +
      fieldH('Litres', '<input class="input" type="number" min="1" step="0.1" name="litres" required>') +
      fieldH('Amount (BDT)', '<input class="input" type="number" min="1" name="amount" required>') +
      fieldH('Odometer (km)', '<input class="input" type="number" min="0" name="km" required>') +
      fieldH('Project', '<select class="select" name="project">' + S.projects.filter(function (p) { return p.status === 'Ongoing'; }).map(function (p) { return '<option value="' + p.id + '">' + esc(p.name) + '</option>'; }).join('') + '</select>') +
      fieldH('Receipt', '<input class="input" type="file" name="receipt">', true), 'Save',
      function (val) {
        var v = byId(S.vehicles, val.vehicle), id = nextId('FL-', S.fuel, 'id', 3);
        S.fuel.push({ id: id, date: val.date, vehicle: val.vehicle, litres: +val.litres, amount: +val.amount, km: +val.km, project: val.project, receipt: val.receipt, by: me().name });
        if (+val.km > v.km) v.km = +val.km;
        audit('Added fuel entry', id + ' ' + val.vehicle + ' → ' + val.project); save(); render(); toast('Fuel entry saved: ' + money(+val.amount) + ' to ' + pname(val.project));
      });
  };
  function canManage(t) { var v = curUser(); if (v.base === 'Admin') return true; if (access('users') !== 'edit') return false; return t.base === 'Staff' && t.email !== v.email; }
  function ulog(u, text) { (u.log = u.log || []).push([today(), text, me().name]); audit('Access changed', u.email + ': ' + text); }
  function navGroups() { var g = [], cur = null; NAV.forEach(function (n) { if (n.sec) { cur = { sec: n.sec, icon: n.icon, items: [] }; g.push(cur); } else if (cur) cur.items.push(n); }); return g; }
  function lvTag(l) { return '<span class="lvt lv-' + l + '">' + LVN[l] + '</span>'; }
  function lvSelect(chg, attrs, val, max) { return '<select class="select sm lvs lv-' + val + '" data-chg="' + chg + '" ' + attrs + '>' + LV.map(function (l) { var dis = max && LV.indexOf(l) > LV.indexOf(max); return '<option value="' + l + '"' + (l === val ? ' selected' : '') + (dis ? ' disabled' : '') + '>' + LVN[l] + (dis ? ' (more than you have)' : '') + '</option>'; }).join('') + '</select>'; }
  function userPage(id) {
    var u = byId(S.sysUsers, id); if (!u) return head('User not found', '', '<a class="btn" href="#/users">Back</a>');
    var can = canManage(u) || finGrant(u), adm = u.base === 'Admin', v = curUser(), vAdm = v.base === 'Admin';
    var h = head(esc(u.name) + ' ' + badge(u.status), esc(u.email) + ' · ' + esc(u.office), '', '<a href="#/users">Users & Roles</a> / ' + esc(u.name));
    if (adm) h += '<div class="notice" style="margin-bottom:14px">' + ic('shield') + '<span><b>Admin has full access to everything.</b> It cannot be reduced.</span></div>';
    else if (!can) h += '<div class="notice warn" style="margin-bottom:14px">' + ic('lock') + '<span>Only <b>Admin (Country Director)</b> can change ' + esc(u.name) + '’s access. The Finance Manager can give the money pages to others, not to themself.</span></div>';
    else if (!vAdm && finGrant(u)) h += '<div class="notice" style="margin-bottom:14px">' + ic('coins') + '<span>As <b>Finance Manager</b> you can give ' + esc(u.name) + ' access to the money pages (' + MONEY.map(navLabel).join(', ') + '), for good or until a date. Other pages are set by Admin.</span></div>';
    var temps = (u.temp || []).map(function (t, i) { return { t: t, i: i }; });
    h += '<div class="grid g2"><div class="card"><div class="card-h"><h3>Base role</h3></div><div class="card-b">' +
      (vAdm && u.email !== v.email ? '<select class="select" data-chg="uBase" data-id="' + u.id + '">' + BASES.map(function (b) { return '<option value="' + b + '"' + (b === u.base ? ' selected' : '') + '>' + roleLabel({ base: b }) + '</option>'; }).join('') + '</select>' : '<span class="tag">' + esc(roleLabel(u)) + '</span>') +
      '<p class="small muted" style="margin-top:10px">The starting access comes from this role (Roles & permissions). Changing the role clears this person’s custom access.</p></div></div>' +
      '<div class="card"><div class="card-h"><h3>Temporary access</h3><div class="spacer"></div><span class="small muted">Ends by itself on the date</span></div><div class="card-b">' +
      (temps.length ? temps.map(function (x) { var on = tempActive(x.t); return '<div class="file' + (on ? '' : ' muted') + '">' + ic('clock') + '<div style="flex:1"><b>' + esc(navLabel(x.t.m)) + '</b> · ' + LVN[x.t.level] + '<div class="small muted">' + (on ? 'Until ' : 'Ended ') + date(x.t.until) + ' · ' + esc(x.t.why) + ' · given by ' + esc(x.t.by) + '</div></div>' + (on ? '<span class="badge violet">Active</span>' : '<span class="badge">Expired</span>') + (can && !adm ? '<button class="btn sm ghost" data-act="uTempDel" data-id="' + u.id + '" data-i="' + x.i + '" title="Remove">' + ic('x') + '</button>' : '') + '</div>'; }).join('') : '<div class="empty" style="padding:10px 0">No temporary access.</div>') +
      (can && !adm ? '<div class="form-grid" style="margin-top:12px"><div class="field"><label>Module</label><select class="select" id="tmpM">' + NAV.filter(function (n) { return n.id && access(n.id) !== 'none' && LV.indexOf(ownLevel(u, n.id)) < 2 && modOK(u, n.id); }).map(function (n) { return '<option value="' + n.id + '">' + esc(n.label) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label>Access</label><select class="select" id="tmpL"><option value="view">View</option><option value="edit">Edit</option></select></div>' +
        '<div class="field"><label>Until</label><input class="input" type="date" id="tmpU" value="' + addDays(today(), 14) + '"></div>' +
        '<div class="field"><label>Reason</label><input class="input" id="tmpW" placeholder="e.g. Covering leave"></div></div><button class="btn sm primary" data-act="uTempAdd" data-id="' + u.id + '">' + ic('plus') + 'Give temporary access</button>' : '') +
      '</div></div></div>';
    var nc = adm ? 0 : Object.keys(u.custom || {}).length;
    h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Access by module</h3><div class="spacer"></div><span class="small muted">' + nc + ' custom · None, View (look only) or Edit (look and change)</span></div><div class="table-wrap"><table class="t perm"><thead><tr><th>Module</th><th>From role</th><th>Access</th><th>Now</th></tr></thead><tbody>' +
      navGroups().map(function (g) {
        return '<tr class="grp"><td colspan="4">' + esc(g.sec) + '</td></tr>' + g.items.map(function (n) {
          var tl = tmplLevel(u.base, n.id), cur = ownLevel(u, n.id), eff = accessOf(u, n.id), cust = !adm && u.custom && u.custom[n.id] !== undefined;
          if (n.id === 'projects' && !allPrj(u)) return '<tr><td><b>' + esc(n.label) + '</b></td><td colspan="3"><span class="small">Per project, see <b>Project access</b> below. Now: </span>' + lvTag(eff) + '</td></tr>';
          return '<tr><td><b>' + esc(n.label) + '</b></td><td>' + lvTag(tl) + '</td><td>' + (can && !adm && modOK(u, n.id) ? lvSelect('uLevel', 'data-id="' + u.id + '" data-m="' + n.id + '"', cur, vAdm ? null : access(n.id)) : lvTag(cur)) +
            (cust ? ' <span class="badge info">Custom</span>' + (can && modOK(u, n.id) ? ' <button class="btn sm ghost" data-act="uReset" data-id="' + u.id + '" data-m="' + n.id + '">Reset</button>' : '') : '') + '</td><td>' + lvTag(eff) + (eff !== cur ? ' <span class="badge violet">Temporary</span>' : '') + '</td></tr>';
        }).join('');
      }).join('') + '</tbody></table></div></div>';
    h += userPaccCard(u);
    h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Access history</h3></div><div class="card-b"><div class="timeline">' + ((u.log || []).length ? u.log.slice().reverse().map(function (x) { return '<div><b>' + esc(x[1]) + '</b><div class="small muted">' + date(x[0]) + ' · ' + esc(x[2]) + '</div></div>'; }).join('') : '<div class="muted">No changes yet.</div>') + '</div></div></div>';
    return h;
  }
  ACT.paccNew = function (el) {
    var gt = grantTabs(), fixedU = el.dataset.u, fixedP = el.dataset.p, onlySome = gt.length < PTABS.length - 1;
    var who = fixedU ? '<input type="hidden" name="u" value="' + fixedU + '"><b>' + esc(byId(S.sysUsers, fixedU).name) + '</b>' : '<select class="select" name="u">' + staffUsers().map(function (u) { return '<option value="' + u.id + '">' + esc(u.name) + ' (' + esc(staffTitle(u.name) || u.email) + ')</option>'; }).join('') + '</select>';
    var prj = fixedP ? '<input type="hidden" name="p" value="' + fixedP + '"><b>' + esc(pname(fixedP)) + '</b>' : '<select class="select" name="p">' + S.projects.map(function (p) { return '<option value="' + p.id + '">' + p.id + ' - ' + esc(p.name) + '</option>'; }).join('') + '</select>';
    var rowsH = '<table class="t perm"><thead><tr><th>Part of the project</th><th>Access</th></tr></thead><tbody>' + PTABS.map(function (t) { var ok = gt.indexOf(t[0]) > -1; return '<tr><td><b>' + esc(t[1]) + '</b>' + (ok ? '' : ' <span class="small muted">(' + (t[0] === 'budget' ? 'only Admin or Finance Manager' : 'not yours to give') + ')</span>') + '</td><td>' + (ok ? '<select class="select sm" name="t_' + t[0] + '"><option value="none">None</option><option value="view">View</option><option value="edit">Edit</option></select>' : '<span class="muted small">-</span>') + '</td></tr>'; }).join('') + '</tbody></table>';
    form('Give project access', 'Staff see only the projects and parts given to them. Pick View or Edit for each part; everything left at None stays hidden.',
      fieldH('Person', who) + fieldH('Project', prj) +
      (onlySome ? '' : fieldH('Quick choice', '<select class="select" data-chg="paccAll"><option value="">Choose part by part</option><option value="view">View the whole project</option><option value="edit">Edit the whole project</option></select>', true)) +
      '<div class="full">' + rowsH + '</div>' +
      fieldH('Until (optional)', '<input class="input" type="date" name="until">') + fieldH('Reason', '<input class="input" name="why" placeholder="e.g. Helping with activity records">'),
      'Give access', function (v) {
        var u = byId(S.sysUsers, v.u), tb = {}; gt.forEach(function (k) { if (v['t_' + k] && v['t_' + k] !== 'none') tb[k] = v['t_' + k]; });
        if (!Object.keys(tb).length) { toast('Pick View or Edit for at least one part'); return false; }
        if (v.until && v.until < today()) { toast('Pick an end date from today on'); return false; }
        (u.pacc = u.pacc || []).push({ p: v.p, tabs: tb, until: v.until || '', why: (v.why || '').trim(), by: me().name, at: today() });
        var txt = Object.keys(tb).map(function (k) { return ptabName(k) + ' ' + LVN[tb[k]]; }).join(', ');
        ulog(u, 'Project access: ' + v.p + ' (' + txt + ')' + (v.until ? ' until ' + date(v.until) : ''));
        var p = project(v.p); if (p) hist(p, 'Access given to ' + u.name + ': ' + txt);
        save(); render(); toast(u.name + ' can now open ' + pname(v.p) + ' (' + txt + ')');
      });
  };
  ACT.paccDel = function (el) {
    var u = byId(S.sysUsers, el.dataset.u), g = u.pacc[+el.dataset.i];
    var mine = grantTabs(); if (Object.keys(g.tabs).some(function (k) { return mine.indexOf(k) < 0; })) { toast('This access includes parts only ' + (g.tabs.budget ? 'Admin or Finance Manager' : 'Admin or Moderator') + ' can remove'); return; }
    u.pacc.splice(+el.dataset.i, 1); ulog(u, 'Project access removed: ' + g.p); var p = project(g.p); if (p) hist(p, 'Access removed from ' + u.name);
    save(); render(); toast('Access removed');
  };
  CHG.paccAll = function (el) { if (!el.value) return; var f = el.closest('form') || document; f.querySelectorAll('select[name^="t_"]').forEach(function (x) { if (x.name !== 't_budget') x.value = el.value; }); };
  ACT.openUser = function (el) { location.hash = '#/user/' + (el.dataset.id || el.dataset.i); };
  ACT.uReset = function (el) { var u = byId(S.sysUsers, el.dataset.id), m = el.dataset.m; delete u.custom[m]; ulog(u, navLabel(m) + ' reset to the role default (' + LVN[tmplLevel(u.base, m)] + ')'); save(); render(); toast(u.name + ': ' + navLabel(m) + ' reset'); };
  ACT.uTempAdd = function (el) {
    var u = byId(S.sysUsers, el.dataset.id), g = function (i) { return document.getElementById(i); }, m = g('tmpM').value, l = g('tmpL').value, until = g('tmpU').value, why = g('tmpW').value.trim();
    if (!why) { g('tmpW').style.borderColor = 'var(--bad)'; g('tmpW').placeholder = 'Please write a reason'; g('tmpW').focus(); return; }
    if (!until || until < today()) { g('tmpU').style.borderColor = 'var(--bad)'; toast('Pick an end date from today on'); return; }
    if (!modOK(u, m)) { toast('You can give only the money pages'); return; }
    if (curUser().base !== 'Admin' && LV.indexOf(l) > LV.indexOf(access(m))) { toast('You cannot give more than your own access'); return; }
    (u.temp = u.temp || []).push({ m: m, level: l, until: until, why: why, by: me().name, at: today() });
    ulog(u, 'Temporary access: ' + navLabel(m) + ' (' + LVN[l] + ') until ' + date(until) + '. ' + why);
    save(); render(); toast(u.name + ' can use ' + navLabel(m) + ' (' + LVN[l] + ') until ' + date(until));
  };
  ACT.uTempDel = function (el) { var u = byId(S.sysUsers, el.dataset.id), t = u.temp.splice(+el.dataset.i, 1)[0]; ulog(u, 'Temporary access removed: ' + navLabel(t.m)); save(); render(); toast('Temporary access removed'); };
  CHG.uLevel = function (el) {
    var u = byId(S.sysUsers, el.dataset.id), m = el.dataset.m, val = el.value, tl = tmplLevel(u.base, m);
    if (!modOK(u, m)) { toast('You can give only the money pages'); render(); return; }
    if (curUser().base !== 'Admin' && LV.indexOf(val) > LV.indexOf(access(m))) { toast('You cannot give more than your own access'); render(); return; }
    u.custom = u.custom || {}; if (val === tl) delete u.custom[m]; else u.custom[m] = val;
    ulog(u, navLabel(m) + ' set to ' + LVN[val] + (val === tl ? ' (role default)' : ''));
    save(); render(); toast(u.name + ': ' + navLabel(m) + ' → ' + LVN[val]);
  };
  CHG.uBase = function (el) { var u = byId(S.sysUsers, el.dataset.id), old = u.base; u.base = el.value; u.custom = {}; ulog(u, 'Base role changed from ' + roleLabel({ base: old }) + ' to ' + roleLabel(u) + '. Custom access cleared'); save(); render(); toast(u.name + ' is now ' + roleLabel(u)); };
  CHG.roleTpl = function (el) { var b = el.dataset.r, m = el.dataset.m; S.roleAccess[b][m] = el.value; audit('Role template changed', b + ' / ' + navLabel(m) + ' → ' + LVN[el.value]); save(); render(); toast(b + ': ' + navLabel(m) + ' → ' + LVN[el.value]); };

  // ---------- Project remarks: anyone who can open the project; no edit or delete ----------
  function rmOf(pid) { return (S.remarks || []).filter(function (r) { return r.project === pid && !r.re; }); }
  function rmReplies(id) { return (S.remarks || []).filter(function (r) { return r.re === id; }); }
  function rmNow() { var d = new Date(); return today() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function rmWho(r) { return '<b>' + esc(r.by) + '</b> <span class="small muted">' + esc(r.title || '') + (r.role ? ' · ' + esc(r.role) : '') + '</span>'; }
  function rmWhen(r) { return date(r.at.slice(0, 10)) + (r.at.length > 10 ? ', ' + r.at.slice(11) : ''); }
  function rmText(t) { return esc(t).replace(/\n/g, '<br>'); }
  function rmItem(r, reply) {
    return '<div class="rm' + (reply ? ' rm-re' : '') + '"><span class="avatar sm">' + initials(r.by) + '</span><div style="flex:1;min-width:0"><div class="rm-h">' + rmWho(r) + '<span class="spacer"></span><span class="small muted">' + rmWhen(r) + '</span></div><div class="rm-t">' + rmText(r.text) + '</div>' +
      (r.file ? '<div class="kfiles"><span>' + ic('file') + esc(r.file) + '</span></div>' : '') +
      (reply ? '' : rmReplies(r.id).map(function (x) { return rmItem(x, true); }).join('') + '<button class="btn sm ghost rm-reply" data-act="replyRemark" data-id="' + r.id + '">' + ic('mega') + 'Reply</button>') + '</div></div>';
  }
  function rmTab(p) {
    var list = rmOf(p.id).slice().reverse();
    return '<div class="card"><div class="card-h"><div><h3>Remarks</h3><div class="small muted">Anyone who can open this project can add a remark. Remarks cannot be edited or deleted; add a new one or reply instead.</div></div></div><div class="card-b">' +
      '<div class="rm-new"><span class="avatar sm">' + initials(me().name) + '</span><div style="flex:1"><textarea class="input" id="rmText" rows="3" style="width:100%" placeholder="Write your remark on this project"></textarea><div class="row wrap" style="margin-top:8px"><input class="input" type="file" id="rmFile" style="max-width:280px"><div class="spacer"></div><span class="small muted">As ' + esc(me().name) + ' · ' + esc(roleLabel(curUser())) + '</span><button class="btn" data-act="addRemark" data-id="' + p.id + '">' + ic('check') + 'Add remark</button></div></div></div>' +
      (list.length ? list.map(function (r) { return rmItem(r); }).join('') : '<div class="empty">No remarks yet.</div>') + '</div></div>';
  }
  function rmPeek(p) {
    var list = rmOf(p.id).slice(-3).reverse();
    return '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Latest remarks</h3><div class="spacer"></div><button class="btn sm" data-act="prjTab" data-tab="remarks">' + (list.length ? 'See all ' + rmOf(p.id).length : 'Add a remark') + '</button></div><div class="card-b">' +
      (list.length ? list.map(function (r) { var n = rmReplies(r.id).length; return '<div class="rm"><span class="avatar sm">' + initials(r.by) + '</span><div style="flex:1;min-width:0"><div class="rm-h">' + rmWho(r) + '<span class="spacer"></span><span class="small muted">' + rmWhen(r) + '</span></div><div class="rm-t">' + rmText(r.text) + '</div>' + (n ? '<div class="small muted">' + n + (n > 1 ? ' replies' : ' reply') + '</div>' : '') + '</div></div>'; }).join('') : '<div class="empty" style="padding:8px 0">No remarks yet.</div>') + '</div></div>';
  }
  function rmSave(pid, text, file, re) {
    var p = project(pid), u = curUser(), id = nextId('RM-', S.remarks = S.remarks || [], 'id', 3);
    S.remarks.push({ id: id, project: pid, re: re || null, by: me().name, title: staffTitle(me().name) || me().title, role: roleLabel(u), at: rmNow(), text: text, file: file || '' });
    if (re) { var parent = byId(S.remarks, re); hist(p, 'Reply to ' + parent.by + '’s remark'); notify(parent.by, me().name + ' replied to your remark on ' + p.name, '#/project/' + pid, null, 'remark'); }
    else { hist(p, 'Remark added'); notify(p.manager, me().name + ' added a remark on your project ' + p.name, '#/project/' + pid, null, 'remark'); }
    audit(re ? 'Replied to remark' : 'Added remark', pid + ' ' + id);
  }
  ACT.addRemark = function (el) {
    var t = document.getElementById('rmText'), f = document.getElementById('rmFile'), txt = t.value.trim();
    if (!txt) { t.style.borderColor = 'var(--bad)'; t.placeholder = 'Please write the remark first'; t.focus(); return; }
    rmSave(el.dataset.id, txt, f && f.files && f.files[0] ? f.files[0].name : '');
    save(); ui.tab.prj = 'remarks'; render(); toast('Remark added');
  };
  ACT.replyRemark = function (el) {
    var r = byId(S.remarks, el.dataset.id);
    form('Reply to ' + esc(r.by), '“' + esc(r.text.length > 90 ? r.text.slice(0, 90) + '…' : r.text) + '”',
      fieldH('Your reply', '<textarea class="input" name="text" rows="3" required></textarea>', true) +
      fieldH('Attachment (optional)', '<input class="input" type="file" name="file">', true), 'Send reply',
      function (v) { rmSave(r.project, v.text.trim(), v.file, r.id); save(); ui.tab.prj = 'remarks'; render(); toast('Reply added'); });
  };
  ACT.prjTab = function (el) { ui.tab.prj = el.dataset.tab; render(); };

  // ---------- What of a project is with HQ ----------
  function prjHqAll(pid) { return S.approvals.filter(function (a) { return a.project === pid && a.hq; }); }
  function prjHqOpen(p) {
    var own = ['To send to HQ', 'Sent to HQ', 'HQ query'].indexOf(p.status) > -1;
    return prjHqAll(p.id).filter(function (a) { return hqOpen(a) && !(own && a.type === 'Project'); });
  }
  function prjHqBadge(p) {
    var o = prjHqOpen(p); if (!o.length) return '';
    var k = o.some(function (a) { return a.hq.status === 'To send'; }) ? 'To send' : o.some(function (a) { return a.hq.status === 'Query'; }) ? 'Query' : 'Sent';
    return ' <span class="badge ' + (k === 'Query' ? 'warn' : 'violet') + '" title="' + esc(o.map(function (a) { return a.title + ': ' + HQ_ST[a.hq.status]; }).join('\n')) + '">· ' + HQ_ST[k] + (o.length > 1 ? ' (' + o.length + ')' : '') + '</span>';
  }
  function prjHqNotice(p) {
    var o = prjHqOpen(p); if (!o.length) return '';
    var c = function (st) { return o.filter(function (a) { return a.hq.status === st; }).length; }, parts = [];
    if (c('Sent')) parts.push(c('Sent') + (c('Sent') > 1 ? ' items are' : ' item is') + ' with HQ, waiting for the decision');
    if (c('Query')) parts.push(c('Query') + ' HQ ' + (c('Query') > 1 ? 'queries need' : 'query needs') + ' a reply');
    if (c('To send')) parts.push(c('To send') + ' to be sent to HQ by the Country Director');
    return '<div class="notice" style="margin-bottom:14px">' + ic('mega') + '<span style="flex:1">' + parts.join(' · ') + ': ' + o.map(function (a) { return '<b>' + esc(a.title.split(':')[0]) + '</b>'; }).join(', ') + '</span><button class="btn sm" data-act="prjTab" data-tab="history">See details</button></div>';
  }
  function prjHqTable(p) {
    var list = prjHqAll(p.id);
    return '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>Sent to HQ</h3><div class="spacer"></div><span class="small muted">Everything from this project that the Country Director sent or must send to HQ</span></div>' + table([
      { t: 'What', v: function (a) { return '<b>' + esc(a.title) + '</b><div class="small muted">' + a.id + ' · ' + a.type + (a.amount ? ' · ' + short(a.amount) : '') + '</div>'; } },
      { t: 'Register ref.', cls: 'num', v: function (a) { return a.hq.reg ? esc(a.hq.reg) : '<span class="muted small">not sent yet</span>'; } },
      { t: 'Sent', v: function (a) { var s = a.hq.log.filter(function (x) { return /^Sent to HQ/.test(x[1]); })[0]; return s ? date(s[0]) + '<div class="small muted">by ' + esc(s[2]) + '</div>' : '-'; } },
      { t: 'Status', v: function (a) { return hqBadge(a.hq.status) + (a.hq.status === 'Sent' && a.hq.sent ? '<div class="small muted">' + daysSince(a.hq.sent) + ' days at HQ</div>' : ''); } },
      { t: 'HQ decision', v: function (a) { var d = a.hq.decided, last = a.hq.log[a.hq.log.length - 1]; return d && ['Approved', 'Rejected', 'Query'].indexOf(a.hq.status) > -1 ? date(d.date) + (d.ref ? '<div class="small muted">' + esc(d.ref) + '</div>' : '') + (last && last[4] ? '<div class="small">' + esc(last[4]) + '</div>' : '') : '-'; } },
      { t: 'Files', v: function (a) { var f = [].concat.apply([], a.hq.log.map(function (x) { return x[3] || []; })); return f.length ? '<div class="kfiles">' + f.map(function (x) { return '<span>' + ic('file') + esc(x) + '</span>'; }).join('') + '</div>' : '-'; } }
    ], list, { rowAct: 'openApproval', rowKey: 'id', empty: 'Nothing from this project has gone to HQ yet.' }) + '</div>';
  }

  // ---------- Notifications: per person, with pop-up cards ----------
  function nNow() { var d = new Date(); return today() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function nWhen(n) { return n.time || (n.at ? date(n.at.slice(0, 10)) + (n.at.length > 10 ? ', ' + n.at.slice(11) : '') : ''); }
  function forMe(n) { return n.to === '*' || n.to === me().name; }
  function isRead(n) { return (n.read || []).indexOf(me().name) > -1; }
  function myNotifs() { return S.notifications.filter(forMe); }
  function myUnread() { return myNotifs().filter(function (n) { return !isRead(n); }).length; }
  function notify(to, text, link, key, kind, allowSelf) {
    var made = null;
    [].concat(to || []).forEach(function (nm) {
      if (!nm || (!allowSelf && nm === me().name)) return;
      var k = key ? key + '>' + nm : null; if (k && S.notifications.some(function (n) { return n.key === k; })) return;
      made = { id: nextId('N-', S.notifications, 'id', 4), to: nm, text: text, link: link, key: k, kind: kind || '', at: nNow(), read: [], popped: [] };
      S.notifications.unshift(made);
    });
    return made;
  }
  function stepPerson(a) { var s = curStep(a); return MOD_STEPS.indexOf(s) > -1 ? S.users.moderator.name : FIN_STEPS.indexOf(s) > -1 && S.users.finance ? S.users.finance.name : S.users.admin.name; }
  function actStatus(x) { if (x.status === 'Done') return 'Done'; if (x.due && daysTo(x.due) < 0) return 'Delayed'; return x.status === 'Delayed' ? 'In progress' : x.status; }
  function dueTag(d, done, quiet) {
    if (!d) return ''; var k = daysTo(d);
    if (done) return quiet ? '' : '<span class="due">' + date(d).slice(0, 6) + '</span>';
    if (k < 0) return '<span class="due over">Overdue ' + (-k) + (k === -1 ? ' day' : ' days') + '</span>';
    if (k === 0) return '<span class="due soon">Due today</span>';
    if (k <= 3) return '<span class="due soon">Due in ' + k + (k === 1 ? ' day' : ' days') + '</span>';
    return quiet ? '' : '<span class="due">' + date(d).slice(0, 6) + '</span>';
  }
  // New items that nobody created by hand: approvals reaching a step, deadlines tomorrow or passed
  function scanNotifs() {
    var first = !S.nscan, before = S.notifications.length; S.nscan = true;
    S.approvals.forEach(function (a) {
      if (a.status !== 'Pending') return;
      var n = notify(stepPerson(a), 'Your approval is needed: ' + a.title, 'apr:' + a.id, 'apr:' + a.id + ':' + a.step, 'approval', true);
      if (n && first) n.popped = [n.to];
    });
    Object.keys(S.users).map(function (r) { return S.users[r].name; }).forEach(function (nm) {
      function chk(x, label, id, link, done) {
        if (done || !x.due || ownersOf(x).indexOf(nm) < 0) return; var k = daysTo(x.due);
        if (k === 1) notify(nm, 'Deadline tomorrow: ' + label, link, 'due1:' + id + ':' + x.due, 'deadline', true);
        if (k < 0) notify(nm, 'Deadline passed: ' + label + ' (was ' + date(x.due) + ')', link, 'over:' + id + ':' + x.due, 'deadline', true);
      }
      S.tasks.forEach(function (t) { chk(t, '“' + t.title + '”', t.id, '#/tasks', t.col === 'Done'); });
      S.activities.forEach(function (x, i) { chk(x, 'Activity “' + x.name + '”', 'A' + i, '#/project/' + x.project, x.status === 'Done'); });
    });
    if (S.notifications.length !== before || first) save();
  }
  function renderPops() {
    var box = document.getElementById('pops'); if (!box) { box = document.createElement('div'); box.id = 'pops'; document.body.appendChild(box); }
    if (!role) { box.innerHTML = ''; return; }
    var list = myNotifs().filter(function (n) { return !isRead(n) && (n.popped || []).indexOf(me().name) < 0; });
    var PN = UIV === 3 ? 1 : 4, ICN = { assign: 'kanban', approval: 'check', decision: 'check', hq: 'mega', remark: 'mega', deadline: 'clock' };
    box.innerHTML = list.slice(0, PN).reverse().map(function (n) {
      return '<div class="pop ' + (n.kind || '') + '"><div class="pop-ic">' + ic(ICN[n.kind] || 'bell') + '</div><div style="flex:1;min-width:0"><div class="pop-t">' + esc(n.text) + '</div><div class="small muted">' + esc(nWhen(n)) + '</div><div class="row" style="margin-top:8px;gap:6px"><button class="btn sm primary" data-act="popOpen" data-id="' + n.id + '">Open</button><button class="btn sm" data-act="popLater" data-id="' + n.id + '">Later</button></div></div></div>';
    }).join('') + (list.length > PN ? '<div class="pop-more">+' + (list.length - PN) + ' more in notifications</div>' : '');
  }
  function nGo(n) {
    if (!n) return; (n.read = n.read || []).indexOf(me().name) < 0 && n.read.push(me().name); (n.popped = n.popped || []).indexOf(me().name) < 0 && n.popped.push(me().name); save();
    if (n.link && n.link.indexOf('apr:') === 0) { ui.openApr = n.link.slice(4); if (location.hash === '#/approvals') render(); else location.hash = '#/approvals'; }
    else { location.hash = n.link || '#/dashboard'; render(); }
  }
  ACT.popOpen = function (el) { nGo(byId(S.notifications, el.dataset.id)); };
  ACT.popLater = function (el) { var n = byId(S.notifications, el.dataset.id); (n.popped = n.popped || []).push(me().name); save(); renderPops(); var b = document.querySelector('[data-act=notif]'); if (b) b.classList.add('ring'); };
  ACT.notifOpen = function (el) { closeOverlay(); nGo(byId(S.notifications, el.dataset.id)); };
  ACT.notifAllRead = function () { myNotifs().forEach(function (n) { (n.read = n.read || []).indexOf(me().name) < 0 && n.read.push(me().name); (n.popped = n.popped || []).indexOf(me().name) < 0 && n.popped.push(me().name); }); save(); render(); };

  // ---------- Change deadline ----------
  ACT.chgDue = function (el) {
    var k = el.dataset.k, x = k === 'task' ? byId(S.tasks, el.dataset.id) : k === 'act' ? S.activities[+el.dataset.id] : project(el.dataset.id); if (!x) return;
    var label = k === 'task' ? x.title : x.name, cur = k === 'prj' ? x.end : x.due;
    if (!(isAdmin() || role === 'moderator' || x.by === me().name)) { toast('Only the person who assigned it, Admin or Moderator can change the deadline'); return; }
    form('Change deadline', esc(label) + ' · now ' + date(cur),
      fieldH('New deadline *', '<input class="input" type="date" name="d" required value="' + cur + '">') +
      fieldH('Reason *', '<input class="input" name="why" required placeholder="e.g. Waiting for RRRC permission">', true) +
      ((x.dueLog || []).length ? '<div class="full small muted">Earlier changes: ' + x.dueLog.map(function (l) { return date(l[1]) + ' → ' + date(l[2]) + ' (' + esc(l[3]) + ')'; }).join('; ') + '</div>' : ''), 'Save deadline',
      function (v) {
        if (v.d === cur) { toast('The deadline is the same'); return; }
        (x.dueLog = x.dueLog || []).push([today(), cur, v.d, v.why, me().name]);
        var kid = k === 'task' ? x.id : 'A' + S.activities.indexOf(x), all = Object.keys(S.users).map(function (r) { return S.users[r].name; });
        S.notifications.forEach(function (n) { if (n.key && (n.key.indexOf('due1:' + kid + ':') === 0 || n.key.indexOf('over:' + kid + ':') === 0)) { n.read = all.slice(); n.popped = all.slice(); } });
        if (k === 'prj') x.end = v.d; else x.due = v.d;
        var p = k === 'prj' ? x : project(x.project);
        if (p) hist(p, (k === 'prj' ? 'Project deadline' : (k === 'task' ? 'Deadline of task “' : 'Deadline of activity “') + label + '”') + ' changed from ' + date(cur) + ' to ' + date(v.d) + '. ' + v.why);
        notify(k === 'prj' ? x.manager : ownersOf(x), 'Deadline changed for ' + (k === 'prj' ? 'your project ' : '“') + label + (k === 'prj' ? '' : '”') + ': ' + date(cur) + ' → ' + date(v.d), k === 'task' ? '#/tasks' : '#/project/' + (p ? p.id : ''), null, 'deadline');
        audit('Changed deadline', label + ': ' + cur + ' → ' + v.d); save(); render(); toast('Deadline is now ' + date(v.d));
      });
  };

  // ---------- Project progress (from indicators, else activities) and Reports, on the dashboard ----------
  function indOf(pid) { return (S.indicators || []).filter(function (i) { return i.project === pid; }); }
  function prjProgress(p) {
    if (p.status === 'Completed') return { pct: 100, src: 'implemented' };
    if (p.status !== 'Ongoing' && p.status !== 'On hold') return { pct: p.progress || 0, src: 'work has not started' };
    var ind = indOf(p.id);
    if (ind.length) return { pct: Math.round(ind.reduce(function (s, i) { return s + Math.min(100, pct(i.actual, i.target)); }, 0) / ind.length), src: 'from ' + ind.length + (ind.length > 1 ? ' indicators' : ' indicator') };
    var acts = S.activities.filter(function (x) { return x.project === p.id; });
    if (acts.length) return { pct: pct(acts.filter(function (x) { return x.status === 'Done'; }).length, acts.length), src: 'activities completed' };
    return { pct: p.progress || 0, src: 'reported progress' };
  }
  function tkOK(t) { return !t.project || pOK(t.project) || ownersOf(t).indexOf(me().name) > -1 || t.by === me().name; }
  function progCls(n) { return n >= 90 ? 'ok' : n < 70 ? 'warn' : ''; }
  // Dashboard lists: show a few, "View more" opens the rest in place
  function dmore(key, list, n, fn) {
    var all = (ui.dm = ui.dm || {})[key], shown = all ? list : list.slice(0, n);
    return shown.map(fn).join('') + (list.length > n ? '<div class="pg-more" style="padding:8px 0"><button class="btn sm ghost" data-act="dmMore" data-k="' + key + '">' + (all ? 'Show less' : 'View more (' + (list.length - n) + ' more)') + '</button></div>' : '');
  }
  ACT.dmMore = function (el) { ui.dm = ui.dm || {}; ui.dm[el.dataset.k] = !ui.dm[el.dataset.k]; var y = window.scrollY; render(); window.scrollTo(0, y); };
  ACT.uiVer = function (el) { UIV = +el.dataset.v; safeSet('tdv_ui_version', String(UIV)); ui.dm = {}; uiApply(); render(); };
  ACT.progMore = function () { ui.progAll = !ui.progAll; var y = window.scrollY; render(); window.scrollTo(0, y); };
  ACT.dashTab = function (el) { ui.tab.dash = el.dataset.v; var y = window.scrollY; render(); window.scrollTo(0, y); };
  // ---------- Indicators on the project page: Admin and Moderator add and update ----------
  function canInd() { return isAdmin() || curUser().base === 'Moderator'; }
  function indCard(p) {
    var ind = indOf(p.id), ed = canInd();
    return '<div class="card" style="margin-top:16px"><div class="card-h"><div><h3>Indicators</h3><div class="small muted">Project progress on the dashboard is the average of these.</div></div><div class="spacer"></div>' + (ed ? '<button class="btn sm" data-act="indAdd" data-id="' + p.id + '">' + ic('plus') + 'Add indicator</button>' : '') + '</div><div class="card-b" style="display:grid;gap:14px">' +
      (ind.length ? ind.map(function (i) {
        var n = pct(i.actual, i.target), k = S.indicators.indexOf(i);
        return '<div><div class="row" style="margin-bottom:6px"><b style="font-weight:600">' + esc(i.name) + '</b><div class="spacer"></div><span class="small num">' + i.actual.toLocaleString('en-IN') + ' / ' + i.target.toLocaleString('en-IN') + ' ' + esc(i.unit) + ' (' + n + '%)</span>' + (ed ? '<button class="btn sm ghost" data-act="indUpd" data-k="' + k + '">Update</button>' : '') + '</div>' + barHtml(n, progCls(n)) + (i.upd ? '<div class="small muted" style="margin-top:4px">Updated ' + date(i.upd[0]) + ' by ' + esc(i.upd[1]) + (i.upd[2] ? ': ' + esc(i.upd[2]) : '') + '</div>' : '') + '</div>';
      }).join('') : '<div class="empty" style="padding:8px 0">No indicators yet. Progress is taken from completed activities.</div>') + '</div></div>';
  }
  ACT.indAdd = function (el) {
    var p = project(el.dataset.id);
    form('Add indicator', esc(p.name),
      fieldH('Indicator', '<input class="input" name="name" required placeholder="Households receiving food baskets">', true) +
      fieldH('Target', '<input class="input" name="target" type="number" min="1" required>') +
      fieldH('Unit', '<input class="input" name="unit" required placeholder="HH, people, %">') +
      fieldH('Achieved so far', '<input class="input" name="actual" type="number" min="0" value="0">'), 'Add indicator',
      function (v) {
        S.indicators.push({ name: v.name.trim(), project: p.id, target: +v.target, actual: +v.actual || 0, unit: v.unit.trim(), upd: [today(), me().name, 'Added'] });
        hist(p, 'Indicator added: ' + v.name.trim()); audit('Added indicator', p.id); save(); render(); toast('Indicator added');
      });
  };
  ACT.indUpd = function (el) {
    var i = S.indicators[+el.dataset.k], p = project(i.project);
    form('Update indicator', esc(i.name) + ' · target ' + i.target.toLocaleString('en-IN') + ' ' + esc(i.unit),
      fieldH('Achieved so far (' + esc(i.unit) + ')', '<input class="input" name="actual" type="number" min="0" required value="' + i.actual + '">') +
      fieldH('Note (optional)', '<input class="input" name="note" placeholder="Source, e.g. distribution report round 3">', true), 'Save',
      function (v) {
        var old = i.actual; i.actual = +v.actual; i.upd = [today(), me().name, v.note.trim()];
        hist(p, 'Indicator updated: ' + i.name + ' ' + old.toLocaleString('en-IN') + ' to ' + i.actual.toLocaleString('en-IN')); audit('Updated indicator', p.id); save(); render(); toast('Indicator updated');
      });
  };

  document.addEventListener('change', function (e) { var c = e.target.dataset && e.target.dataset.chg; if (c && CHG[c]) CHG[c](e.target); if (e.target.closest && e.target.closest('#ppfForm')) ppfCalc(); });
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('#ppfForm')) ppfCalc(); });
  document.addEventListener('submit', function (e) { if (e.target.id !== 'ppfForm') return; e.preventDefault(); projectSubmit(e.target, e.submitter); });

  // =====================================================================
  // Blueprint v2: advance requests, close-out, role holders, numbering, register links
  // =====================================================================
  BADGE.bad.push('Overdue'); BADGE.warn.push('Due soon', 'In approval'); BADGE.info.push('Open', 'Not due'); BADGE.violet.push('At HQ', 'Sent to HQ'); BADGE.ok.push('Received');
  function monthName(m) { var d = new Date(m + '-01T00:00:00'); return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); }
  function projDept(pid) { var p = project(pid), g = p && byId(S.programs, p.program); return g ? g.dept : ''; }
  function addWorkDays(d, n) { var x = new Date(d + 'T12:00:00'); while (n > 0) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w !== 5 && w !== 6) n--; } return x.toISOString().slice(0, 10); }
  function letterhead(ref, d, dp) { return '<div class="lh"><img src="assets/logo-full.png" alt=""><div class="lh-t"><b>Türkiye Diyanet Foundation</b><span>Bangladesh Coordination Office</span><span>Cox\'s Bazar, Bangladesh</span></div><div class="lh-r"><div>Ref: <b>' + esc(ref) + '</b></div><div>Date: ' + date(d) + '</div><div>Department: ' + esc(dp) + '</div></div></div>'; }
  function aboutText(r) { if (!r.about) return ''; var t = r.about[0], id = r.about[1], name = t === 'Project' ? pname(id) : t === 'Program' ? (byId(S.programs, id) || {}).name : id; return t + ': ' + (name || id); }
  function aboutLink(r) {
    if (!r.about) return '-'; var t = r.about[0], id = r.about[1];
    if (t === 'Project') return '<a href="#/project/' + id + '">' + esc(pname(id)) + '</a>';
    if (t === 'Requisition') return '<button class="btn sm" data-act="openReq" data-id="' + id + '">' + id + '</button>';
    if (t === 'Advance') return '<button class="btn sm" data-act="openAdv" data-id="' + id + '">' + id + '</button>';
    return esc(aboutText(r));
  }

  // ---------- Advance requests ----------
  function advTotal(ad) { return ad.lines.reduce(function (s, l) { return s + (+l[1] || 0); }, 0); }
  function advStatus(ad) { var a = apr(ad.apr); if (!a) return 'Draft'; if (a.status === 'Pending') return 'In approval'; if (a.status !== 'Approved') return a.status; var h = a.hq ? a.hq.status : 'To send'; return { 'To send': 'To send to HQ', Sent: 'At HQ', Query: 'HQ query', Approved: 'Received', Rejected: 'Rejected by HQ' }[h]; }
  function advReceipts(ad) { var ms = advMonths(ad); return S.receipts.filter(function (r) { return ms.indexOf(r.date.slice(0, 7)) > -1 && projDept(r.project) === ad.dept; }); }
  // An advance can cover any set of months: consecutive ones show as a range (Jan-Mar 2027), others as a list (Jan, Aug 2027)
  function advMonths(ad) { return (ad.months && ad.months.length ? ad.months : [ad.month]).slice().sort(); }
  var MSH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function mShort(m) { return MSH[+m.slice(5, 7) - 1]; }
  function nextM(m) { var y = +m.slice(0, 4), k = +m.slice(5, 7) + 1; if (k > 12) { k = 1; y++; } return y + '-' + ('0' + k).slice(-2); }
  function monthsLabel(ms) {
    ms = ms.slice().sort(); if (!ms.length) return '-'; if (ms.length === 1) return monthName(ms[0]);
    var runs = [], cur = [ms[0]];
    for (var i = 1; i < ms.length; i++) { if (ms[i] === nextM(ms[i - 1])) cur.push(ms[i]); else { runs.push(cur); cur = [ms[i]]; } } runs.push(cur);
    var oneYear = ms[0].slice(0, 4) === ms[ms.length - 1].slice(0, 4);
    return runs.map(function (r) { var a = mShort(r[0]) + (oneYear ? '' : ' ' + r[0].slice(0, 4)), b = mShort(r[r.length - 1]) + (oneYear ? '' : ' ' + r[r.length - 1].slice(0, 4)); return r.length === 1 ? a : r.length === 2 ? a + ', ' + b : a + '-' + b; }).join(', ') + (oneYear ? ' ' + ms[0].slice(0, 4) : '');
  }
  function advLabel(ad) { return monthsLabel(advMonths(ad)); }
  function advPerMonth(ad) { return Math.round(advTotal(ad) / advMonths(ad).length); }
  function advIn(ad) { return (S.cash || []).filter(function (c) { return c.dir === 'in' && c.adv === ad.id; }).reduce(function (x, c) { return x + c.amount; }, 0); }
  function advUsed(ad) { return advReceipts(ad).reduce(function (s, r) { return s + rcTotal(r); }, 0) + (ad.other || 0); }
  PAGES.advances = function () {
    var fm = ui.filter.advM || '', allM = [].concat.apply([], S.advances.map(advMonths)).filter(function (m, i, x) { return x.indexOf(m) === i; }).sort();
    var all = S.advances.filter(function (ad) { return !fm || advMonths(ad).indexOf(fm) > -1; });
    var h = head('Advance Requests', 'Monthly advance requests for regular expenses, sent from each department to TDV Headquarter. When the Country Director sends it to HQ, the BD- finance register entry is created, and spending is matched against the advance.', '<button class="btn primary" data-act="newAdv">' + ic('plus') + 'New advance request</button>');
    h += '<div class="grid g4" style="margin-bottom:16px">' + kpi('clock', 'warn', 'In approval', all.filter(function (a) { return advStatus(a) === 'In approval'; }).length, 'Finance and the Country Director', '#/advances') + kpi('mega', '', 'At Headquarter', all.filter(function (a) { return advStatus(a) === 'At HQ'; }).length, short(all.filter(function (a) { return advStatus(a) === 'At HQ'; }).reduce(function (s, a) { return s + advTotal(a); }, 0)) + ' requested', '#/advances') + kpi('coins', 'ok', 'Received', short(all.reduce(function (s, a) { return s + (a.received || 0); }, 0)), 'from HQ', '#/advances') + kpi('wallet', '', 'Spent from advances', short(all.filter(function (a) { return a.received; }).reduce(function (s, a) { return s + advUsed(a); }, 0)), 'payments and Form 250', '#/advances') + '</div>';
    h += '<div class="card"><div class="toolbar"><span class="small muted">Month</span><select class="select" data-chg="advM" style="width:180px"><option value="">All months</option>' + allM.map(function (m) { return '<option value="' + m + '"' + (m === fm ? ' selected' : '') + '>' + monthName(m) + '</option>'; }).join('') + '</select><span class="small muted">' + (fm ? all.length + ' advances cover ' + monthName(fm) + '; amounts show that month\'s share' : all.length + ' advances') + '</span></div>' + table([
      { t: 'Request', v: function (a) { return '<b>' + a.id + '</b><div class="small muted">' + date(a.date) + '</div>'; } },
      { t: 'For months', v: function (a) { var n = advMonths(a).length; return '<b>' + esc(advLabel(a)) + '</b>' + (n > 1 ? '<div class="small muted">' + n + ' months · ' + short(advPerMonth(a)) + ' a month</div>' : ''); } },
      { t: 'Dept', v: function (a) { return '<span class="tag">' + a.dept + '</span>'; } },
      { t: 'Amount', cls: 'right num', v: function (a) { return money(advTotal(a)) + (fm && advMonths(a).length > 1 ? '<div class="small muted">' + money(advPerMonth(a)) + ' in ' + mShort(fm) + '</div>' : ''); } },
      { t: 'Register ref.', cls: 'num', v: function (a) { return a.reg ? esc(a.reg) : '<span class="muted small">when sent to HQ</span>'; } },
      { t: 'Used', v: function (a) { if (!a.received) return '-'; var u = pct(advUsed(a), a.received); return '<div class="row" style="min-width:120px">' + barHtml(u, burnCls(u)) + '<span class="small">' + u + '%</span></div>'; } },
      { t: 'Status', v: function (a) { var x = apr(a.apr); return badge(advStatus(a)) + (x && canAct(x) ? ' <span class="badge info">Your turn</span>' : ''); } }
    ], all, { rowAct: 'openAdv', rowKey: 'id', empty: 'No advance covers this month.' }) + '</div>';
    return h;
  };
  function openAdv(id) {
    var ad = byId(S.advances, id); if (!ad) return; var a = apr(ad.apr), d = dept(ad.dept) || {}, tot = advTotal(ad), rc = advReceipts(ad);
    var acts = '<button class="btn" data-act="printAdv" data-id="' + ad.id + '">' + ic('print') + 'Request letter</button>';
    if (a && canAct(a)) acts += '<button class="btn primary" data-act="openApproval" data-id="' + a.id + '">' + ic('check') + 'Review</button>';
    if (ad.received && access('receipts') === 'edit' && advIn(ad) < ad.received) acts += '<button class="btn primary" data-act="advReceive" data-id="' + ad.id + '">' + ic('coins') + 'Record money received</button>';
    overlay('<div class="drawer"><div class="dh"><div style="flex:1"><div class="small muted">' + ad.id + ' · ' + esc(d.name || ad.dept) + '</div><h3 style="margin-top:4px">Regular expenses, ' + esc(advLabel(ad)) + '</h3><div style="margin-top:8px">' + badge(advStatus(ad)) + '</div></div><button class="btn sm ghost" data-act="close" aria-label="Close">' + ic('x') + '</button></div><div class="db">' +
      (a ? '<div class="section-t" style="margin-top:0">Approval</div>' + chainSteps([['Prepared by', d.title || 'Department']].concat(a.chain.map(function (c) { return [c === 'HQ Approval' ? 'Decision' : 'Approval', c]; })), [d.head].concat(a.chain.map(function (c, i) { return a.log && a.log[i] ? a.log[i][1] : ''; })), a) : '') +
      (a && a.remark ? '<div class="notice warn" style="margin-top:12px">' + ic('alert') + '<span><b>' + esc(a.status) + ':</b> ' + esc(a.remark) + '</span></div>' : '') +
      (a ? hqPanel(a) : '') +
      '<div class="section-t">Lines</div>' + table([{ t: 'Expense', v: function (l) { return esc(l[0]); } }, { t: 'Amount (whole period)', cls: 'right num', v: function (l) { return money(l[1]); } }].concat(advMonths(ad).length > 1 ? [{ t: 'Per month', cls: 'right num', v: function (l) { return '<span class="muted">' + money(Math.round(l[1] / advMonths(ad).length)) + '</span>'; } }] : []), ad.lines) +
      '<div class="row" style="margin:10px 2px"><span class="muted">Total requested</span><div class="spacer"></div><b>' + money(tot) + '</b></div>' +
      '<div class="section-t">Register</div><dl class="kv"><dt>BD office ref.</dt><dd>' + (ad.reg ? '<button class="btn sm" data-act="openReg" data-id="' + esc(ad.reg) + '">' + esc(ad.reg) + '</button>' : '<span class="muted">Created when the Country Director sends it to HQ</span>') + '</dd><dt>Approved by HQ</dt><dd>' + (ad.received ? money(ad.received) : '-') + '</dd><dt>In Cash Receipts</dt><dd>' + (advIn(ad) ? '<b>' + money(advIn(ad)) + '</b> <a class="small" href="#/receipts">open</a>' : '<span class="muted">Not recorded yet</span>') + '</dd></dl>' +
      (ad.received ? '<div class="section-t">Settlement</div><dl class="kv"><dt>Salaries and bank payments</dt><dd>' + money(ad.other || 0) + '</dd>' + rc.map(function (r) { return '<dt>' + r.id + '</dt><dd>' + money(rcTotal(r)) + ' <span class="small muted">' + esc(r.items[0].d) + '</span></dd>'; }).join('') + '<dt>Used</dt><dd><b>' + money(advUsed(ad)) + '</b> of ' + money(ad.received) + '</dd><dt>Balance</dt><dd><b>' + money(ad.received - advUsed(ad)) + '</b> to carry forward or return</dd></dl>' : '') +
      '</div><div class="df">' + acts + '</div></div>');
  }
  function advLetter(ad) {
    var d = dept(ad.dept) || {}, tot = advTotal(ad), a = apr(ad.apr);
    function sg(label, role, i) { var lg = a && a.log && a.log[i]; return '<div class="sg"><div class="sl">' + (lg ? '<span class="dsig">✓ Signed in ERP · ' + date(lg[2]) + '</span>' : '') + '</div><div class="sk">' + label + '</div><b>' + esc(lg ? lg[1] : (S.people[role] || role)) + '</b><span>' + esc(role) + '</span></div>'; }
    return letterhead(ad.reg || ad.id, ad.date, ad.dept) + '<p>To<br>Türkiye Diyanet Vakfı<br>Headquarter, Ankara</p><p class="subj">Subject: Advance Request for Regular Expenses, ' + advLabel(ad) + '</p><p>Dear Sir,</p><p>We kindly request an advance for the regular expenses of the ' + esc(d.name || ad.dept) + ' for ' + monthName(ad.month) + ', as detailed below.</p>' +
      '<table class="pt"><thead><tr><th style="width:46px">Sl.</th><th>Expense</th><th style="width:160px">Amount (BDT)</th></tr></thead><tbody>' + ad.lines.map(function (l, i) { return '<tr><td>' + (i + 1) + '</td><td>' + esc(l[0]) + '</td><td class="r">' + Number(l[1]).toLocaleString('en-IN') + '</td></tr>'; }).join('') + '<tr class="tot"><td colspan="2" class="r">Total</td><td class="r">' + tot.toLocaleString('en-IN') + '</td></tr></tbody></table>' +
      '<p><b>In words:</b> ' + words(tot) + ' taka only.</p><div class="signs" style="grid-template-columns:1fr 1fr">' + sg('Checked by', 'Finance Manager', 0) + sg('Approved by', 'Country Director', 1) + '</div><div class="pfoot">Printed from TDV ERP · ' + ad.id + (a ? ' · approval ' + a.id : '') + '</div>';
  }
  function afterDecide(a, stepName, d, rm) {
    if (a.type === 'Project') { projectAfterDecide(a, stepName, d, rm); return; }
    if (a.type === 'Distribution') { distAfterDecide(a, stepName, d, rm); return; }
  }

  // ---------- Close-out ----------
  var CO_ITEMS = [['ack', 'Acknowledgment receipt of payment'], ['pcr', 'Project Completion Report (PCR)'], ['fin', 'Full financial statement'], ['inv', 'Invoice(s)'], ['media', 'Photos and videos with date, location and TDF logo (min. 1 MB)'], ['benlist', 'Beneficiary list with fingerprints or signatures']];
  function coDue(c) { return { ack: c.paid ? addWorkDays(c.paid, 7) : '', fb: addDays(c.delivered, 14) }; }
  function coDone(c) { return CO_ITEMS.filter(function (x) { return c.items[x[0]]; }).length; }
  function coNext(c) { var d = coDue(c); if (!c.items.ack && d.ack) return ['Acknowledgment', d.ack]; return ['Feedback report and PCR', d.fb]; }
  function coStatus(c) { if (c.submitted) return 'Sent to HQ'; var n = coNext(c), k = daysTo(n[1]); return k < 0 ? 'Overdue' : k <= 14 ? 'Due soon' : 'Not due'; }
  function coSorted() { return S.closeouts.map(function (c, i) { return { c: c, i: i }; }).sort(function (a, b) { var x = a.c.submitted ? 1 : 0, y = b.c.submitted ? 1 : 0; return x - y || (coNext(a.c)[1] < coNext(b.c)[1] ? -1 : 1); }); }
  // Close-out lives on the project (Close-out tab). Admin and Moderator tick; others view.
  function coOf(pid) { return S.closeouts.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return x.c.project === pid; }); }
  function coEdit() { return isAdmin() || curUser().base === 'Moderator'; }
  function coTab(p) {
    var list = coOf(p.id), ed = coEdit();
    var h = '<div class="notice" style="margin-bottom:14px">' + ic('clock') + '<span>TDF needs the acknowledgment within 7 working days of payment, and the feedback report with PCR 14 days after delivery. When all six items are in, send the pack to HQ; it goes into the Document Register.' + (ed ? '' : ' You can view this; Admin and Moderator tick the items.') + '</span></div>';
    if (!list.length) return h + '<div class="card"><div class="card-b"><div class="empty">No close-out for this project yet.' + (ed ? '<div style="margin-top:10px"><button class="btn primary" data-act="coStart" data-id="' + p.id + '">' + ic('check') + 'Start close-out</button></div>' : '') + '</div></div></div>';
    return h + list.map(function (x) {
      var c = x.c, i = x.i, d = coDue(c), done = coDone(c) === CO_ITEMS.length;
      return '<div class="card" style="margin-bottom:16px"><div class="card-h"><h3>' + esc(c.stage) + '</h3>&nbsp;' + badge(coStatus(c)) + '<div class="spacer"></div><span class="small muted">' + coDone(c) + ' of ' + CO_ITEMS.length + ' items</span></div><div class="card-b"><div class="grid g2">' +
        '<div><dl class="kv"><dt>Payment date</dt><dd>' + (c.paid ? date(c.paid) : '-') + '</dd><dt>Acknowledgment due</dt><dd>' + (d.ack ? date(d.ack) : '-') + ' <span class="small muted">(7 working days, Fri and Sat off)</span></dd><dt>Delivered</dt><dd>' + date(c.delivered) + '</dd><dt>Feedback + PCR due</dt><dd>' + date(d.fb) + ' <span class="small muted">(14 days after delivery)</span></dd>' + (c.reg ? '<dt>Register</dt><dd><button class="btn sm" data-act="openReg" data-id="' + c.reg + '">' + c.reg + '</button></dd>' : '') + (c.submitted ? '<dt>Sent to HQ</dt><dd>' + date(c.submitted) + '</dd>' : '') + '</dl></div>' +
        '<div><div class="section-t" style="margin-top:0">Feedback pack</div>' + CO_ITEMS.map(function (k) { return '<label class="row chkline" style="padding:7px 0;border-bottom:1px solid var(--line)"><input type="checkbox" class="chk" data-chg="coItem" data-i="' + i + '" data-k="' + k[0] + '" ' + (c.items[k[0]] ? 'checked' : '') + (c.submitted || !ed ? ' disabled' : '') + '> ' + k[1] + '</label>'; }).join('') + '</div></div>' +
        (c.submitted || !ed ? '' : '<div class="row wrap" style="margin-top:14px"><button class="btn sm" data-act="toast" data-msg="Upload files for the feedback pack (demo)">' + ic('camera') + 'Upload files</button><div class="spacer"></div><button class="btn primary" data-act="coSubmit" data-i="' + i + '" ' + (done ? '' : 'disabled title="Tick all six items first"') + '>' + ic('mega') + 'Send pack to HQ</button></div>') +
        '</div></div>';
    }).join('');
  }
  function coSummary(p) {
    var l = coOf(p.id);
    if (!l.length) return '<p class="muted" style="margin:0">Close-out starts when the project is completed.</p><div class="section-t">Due date (calculated)</div><dl class="kv"><dt>Feedback report + PCR</dt><dd>' + date(addDays(p.end, 14)) + '</dd></dl>';
    return l.map(function (x) { var c = x.c; return '<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><div style="flex:1"><b>' + esc(c.stage) + '</b><div class="small muted">' + coDone(c) + ' of ' + CO_ITEMS.length + ' items in · ' + (c.submitted ? 'sent ' + date(c.submitted) : 'due ' + date(coNext(c)[1])) + '</div></div>' + badge(coStatus(c)) + '</div>'; }).join('') +
      '<button class="btn sm" style="margin-top:10px" data-act="prjTab" data-tab="closeout">' + ic('check') + 'Open Close-out</button>';
  }

  // ---------- Numbering & print templates ----------
  PAGES.numbering = function () {
    var y = today().slice(0, 4);
    var rows = [
      ['Official letter', 'TDF-{DEPT}-{YYYYMMDD}-{nnn}', regRef('Official', 'BCO', today()), 'One running number for all departments, per year. Multipurpose Center letters use MPC'],
      ['Finance document', 'BD-{DEPT}-{YYYYMMDD}-{nnn}', regRef('Finance', 'WFD', today()), 'Per department, per year'],
      ['Requisition', 'REQ-{YYYY}-{nnnn}', nextId('REQ-' + y + '-', S.requisitions, 'id', 4), 'Per year'],
      ['Advance request', 'ADV-{YYYY}-{nnn}', nextId('ADV-' + y + '-', S.advances, 'id', 3), 'Per year'],
      ['Cash receipt (Form 250)', 'F250-{YYYY}-{nnnn}', nextId('F250-' + y + '-', S.receipts, 'id', 4), 'Per year'],
      ['Project', 'PRJ-{YYYY}-{nnn}', nextId('PRJ-' + y + '-', S.projects, 'id', 3), 'Per year'],
      ['Project PPF', '{project no.}-PPF', nextId('PRJ-' + y + '-', S.projects, 'id', 3) + '-PPF', 'One per project']
    ];
    var h = head('Numbering & Print Templates', 'Every reference number is issued by the system. Nobody types one by hand, and a number is never reused.', '');
    h += '<div class="card">' + table([{ t: 'Document', v: function (r) { return '<b>' + r[0] + '</b>'; } }, { t: 'Format', cls: 'num', v: function (r) { return '<code>' + r[1] + '</code>'; } }, { t: 'Next number', cls: 'num', v: function (r) { return '<b>' + r[2] + '</b>'; } }, { t: 'Serial resets', v: function (r) { return r[3]; } }], rows) + '</div>';
    h += '<p class="small muted">The TDF- and BD- prefixes and the reset rule follow the client\'s reference sheets and are waiting for TDV\'s confirmation.</p>';
    h += '<div class="card" style="margin-top:16px"><div class="card-h"><h3>Print templates</h3></div>' + table([
      { t: 'Template', v: function (r) { return '<b>' + r[0] + '</b><div class="small muted">' + r[1] + '</div>'; } },
      { t: '', cls: 'right', v: function (r) { return r[2]; } }
    ], [
      ['Requisition letter', 'Letterhead, item table, 3 or 4 signature boxes by form type', '<button class="btn sm" data-act="printReq" data-id="REQ-2026-0041">' + ic('eye') + 'Preview</button>'],
      ['Form 250 Gider (Ödeme) Makbuzu', 'Turkish / English, Turkish number format, amount in words', '<button class="btn sm" data-act="printReceipt" data-id="F250-2026-0112">' + ic('eye') + 'Preview</button>'],
      ['Advance request letter', 'To HQ Ankara, expense lines, Finance and the Country Director signatures', '<button class="btn sm" data-act="printAdv" data-id="ADV-2026-011">' + ic('eye') + 'Preview</button>'],
      ['Project PPF (Form V3)', 'Built from the project, exported as PDF when the project is completed', '<button class="btn sm" data-act="openPPF" data-id="PRJ-2026-120">' + ic('eye') + 'Preview</button>']
    ]) + '</div>';
    return h;
  };

  // ---------- Actions ----------
  ACT.openAdv = function (el) { openAdv(el.dataset.id || el.dataset.i); };
  ACT.printAdv = function (el) { var a = byId(S.advances, el.dataset.id); if (a) printView('Advance request · ' + a.id, '<div class="letter">' + advLetter(a) + '</div>'); };
  ACT.newAdv = function () {
    var nm = new Date(today() + 'T00:00:00'); nm.setMonth(nm.getMonth() + 1); var mv = nm.toISOString().slice(0, 7);
    var defs = ['Staff salaries', 'Honorarium (imam / teachers)', 'Office rent and utilities', 'Field transport', 'Programme running costs', 'Other'];
    form('New advance request', 'Regular expenses for one department, for one month or several. Finance and the Country Director approve, then the Country Director sends it to HQ.',
      fieldH('Department', '<select class="select" name="dept">' + opts(S.departments.map(function (d) { return [d.code, d.code + ' - ' + d.name]; }), 'WFD') + '</select>') +
      fieldH('For months (pick one or more)', '<div class="mpick">' + (function () { var m = today().slice(0, 7), out = ''; for (var i = 0; i < 12; i++) { out += '<label class="mchip"><input type="checkbox" name="m_' + m + '"' + (m === mv ? ' checked' : '') + '> ' + mShort(m) + ' ' + m.slice(2, 4) + '</label>'; m = nextM(m); } return out; })() + '</div><div class="small muted" style="margin-top:4px">Write each amount for the whole period; the per-month share is shown on the request.</div>', true) +
      '<div class="full">' + itemRows(6, [{ t: 'Expense', f: function (i) { return '<input class="input sm" name="l' + i + '" value="' + defs[i] + '">'; } }, { t: 'Amount (BDT)', w: '160px', f: function (i) { return '<input class="input sm" type="number" min="0" name="a' + i + '">'; } }]) + '</div>', 'Submit for approval',
      function (v) {
        var lines = []; for (var i = 0; i < 6; i++) if (+v['a' + i]) lines.push([v['l' + i], +v['a' + i]]);
        if (!lines.length) { toast('Enter at least one amount'); return; }
        var months = Object.keys(v).filter(function (k) { return /^m_\d{4}-\d{2}$/.test(k) && v[k]; }).map(function (k) { return k.slice(2); }).sort();
        if (!months.length) { toast('Pick at least one month'); return; }
        var id = nextId('ADV-2026-', S.advances, 'id', 3), aid = nextId('APR-', S.approvals), d = dept(v.dept);
        S.advances.unshift({ id: id, dept: v.dept, month: months[0], months: months, date: today(), lines: lines, apr: aid, reg: '', received: 0, other: 0 });
        S.approvals.unshift({ id: aid, type: 'Advance', adv: id, title: id + ': ' + v.dept + ' regular expenses, ' + monthsLabel(months), project: '-', requester: me().name, amount: lines.reduce(function (s, l) { return s + l[1]; }, 0), date: today(), chain: S.chains.filter(function (c) { return c.name.indexOf('Advance') === 0; })[0].steps.slice(), step: 0, status: 'Pending', budgetLine: (d ? d.name : v.dept) + ' running costs', docs: [], priority: 'Normal' });
        audit('Created advance request', id); save(); location.hash = '#/advances'; render(); toast(id + ' sent to Finance Manager');
      });
  };
  ACT.goCo = function (el) { ui.tab.prj = 'closeout'; location.hash = '#/project/' + el.dataset.p; };
  ACT.coStart = function (el) { var p = project(el.dataset.id); S.closeouts.unshift({ project: p.id, stage: 'Whole project', delivered: p.end, paid: '', items: { ack: false, pcr: false, fin: false, inv: false, media: false, benlist: false } }); hist(p, 'Close-out started'); audit('Started close-out', p.id); save(); render(); toast('Close-out started'); };
  ACT.coSubmit = function (el) {
    var c = S.closeouts[+el.dataset.i], p = project(c.project), dp = projDept(c.project) || 'BCO', ref = regRef('Official', dp, today(), refCode(c.project, dp));
    S.register.unshift({ kind: 'Official', particular: 'Project Completion Report - ' + (p ? p.name : c.project) + ' (' + c.stage + ')', dept: dp, date: today(), ref: ref, about: ['Project', c.project], status: 'Waiting for Headquarter Permission', ext: '', hq: '', link: 'PCR-' + c.project + '.pdf', history: [[today(), 'Submitted'], [today(), 'Waiting for Headquarter Permission']] });
    c.submitted = today(); c.reg = ref; audit('Sent close-out pack', c.project + ' → ' + ref); save(); render(); toast('Pack sent to HQ as ' + ref);
  };
  CHG.cashM = function (el) { ui.filter.cashM = el.value; render(); };
  CHG.advM = function (el) { ui.filter.advM = el.value; render(); };
  CHG.coItem = function (el) { var c = S.closeouts[+el.dataset.i]; c.items[el.dataset.k] = el.checked; save(); render(); };
  CHG.holder = function (el) { var old = S.people[el.dataset.role]; S.people[el.dataset.role] = el.value; audit('Changed role holder', el.dataset.role + ': ' + old + ' → ' + el.value); save(); render(); toast(el.dataset.role + ' is now ' + el.value + '. Chains did not change.'); };

  // ---------- Events ----------
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    var dd = document.getElementById('dd');
    if (dd && !e.target.closest('#dd') && (!el || ['usermenu', 'notif'].indexOf(el.dataset.act) < 0)) { dd.remove(); }
    if (!el) return;
    var a = el.dataset.act;
    if (a === 'filter' || a === 'filterInput' || a === 'perm') return;
    if (el.tagName === 'A' && a !== 'procStage') return;
    e.preventDefault();
    if (dd && a !== 'usermenu' && a !== 'notif') dd.remove();
    if (ACT[a]) ACT[a](el, e);
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset.act === 'filter') { ui.filter[el.dataset.k] = el.value; render(); }
    if (el.dataset.act === 'perm') ACT.perm(el);
  });
  var tmr;
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset.act === 'filterInput') {
      ui.filter[el.dataset.k] = el.value; clearTimeout(tmr);
      tmr = setTimeout(function () { var pos = el.selectionStart; render(); var n = document.querySelector('[data-k="' + el.dataset.k + '"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 250);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeOverlay();
    if (e.key === 'Enter' && e.target.id === 'gsearch') { var v = e.target.value.trim(); if (v) location.hash = '#/search?q=' + encodeURIComponent(v); }
  });
  // Top bar panels of design version 3 close on a click elsewhere or Escape
  function m3Close() { document.querySelectorAll('.m3.open').forEach(function (m) { m.classList.remove('open'); m.firstChild.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.m3')) m3Close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') m3Close(); });
  // Menu search in the sidebar: shows only the matching pages, Enter opens the first one
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'navq') return;
    var v = e.target.value.trim().toLowerCase(), nav = document.querySelector('.nav'); nav.classList.toggle('nq', !!v);
    nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('miss', !!v && a.textContent.toLowerCase().indexOf(v) < 0); });
    nav.querySelectorAll('.mod').forEach(function (m) { m.classList.toggle('miss', !!v && !m.querySelector('a:not(.miss)')); });
  });
  document.addEventListener('keydown', function (e) {
    var n = document.getElementById('navq'); if (!n) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); n.focus(); }
    else if (e.key === 'Enter' && e.target === n && n.value.trim()) { var a = document.querySelector('.nav a:not(.miss)'); if (a) location.hash = a.getAttribute('href'); }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'mform') return;
    e.preventDefault(); var miss = pkMissing(e.target); if (miss) { pkFlag(miss); return; } var v = formVals(), cb = formCb; closeOverlay(); if (cb) cb(v);
  });
  window.addEventListener('hashchange', render);
  render();
})();
