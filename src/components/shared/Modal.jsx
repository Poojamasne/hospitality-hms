import React from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const labels = {
  'date-range': ['Apply date range', 'Table filters', ['From date', 'To date']],
  patient: ['Register new patient', 'Patient registry', ['Patient name', 'Date of birth', 'Mobile number', 'Patient category', 'Address']],
  appointment: ['Book new appointment', 'OPD desk', ['Patient', 'Doctor', 'Department', 'Date & time', 'Consultation type']],
  ipd: ['New IPD admission', 'IPD desk', ['Patient', 'Consultant doctor', 'Ward / room', 'Bed', 'Admission reason']],
  ot: ['Schedule surgery', 'OT desk', ['Patient', 'Surgery / procedure', 'Surgeon', 'OT room', 'Date & time']],
  icu: ['New ICU admission', 'ICU desk', ['Patient', 'ICU bed', 'Consultant doctor', 'Diagnosis', 'Admission date']],
  'government schemes': ['Register scheme case', 'Government scheme desk', ['Patient', 'Scheme name', 'Beneficiary ID', 'Package code', 'Eligibility']],
  'mediclaim / cashless': ['Create cashless case', 'Insurance desk', ['Patient', 'Insurance company', 'TPA', 'Policy number', 'Estimated amount']],
  billing: ['Create hospital bill', 'Billing desk', ['Patient / UHID', 'Bill type', 'Service', 'Amount in INR', 'Payment mode']],
  'abdm readiness': ['Configure ABDM readiness', 'ABDM desk', ['ABHA field', 'Consent workflow', 'Facility ID', 'Record sharing', 'Integration status']],
  payroll: ['Add payroll record', 'Payroll desk', ['Employee', 'Department', 'Salary in INR', 'Attendance', 'Pay cycle']],
  'doctors & staff': ['Add doctor or staff', 'People desk', ['Full name', 'Department', 'Designation', 'Contact', 'Availability']],
  reports: ['Create report request', 'Reports desk', ['Report category', 'From date', 'To date', 'Department', 'Export format']],
  'users & roles': ['Invite user', 'Access desk', ['Name', 'Email', 'Role', 'Department', 'Access status']],
  'hospital administration': ['Update hospital configuration', 'Administration desk', ['Configuration area', 'Value', 'Department', 'Effective date', 'Status']]
};

export function Modal({ type, title, row, columns = [], editingIndex, onClose, onSave }) {
  const detail = type === 'detail';
  const config = labels[type] || labels['hospital administration'];
  const fields = detail ? [] : config[2];
  return <div className="modal-backdrop"><div className="modal"><div className="modal-head"><div><span className="eyebrow">{detail ? 'Record details' : config[1]}</span><h2>{detail ? title : config[0]}</h2></div><button className="icon-btn" onClick={onClose} aria-label="Close dialog"><X size={19} /></button></div>{detail ? <div className="detail-grid">{(row || []).map((value, index) => <div className="detail-item" key={`${value}-${index}`}><span>{columns[index] || `Column ${index + 1}`}</span><b>{value || 'Not provided'}</b></div>)}</div> : <form onSubmit={(e) => { e.preventDefault(); onSave({ values: Array.from(e.currentTarget.querySelectorAll('input')).map((input) => input.value), editingIndex }); }}><div className="form-grid">{fields.map((field, index) => <label key={field}>{field}<input required type={type === 'date-range' || field.toLowerCase().includes('date') ? 'date' : 'text'} defaultValue={row?.[index + 1] || ''} placeholder={`Enter ${field.toLowerCase()}`} /></label>)}</div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn">{editingIndex === undefined ? 'Save record' : 'Update record'} <ArrowUpRight size={16} /></button></div></form>}</div></div>;
}
