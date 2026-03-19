import {
  TrendDirection,
  TransactionStatus,
  UserRole,
} from "@/enums/dashboard";
import type {
  AnalyticsDataPoint,
  DashboardUser,
  InventoryItem,
  SettingsItem,
  SummaryCard,
  TransactionRecord,
} from "@/interfaces";

/* ========================= */
/* 🧠 TYPES */
/* ========================= */

export const summaryCards: SummaryCard[] = [
  {
    title: "Total Users",
    value: "1,245",
    change: "+12.5%",
    trend: TrendDirection.UP,
  },
  {
    title: "Revenue",
    value: "$18,420",
    change: "+8.1%",
    trend: TrendDirection.UP,
  },
  {
    title: "Inventory Items",
    value: "320",
    change: "+21 new",
    trend: TrendDirection.UP,
  },
  {
    title: "Open Bugs",
    value: "04",
    change: "-2 fixed",
    trend: TrendDirection.DOWN,
  },
];

export const analyticsData: AnalyticsDataPoint[] = [
  { name: "Jan", users: 400, revenue: 2400 },
  { name: "Feb", users: 520, revenue: 2800 },
  { name: "Mar", users: 610, revenue: 3200 },
  { name: "Apr", users: 730, revenue: 3900 },
  { name: "May", users: 820, revenue: 4300 },
  { name: "Jun", users: 910, revenue: 4700 },
  { name: "Jul", users: 1020, revenue: 5200 },
];

export const transactionData: TransactionRecord[] = [
  {
    key: "1",
    id: "#TRX-1024",
    user: "Aisha Bello",
    type: "Subscription",
    amount: "$120",
    status: TransactionStatus.COMPLETED,
  },
  {
    key: "2",
    id: "#TRX-1025",
    user: "John Peter",
    type: "Inventory Payment",
    amount: "$540",
    status: TransactionStatus.PENDING,
  },
  {
    key: "3",
    id: "#TRX-1026",
    user: "Mira James",
    type: "Course Purchase",
    amount: "$85",
    status: TransactionStatus.COMPLETED,
  },
  {
    key: "4",
    id: "#TRX-1027",
    user: "David Cole",
    type: "Maintenance Fee",
    amount: "$210",
    status: TransactionStatus.FAILED,
  },
];

export const inventoryData: InventoryItem[] = [
  { item: "Laptops", stock: 78, progress: 78 },
  { item: "Projectors", stock: 42, progress: 42 },
  { item: "Network Devices", stock: 64, progress: 64 },
  { item: "Printers", stock: 29, progress: 29 },
];

export const notifications: string[] = [
  "12 new user registrations today",
  "2 system bugs require urgent attention",
  "Inventory restock request approved",
  "Weekly analytics report is ready",
];

export const usersData: DashboardUser[] = [
  {
    name: "Divine Hart",
    role: UserRole.ADMIN,
    email: "divine@example.com",
  },
  {
    name: "Grace Cole",
    role: UserRole.MANAGER,
    email: "grace@example.com",
  },
  {
    name: "Daniel Obi",
    role: UserRole.EDITOR,
    email: "daniel@example.com",
  },
];

export const settingsItems: SettingsItem[] = [
  { label: "Theme", value: "System Default" },
  { label: "Notifications", value: "Enabled" },
  { label: "Access Level", value: "Administrator" },
  { label: "Language", value: "English" },
];