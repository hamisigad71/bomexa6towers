// Central employee registry for the Bomexa internal portal
// In production, this would come from an API / auth provider.

export type Department = 'Marketing Team' | 'Customer Service' | 'Receptionist' | 'Staff Manager';

export interface Employee {
  id: string;
  name: string;
  department: Department;
  title: string;
  initials: string;
  portalPath: string;
}

export const EMPLOYEES: Employee[] = [
  // Marketing Team
  { id: 'emp-001', name: 'Aisha Mwangi',   department: 'Marketing Team',   title: 'Head of Marketing',        initials: 'AM', portalPath: '/staff/marketing' },
  { id: 'emp-002', name: 'Brian Otieno',   department: 'Marketing Team',   title: 'Social Media Strategist',  initials: 'BO', portalPath: '/staff/marketing' },
  { id: 'emp-003', name: 'Carol Njeri',    department: 'Marketing Team',   title: 'Content Creator',          initials: 'CN', portalPath: '/staff/marketing' },

  // Customer Service
  { id: 'emp-004', name: 'David Mutua',    department: 'Customer Service', title: 'Support Lead',             initials: 'DM', portalPath: '/staff/service' },
  { id: 'emp-005', name: 'Esther Wanjiru', department: 'Customer Service', title: 'Tenant Relations',         initials: 'EW', portalPath: '/staff/service' },
  { id: 'emp-006', name: 'Frank Ochieng',  department: 'Customer Service', title: 'Investor Helpdesk',        initials: 'FO', portalPath: '/staff/service' },

  // Reception
  { id: 'emp-007', name: 'Grace Kamau',    department: 'Receptionist',     title: 'Front Desk Officer',       initials: 'GK', portalPath: '/staff/reception' },
  { id: 'emp-008', name: 'Henry Kipkemoi', department: 'Receptionist',     title: 'Visitor Coordinator',      initials: 'HK', portalPath: '/staff/reception' },

  // Management
  { id: 'emp-009', name: 'Irene Odhiambo', department: 'Staff Manager',   title: 'Operations Manager',       initials: 'IO', portalPath: '/staff' },
];

// Department color map for visual badges
export const DEPT_COLORS: Record<Department, { bg: string; text: string; border: string }> = {
  'Marketing Team':   { bg: 'bg-purple-50',   text: 'text-purple-700',   border: 'border-purple-200' },
  'Customer Service': { bg: 'bg-blue-50',     text: 'text-blue-700',     border: 'border-blue-200'   },
  'Receptionist':     { bg: 'bg-emerald-50',  text: 'text-emerald-700',  border: 'border-emerald-200'},
  'Staff Manager':    { bg: 'bg-orange-50',   text: 'text-[#FF4D17]',    border: 'border-orange-200' },
};

// Helper to get the current logged-in employee from localStorage
export function getCurrentEmployee(): Employee | null {
  try {
    const raw = localStorage.getItem('bomexa_current_employee');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Helper to save the employee on login
export function setCurrentEmployee(employee: Employee): void {
  localStorage.setItem('bomexa_current_employee', JSON.stringify(employee));
}

// Helper to get all collaboration submissions from localStorage
export interface Submission {
  id: number;
  employeeId: string;
  employeeName: string;
  department: Department;
  initials: string;
  text: string;
  time: string;
  timestamp: number;
}

export function getSubmissions(): Submission[] {
  try {
    const raw = localStorage.getItem('bomexa_collab_submissions');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addSubmission(submission: Submission): void {
  const existing = getSubmissions();
  localStorage.setItem('bomexa_collab_submissions', JSON.stringify([submission, ...existing]));
}
