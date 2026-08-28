import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Ambulance, Bell, CheckCircle2, ChevronDown, HeartPulse, LogOut, Menu, Search } from 'lucide-react';
import './styles.css';
import { navItems, patients } from './data/mockData';
import { Login } from './components/auth/Login';
import { Dashboard } from './components/dashboard/Dashboard';
import { Patients } from './components/patients/Patients';
import { configs, ModuleView } from './components/modules/ModuleView';
import { Modal } from './components/shared/Modal';

export function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState('Dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const [modal, setModal] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(['New OPD appointment for Sneha Sharma', 'Cashless approval received for Amit Deshmukh', 'Low pharmacy stock: Ceftriaxone 1g']);
  const [patientRows, setPatientRows] = useState(patients);
  const [moduleRows, setModuleRows] = useState(() => Object.fromEntries(Object.entries(configs).map(([name, config]) => [name, config[5]])));
  const showToast = (message) => { setToast(message); window.setTimeout(() => setToast(''), 3000); };
  const saveRecord = ({ values, editingIndex }) => { if (modal?.type === 'date-range') { setModal(null); showToast(`Date range applied: ${values[0]} to ${values[1]}`); return; } if (modal?.module === 'Patients') { const nextPatient = [`UH-240${patientRows.length + 81}`, values[0], '0', 'Not specified', values[2], values[3], 'Registration', 'Pending assignment', 'Registered']; setPatientRows((records) => editingIndex === undefined ? [...records, nextPatient] : records.map((row, index) => index === editingIndex ? nextPatient : row)); setModal(null); showToast(editingIndex === undefined ? 'Patient registered successfully.' : 'Patient updated successfully.'); return; } const key = modal?.module || active; const current = moduleRows[key] || []; const nextRow = values.length ? values : ['NEW-001', 'New demo record', 'Saved record', '28 Aug 2026', '₹0', 'Saved']; setModuleRows((records) => ({ ...records, [key]: editingIndex === undefined ? [...current, nextRow] : current.map((row, index) => index === editingIndex ? nextRow : row) })); setModal(null); showToast(editingIndex === undefined ? 'Record added successfully.' : 'Record updated successfully.'); };
  const deleteRecord = (module, index) => { if (!window.confirm('Delete this demo record?')) return; setModuleRows((records) => ({ ...records, [module]: records[module].filter((_, rowIndex) => rowIndex !== index) })); showToast('Record deleted successfully.'); };
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  const currentDate = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
  const filteredPatients = patientRows.filter((row) => row.join(' ').toLowerCase().includes(search.toLowerCase()));
  return <div className="app-shell">
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand"><div className="brand-mark"><HeartPulse size={22} /></div><div className="brand-copy"><strong>UNITY</strong><span>HOSPITAL & ICU</span></div></div>
      <div className="nav-label">WORKSPACE</div><nav>{navItems.map(([label, Icon]) => <button key={label} className={active === label ? 'nav-item active' : 'nav-item'} onClick={() => setActive(label)} title={collapsed ? label : ''}><Icon size={18} /><span>{label}</span>{['OPD', 'ICU'].includes(label) && !collapsed && <i className="nav-dot" />}</button>)}</nav>
      <div className="sidebar-bottom"><div className="support-box"><div className="support-icon"><Ambulance size={18} /></div><div><b>24x7 Emergency</b><span>Call +91 220 276 2211</span></div></div><button className="nav-item" onClick={() => setLoggedIn(false)}><LogOut size={18} /><span>Logout</span></button></div>
    </aside>
    <main className="main-content"><header className="topbar"><button className="icon-btn menu-btn" onClick={() => setCollapsed(!collapsed)}><Menu size={20} /></button><div className="breadcrumb"><span>Unity Hospital & ICU</span><b>/</b><strong>{active}</strong></div><div className="top-actions"><div className="global-search"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients, UHID, bills..." /></div><div className="notification-wrap"><button className="icon-btn notification" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><Bell size={19} />{notifications.length > 0 && <i />}</button>{notificationsOpen && <div className="notification-menu"><div className="notification-head"><b>Notifications</b><button onClick={() => setNotifications([])}>Mark all read</button></div>{notifications.length ? notifications.map((item) => <button className="notification-item" key={item} onClick={() => { setNotificationsOpen(false); showToast(item); }}><span className="notification-dot" />{item}</button>) : <div className="empty-notifications">You're all caught up.</div>}</div>}</div><div className="profile"><div className="avatar">AK</div><div><b>Admin User</b><span>Hospital Admin</span></div><ChevronDown size={16} /></div></div></header>
      <div className="page-content"><div className="page-heading"><div><div className="eyebrow">{currentDate} <span className="live"><i /> Live overview</span></div><h1>{active === 'Dashboard' ? 'Hospital Dashboard' : active}</h1><p>{active === 'Dashboard' ? 'A clear view of everything happening across Unity Hospital today.' : `Manage ${active.toLowerCase()} operations and keep your care teams moving.`}</p></div>{active === 'Patients' && <button className="primary-btn" onClick={() => setModal({ type: 'patient', module: 'Patients' })}>Register New Patient</button>}{active === 'OPD' && <button className="primary-btn" onClick={() => setModal({ type: 'appointment', module: 'OPD' })}>New Appointment</button>}</div>
        {active === 'Dashboard' ? <Dashboard onAction={showToast} /> : active === 'Patients' ? <Patients rows={filteredPatients} onDateRange={() => setModal({ type: 'date-range' })} onOverflow={() => showToast('Patient table options opened')} onView={(row) => setModal({ type: 'detail', title: 'Patient profile', row, columns: ['UHID', 'Patient name', 'Age', 'Gender', 'Mobile', 'Patient type', 'Department', 'Doctor', 'Status'] })} onEdit={(row, index) => setModal({ type: 'patient', module: 'Patients', editingIndex: index, row })} onDelete={(index) => { if (window.confirm('Delete this demo patient?')) { setPatientRows((records) => records.filter((_, rowIndex) => rowIndex !== index)); showToast('Patient deleted successfully.'); } }} /> : <ModuleView active={active} rows={moduleRows[active]} onAction={showToast} onOpen={(type) => setModal({ type, module: active })} onView={(row, columns) => setModal({ type: 'detail', title: `${active} details`, row, columns })} onEdit={(row, index) => setModal({ type: active.toLowerCase(), module: active, editingIndex: index, row })} onDelete={(index) => deleteRecord(active, index)} />}
      </div>
    </main><footer className="demo-footer">Demo System · Uses sample data only · Not for production medical use</footer>
    {toast && <div className="toast"><CheckCircle2 size={18} />{toast}</div>}{modal && <Modal {...modal} onClose={() => setModal(null)} onSave={saveRecord} />}
  </div>;
}
createRoot(document.getElementById('root')).render(<App />);
