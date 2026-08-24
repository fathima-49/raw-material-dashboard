export const companyName = "Acme Pharmaceuticals";
export const dashboardDate = "18 May 2026";
export const alertCount = 5;

export const navItems = [
  { label: "Dashboard", icon: "LayoutDashboard" },
  { label: "Raw Materials", icon: "FlaskConical", active: true },
  { label: "Packaging Materials", icon: "Package" },
  { label: "Finished Goods", icon: "Boxes" },
  { label: "Material Inventory", icon: "ListTree", dropdown: true },
  { label: "Material Orders", icon: "ClipboardCheck" },
  { label: "Production", icon: "Factory" },
  { label: "Consumption", icon: "Activity" },
  { label: "Deliveries", icon: "Truck" },
  { label: "Rejections", icon: "XCircle" },
  { label: "Reports", icon: "FileBarChart2" },
  { label: "Analytics", icon: "BarChart3" },
  { label: "Alerts", icon: "Bell" },
  { label: "Settings", icon: "Settings" },
];

export const healthScore = 81;

// Row 1 — hero KPI cards with sparkline + colored % change
export const heroKpis = [
  {
    id: 1,
    label: "Total Raw Materials Inventory Value",
    value: "Tk 82.45 Cr",
    change: "7.12%",
    changeColor: "green",
    icon: "Coins",
    iconColor: "blue",
    spark: [12, 18, 14, 22, 19, 27, 24, 30],
    sparkColor: "#2563eb",
  },
  {
    id: 2,
    label: "Low Stock Raw Materials Value",
    value: "Tk 12.30 Cr",
    change: "15.24%",
    changeColor: "red",
    icon: "AlertTriangle",
    iconColor: "orange",
    spark: [8, 10, 9, 14, 12, 18, 16, 21],
    sparkColor: "#d9720f",
  },
  {
    id: 3,
    label: "Stockout Raw Materials Value",
    value: "Tk 3.75 Cr",
    change: "8.35%",
    changeColor: "red",
    icon: "XCircle",
    iconColor: "red",
    spark: [4, 6, 5, 8, 6, 9, 7, 10],
    sparkColor: "#d94f4f",
  },
  {
    id: 4,
    label: "Avg. Monthly Consumption",
    value: "Tk 28.60 Cr",
    change: "6.45%",
    changeColor: "green",
    icon: "TrendingUp",
    iconColor: "green",
    spark: [16, 19, 17, 22, 20, 25, 23, 27],
    sparkColor: "#2f8f5b",
  },
];

// Row 2 — 6 simple stat cards
export const statRow2 = [
  { id: 1, label: "Current Material Stock", value: "Tk 67.25 Cr", icon: "FlaskConical", iconColor: "purple" },
  { id: 2, label: "Material used in Production", value: "Tk 24.80 Cr", icon: "Factory", iconColor: "teal" },
  { id: 3, label: "Material used for R & D", value: "Tk 2.35 Cr", icon: "Atom", iconColor: "blue" },
  { id: 4, label: "Rejection Material", value: "Tk 1.65 Cr", icon: "Trash2", iconColor: "red" },
  { id: 5, label: "Material expired within Six month", value: "Tk 3.20 Cr", icon: "CalendarX2", iconColor: "purple" },
  { id: 6, label: "Material waiting for QA Test", value: "Tk 2.45 Cr", icon: "SearchCheck", iconColor: "orange" },
];

// Row 3 — 5 simple stat cards
export const statRow3 = [
  { id: 1, label: "Material Stock below safety level", value: "Tk 5.80 Cr", icon: "ShieldCheck", iconColor: "green" },
  { id: 2, label: "Material Received in quarantine", value: "Tk 4.10 Cr", icon: "PackageSearch", iconColor: "blue" },
  { id: 3, label: "Loan given to other company/Project", value: "Tk 1.75 Cr", icon: "Handshake", iconColor: "purple" },
  { id: 4, label: "PO/LC created but material not yet received", value: "Tk 7.90 Cr", icon: "FileClock", iconColor: "orange" },
  { id: 5, label: "Material issue for toll manufacture", value: "Tk 6.50 Cr", icon: "Truck", iconColor: "teal" },
];

// Top Raw Materials by Inventory Value — table
export const materialsTable = [
  { code: "RM-1001", name: "Paracetamol API", unit: "KG", stock: "12,450", value: "Tk 12.45 Cr", status: "Normal", days: 85 },
  { code: "RM-1002", name: "Ibuprofen API", unit: "KG", stock: "10,750", value: "Tk 10.75 Cr", status: "Low Stock", days: 25 },
  { code: "RM-1003", name: "Amoxicillin Trihydrate", unit: "KG", stock: "8,900", value: "Tk 8.90 Cr", status: "Normal", days: 62 },
  { code: "RM-1004", name: "Lactose Monohydrate", unit: "KG", stock: "6,200", value: "Tk 6.20 Cr", status: "Low Stock", days: 18 },
  { code: "RM-1005", name: "Microcrystalline Cellulose", unit: "KG", stock: "5,800", value: "Tk 5.80 Cr", status: "Normal", days: 75 },
  { code: "RM-1006", name: "Sodium Starch Glycolate", unit: "KG", stock: "4,350", value: "Tk 4.35 Cr", status: "Normal", days: 70 },
  { code: "RM-1007", name: "Magnesium Stearate", unit: "KG", stock: "3,400", value: "Tk 3.40 Cr", status: "Low Stock", days: 20 },
  { code: "RM-1008", name: "Vitamin C", unit: "KG", stock: "2,150", value: "Tk 2.15 Cr", status: "Stockout", days: 0 },
];
export const materialsTableTotalEntries = 32;

// Raw Materials Inventory Value Trend (Last 6 Months)
export const trendData = [
  { month: "Dec 2025", value: 48 },
  { month: "Jan 2026", value: 55 },
  { month: "Feb 2026", value: 52 },
  { month: "Mar 2026", value: 68 },
  { month: "Apr 2026", value: 74 },
  { month: "May 2026", value: 82.45 },
];

// Raw Materials Value by Category — donut
export const categoryData = [
  { name: "APIs", value: "Tk 38.20 Cr", pct: 46.3, color: "#2563eb" },
  { name: "Excipients", value: "Tk 22.10 Cr", pct: 26.8, color: "#16a34a" },
  { name: "Solvents", value: "Tk 10.35 Cr", pct: 12.5, color: "#d9720f" },
  { name: "Packing Components", value: "Tk 7.30 Cr", pct: 8.9, color: "#f2c14e" },
  { name: "Others", value: "Tk 4.50 Cr", pct: 5.5, color: "#7a4fc9" },
];
export const categoryTotal = { value: "Tk 82.45 Cr", pct: 100 };

// Raw Materials Alerts
export const alertsData = [
  { id: 1, title: "3 Materials are out of stock", subtitle: "Immediate action required", type: "red", icon: "XCircle" },
  { id: 2, title: "7 Materials are low in stock", subtitle: "Reorder recommended", type: "orange", icon: "AlertTriangle" },
  { id: 3, title: "4 Materials in quarantine", subtitle: "Quality hold", type: "blue", icon: "PackageSearch" },
  { id: 4, title: "5 Materials expiring within 6 months", subtitle: "Check and plan usage", type: "purple", icon: "CalendarClock" },
];