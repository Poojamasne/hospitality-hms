import React from 'react';
import { Activity, ArrowUpRight, Edit3, Eye, Plus, Trash2 } from 'lucide-react';
import { appointments, patients } from '../../data/mockData';
import { Status } from '../shared/Status';

export const configs = {
  OPD: ['OPD operations', '24', '08 waiting', '13 completed', '02 cancelled', appointments],
  IPD: ['Current admissions', '32', '05 today', '03 discharges', '18 beds available', patients.slice(0, 4).map((p, i) => [`IPD-10${i + 4}`, p[0], p[1], p[7], 'General Ward', `G-0${i + 1}`, '24 Aug 2026', 'Self', 'Admitted'])],
  OT: ['OT rooms', '04', '05 surgeries', '03 completed', '01 emergency', [['OT-01', 'Amit Deshmukh', 'Knee replacement', 'Dr. Jadhav', '28 Aug', '11:00 AM', 'Scheduled'], ['OT-02', 'Rajesh Patil', 'Angiography', 'Dr. Mehta', '28 Aug', '02:30 PM', 'In Preparation']]],
  ICU: ['Total ICU beds', '10', '07 occupied', '03 available', '02 critical', patients.slice(4, 8).map((p, i) => [`ICU-0${i + 1}`, p[1], p[2], p[6], 'Dr. Mehta', `${95 - i}%`, 'Stable'])],
  'Government Schemes': ['Total scheme patients', '18', '04 pending', '11 approved', '03 claims', patients.slice(1, 6).map((p, i) => [p[1], p[0], i % 2 ? 'MJPJAY' : 'PMJAY', 'Cardiac package', `AUTH-28${i}1`, `₹${(32 + i * 8)},000`, i % 2 ? 'Approved' : 'Pending Approval'])],
  'Mediclaim / Cashless': ['Total insurance patients', '26', '06 pending', '14 approved', '03 claims', patients.slice(2, 8).map((p, i) => [`CLM-240${i + 11}`, p[1], 'MediAssist', 'Paramount TPA', `POL-88${i}42`, '₹48,000', i % 2 ? 'Approved' : 'Verification Pending'])],
  Billing: ["Today's collection", '₹2.84L', '₹1.20L OPD', '₹1.64L IPD', '₹76K pending', [['BL-26081', 'Rajesh Patil', 'UH-24081', 'IPD', '₹42,500', '₹20,000', '₹22,500', 'Cashless', 'Pending'], ['BL-26082', 'Pooja More', 'UH-24084', 'OPD', '₹1,850', '₹1,850', '₹0', 'UPI', 'Paid']]],
  'ABDM Readiness': ['ABHA readiness', '86%', 'Consent workflow', 'Health records', 'Facility profile', [['ABDM-01', 'ABHA field enabled', 'Patient identity', 'Ready', 'Configured'], ['ABDM-02', 'Consent capture', 'Digital records', 'Ready', 'Configured']]],
  Payroll: ['Monthly payroll', '₹8.42L', '42 employees', '03 pending', '28 Aug cycle', [['PAY-08', 'August payroll', 'All departments', '₹8,42,000', 'Processing'], ['ATT-08', 'Attendance register', 'August 2026', '42 employees', 'Ready']]],
  'Doctors & Staff': ['Clinical team', '42', '18 doctors', '24 nursing staff', '03 on leave', [['DR-001', 'Dr. Amol Mehta', 'Cardiology', 'OPD Mon-Sat', 'Available'], ['DR-002', 'Dr. Priya Shah', 'Gynaecology', 'OPD Tue-Sun', 'Available']]],
  Reports: ['Reports ready', '12', '04 patient', '04 financial', '04 operations', [['Daily collection', 'Financial', '28 Aug 2026', '₹2.84L', 'Ready'], ['Bed occupancy', 'Operations', '28 Aug 2026', '64%', 'Ready']]],
  'Users & Roles': ['Active users', '18', '12 online', '06 roles', '02 pending invites', [['Admin User', 'admin@unityhospital.com', 'Hospital Admin', 'Active'], ['Dr. Amol Mehta', 'mehta@unityhospital.com', 'Doctor', 'Active']]],
  'Hospital Administration': ['Administration', '09', 'Hospital profile', '14 departments', '50 beds configured', [['Hospital Profile', 'Unity Hospital & ICU', 'Neral (E), Karjat', 'Configured'], ['Departments', 'OPD, IPD, ICU, OT', '14 services', 'Configured']]]
};

