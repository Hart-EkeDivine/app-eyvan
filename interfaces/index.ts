import {
  TrendDirection,
  TransactionStatus,
  UserRole,
} from "@/enums/dashboard";

export interface SummaryCard {
  title: string;
  value: string;
  change: string;
  trend: TrendDirection;
}

export interface AnalyticsDataPoint {
  name: string;
  users: number;
  revenue: number;
}

export interface TransactionRecord {
  key: string;
  id: string;
  user: string;
  type: string;
  amount: string;
  status: TransactionStatus;
}

export interface InventoryItem {
  item: string;
  stock: number;
  progress: number;
}

export interface DashboardUser {
  name: string;
  role: UserRole;
  email: string;
}

export interface SettingsItem {
  label: string;
  value: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}