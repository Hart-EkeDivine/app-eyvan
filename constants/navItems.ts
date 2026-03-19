import { Icons } from "@/libs/icons";
import type { NavItem } from "@/interfaces";

export const navItems: NavItem[] = [
  {
    label: "Summary",
    icon: Icons.dashboard,
    href: "/dashboard",
  },
  {
    label: "Analysis",
    icon: Icons.chartColumn,
    href: "/dashboard/analysis",
  },
  {
    label: "Users",
    icon: Icons.users,
    href: "/dashboard/users",
  },
  {
    label: "Inventory",
    icon: Icons.package,
    href: "/dashboard/inventory",
  },
  {
    label: "Transactions",
    icon: Icons.receipt,
    href: "/dashboard/transactions",
  },
  {
    label: "Settings",
    icon: Icons.settings,
    href: "/dashboard/settings",
  },
];