const schemas = {
  OPD: ['Token', 'Patient', 'Doctor', 'Department', 'Appointment time'],
  IPD: ['IPD No.', 'UHID', 'Patient', 'Doctor', 'Ward', 'Bed', 'Admission date', 'Payment type'],
  OT: ['OT', 'Patient', 'Surgery', 'Surgeon', 'Date', 'Start time'],
  ICU: ['Bed', 'Patient', 'Age', 'Diagnosis', 'Doctor', 'SpO2'],
  'Government Schemes': ['Patient', 'UHID', 'Scheme', 'Package', 'Authorization no.', 'Amount'],
  'Mediclaim / Cashless': ['Claim ID', 'Patient', 'Insurance company', 'TPA', 'Policy no.', 'Amount'],
  Billing: ['Bill no.', 'Patient', 'UHID', 'Bill type', 'Amount', 'Paid', 'Pending', 'Payment mode'],
  'ABDM Readiness': ['Reference', 'Capability', 'Record type', 'Readiness'],
  Payroll: ['Reference', 'Payroll item', 'Department / period', 'Amount'],
  'Doctors & Staff': ['Reference', 'Name', 'Department', 'Schedule / contact'],
  Reports: ['Report', 'Category', 'Generated on', 'Value'],
  'Users & Roles': ['Name', 'Email', 'Role'],
  'Hospital Administration': ['Area', 'Configuration', 'Location / scope']
};

const detailColumns = (active) => [...(schemas[active] || ['Reference', 'Patient / item', 'Detail', 'Date / category', 'Amount']), 'Status'];

export function ModuleView({ active, rows, onAction, onOpen, onView, onEdit, onDelete }) {
  const c = configs[active] || configs.OPD; const data = rows || c[5]; const columns = detailColumns(active);
  return <><section className="kpi-grid compact">{c.slice(1, 5).map((value, i) => <div className="kpi-card small" key={i}><div className={`kpi-icon ${['teal', 'blue', 'gold', 'red'][i]}`}><Activity size={18} /></div><div className="kpi-label">{i === 0 ? c[0] : ['Waiting / pending', 'Completed / approved', 'Attention needed'][i - 1] || 'Today'}</div><div className="kpi-value">{value}</div><div className="kpi-trend">View details <ArrowUpRight size={13} /></div></div>)}</section><section className="panel table-panel"><div className="table-toolbar"><div><h3>{active} workspace</h3><p>Sample operational records for your client walkthrough.</p></div><button className="primary-btn" onClick={() => onOpen(active === 'OPD' ? 'appointment' : active.toLowerCase())}><Plus size={17} /> {active === 'OPD' ? 'New Appointment' : `Add ${active === 'Billing' ? 'Bill' : 'Record'}`}</button></div><div className="table-scroll"><table><thead><tr>{columns.map((header) => <th key={header}>{header}</th>)}<th>ACTIONS</th></tr></thead><tbody>{data.map((row, index) => <tr key={index}>{row.slice(0, -1).map((cell, cellIndex) => <td key={cellIndex}>{cellIndex === 0 ? <b>{cell}</b> : cell}</td>)}<td><Status value={row[row.length - 1]} /></td><td className="action-cell"><button className="row-action" title="View details" onClick={() => onView(row, columns)}><Eye size={16} /></button><button className="row-action" title="Edit record" onClick={() => onEdit(row, index)}><Edit3 size={15} /></button><button className="row-action danger-action" title="Delete record" onClick={() => onDelete(index)}><Trash2 size={15} /></button></td></tr>)}</tbody></table></div></section></>;
}
