import { Activity, BedDouble, CalendarDays, CreditCard, FileBarChart, FlaskConical, HeartPulse, LayoutDashboard, Settings, ShieldCheck, Stethoscope, Users, WalletCards, Waypoints } from 'lucide-react';
export const navItems = [
  ['Dashboard', LayoutDashboard], ['Patients', Users], ['OPD', CalendarDays], ['IPD', BedDouble], ['OT', Activity], ['ICU', HeartPulse],
  ['Government Schemes', ShieldCheck], ['Mediclaim / Cashless', CreditCard], ['Billing', WalletCards], ['ABDM Readiness', Waypoints], ['Payroll', WalletCards],
  ['Doctors & Staff', Stethoscope], ['Reports', FileBarChart], ['Users & Roles', Users], ['Hospital Administration', Settings]
];
export const patients = [
  ['UH-24081', 'Rajesh Patil', '58', 'Male', '98765 12034', 'IPD', 'Cardiology', 'Dr. Mehta', 'Admitted'], ['UH-24082', 'Sneha Sharma', '34', 'Female', '98220 44771', 'OPD', 'General Medicine', 'Dr. Kulkarni', 'Waiting'],
  ['UH-24083', 'Amit Deshmukh', '46', 'Male', '97654 33109', 'Insurance', 'Orthopaedics', 'Dr. Jadhav', 'Active'], ['UH-24084', 'Pooja More', '29', 'Female', '98901 22456', 'OPD', 'Gynaecology', 'Dr. Shah', 'Completed'],
  ['UH-24085', 'Rahul Jadhav', '67', 'Male', '98111 90213', 'ICU', 'Critical Care', 'Dr. Mehta', 'Critical'], ['UH-24086', 'Neha Kulkarni', '41', 'Female', '99210 74321', 'Scheme', 'General Medicine', 'Dr. Patil', 'Approved'],
  ['UH-24087', 'Suresh Pawar', '52', 'Male', '98602 88342', 'Emergency', 'Emergency', 'Dr. Shah', 'Under care'], ['UH-24088', 'Kavita Shinde', '38', 'Female', '97900 66128', 'OPD', 'Dermatology', 'Dr. Rao', 'Waiting']
];
export const appointments = [['01', 'Sneha Sharma', 'Dr. Kulkarni', 'General Medicine', '09:30 AM', 'Waiting'], ['02', 'Kavita Shinde', 'Dr. Rao', 'Dermatology', '10:00 AM', 'In Consultation'], ['03', 'Pooja More', 'Dr. Shah', 'Gynaecology', '10:30 AM', 'Completed'], ['04', 'Amit Deshmukh', 'Dr. Jadhav', 'Orthopaedics', '11:00 AM', 'Waiting']];
export const activities = [['09:42 AM', 'Rajesh Patil', 'IPD', 'Vitals updated by Nurse Anita', 'Completed'], ['09:30 AM', 'Sneha Sharma', 'OPD', 'Appointment check-in', 'In progress'], ['09:12 AM', 'Amit Deshmukh', 'Insurance', 'Cashless approval received', 'Approved'], ['08:55 AM', 'Rahul Jadhav', 'ICU', 'Bed ICU-02 occupied', 'Critical'], ['08:40 AM', 'Pooja More', 'Billing', 'OPD bill settled', 'Completed']];
