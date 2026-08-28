export const metrics = [
  {
    label: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up" as const,
  },
  {
    label: "Active Users",
    value: "2,350",
    change: "+15.3%",
    trend: "up" as const,
  },
  {
    label: "New Signups",
    value: "573",
    change: "+8.2%",
    trend: "up" as const,
  },
  {
    label: "Conversion Rate",
    value: "3.24%",
    change: "+2.4%",
    trend: "up" as const,
  },
];

export const revenueData = [
  { month: "Jan", revenue: 18400 },
  { month: "Feb", revenue: 21200 },
  { month: "Mar", revenue: 19800 },
  { month: "Apr", revenue: 25600 },
  { month: "May", revenue: 28900 },
  { month: "Jun", revenue: 31200 },
  { month: "Jul", revenue: 29800 },
  { month: "Aug", revenue: 34500 },
  { month: "Sep", revenue: 38100 },
  { month: "Oct", revenue: 41300 },
  { month: "Nov", revenue: 43800 },
  { month: "Dec", revenue: 45231 },
];

export type Transaction = {
  id: string;
  customer: string;
  email: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
  date: string;
  initials: string;
};

export const transactions: Transaction[] = [
  {
    id: "TXN-8821",
    customer: "Ava Thompson",
    email: "ava.thompson@brightflow.io",
    amount: "$1,240.00",
    status: "Paid",
    date: "Aug 24, 2026",
    initials: "AT",
  },
  {
    id: "TXN-8820",
    customer: "Marcus Lee",
    email: "marcus@loopstack.dev",
    amount: "$89.00",
    status: "Paid",
    date: "Aug 23, 2026",
    initials: "ML",
  },
  {
    id: "TXN-8819",
    customer: "Priya Nair",
    email: "priya.nair@vectorlabs.com",
    amount: "$430.50",
    status: "Pending",
    date: "Aug 23, 2026",
    initials: "PN",
  },
  {
    id: "TXN-8818",
    customer: "Diego Ramirez",
    email: "diego@northpeak.co",
    amount: "$2,100.00",
    status: "Paid",
    date: "Aug 22, 2026",
    initials: "DR",
  },
  {
    id: "TXN-8817",
    customer: "Sofia Chen",
    email: "sofia.chen@driftly.app",
    amount: "$59.00",
    status: "Failed",
    date: "Aug 21, 2026",
    initials: "SC",
  },
];

export type User = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Member" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  joined: string;
  initials: string;
};

export const users: User[] = [
  { id: "USR-001", name: "Ava Thompson", email: "ava.thompson@brightflow.io", role: "Admin", status: "Active", joined: "Jan 12, 2025", initials: "AT" },
  { id: "USR-002", name: "Marcus Lee", email: "marcus@loopstack.dev", role: "Member", status: "Active", joined: "Mar 3, 2025", initials: "ML" },
  { id: "USR-003", name: "Priya Nair", email: "priya.nair@vectorlabs.com", role: "Member", status: "Invited", joined: "Aug 20, 2026", initials: "PN" },
  { id: "USR-004", name: "Diego Ramirez", email: "diego@northpeak.co", role: "Viewer", status: "Active", joined: "Nov 8, 2025", initials: "DR" },
  { id: "USR-005", name: "Sofia Chen", email: "sofia.chen@driftly.app", role: "Member", status: "Suspended", joined: "Jun 15, 2025", initials: "SC" },
  { id: "USR-006", name: "Noah Whitfield", email: "noah@brightflow.io", role: "Viewer", status: "Active", joined: "Feb 27, 2026", initials: "NW" },
];
