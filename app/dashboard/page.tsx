"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Divider,
  Progress,
  Skeleton,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/ui/StatCard";
import { TransactionStatus, DashboardTab } from "@/enums/dashboard";
import {
  analyticsData,
  inventoryData,
  notifications,
  settingsItems,
  summaryCards,
  transactionData,
  usersData,
} from "@/features/dashboard/data";
import { Icons } from "@/libs/icons";
import { cn } from "@/utils/cn";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.08,
      duration: 0.45,
      ease: "easeOut",
    },
  }),
};

const panelMotion: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.99,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<DashboardTab>(
    DashboardTab.OVERVIEW
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="dashboard-shell min-h-screen text-foreground">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1">
          <Header />

          <div className="space-y-6 p-4 sm:p-6 xl:p-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="glass-panel overflow-hidden rounded-[28px]"
            >
              <div className="relative p-6 sm:p-8">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_28%)]" />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-4">
                    <Chip
                      startContent={<Icons.sparkles size={14} />}
                      color="primary"
                      variant="flat"
                      className="border border-white/10 bg-primary/10"
                    >
                      Dashboard Workspace
                    </Chip>

                    <div className="space-y-2">
                      <h1 className="heading-premium text-3xl font-bold tracking-tight sm:text-4xl">
                        Smart overview for users, analytics, inventory, and system health
                      </h1>
                      <p className="text-soft max-w-2xl text-sm leading-6 sm:text-base">
                        Monitor activity, track growth, inspect transactions, and keep the
                        platform stable from one beautifully organized dashboard.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:min-w-[340px]">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                      <p className="text-softer text-sm">Live Alerts</p>
                      <h3 className="heading-premium mt-2 text-2xl font-bold">12</h3>
                      <div className="mt-2 flex items-center gap-2 text-xs text-warning">
                        <Icons.bell size={14} />
                        Needs review
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                      <p className="text-softer text-sm">Growth Rate</p>
                      <h3 className="heading-premium mt-2 text-2xl font-bold">+18%</h3>
                      <div className="mt-2 flex items-center gap-2 text-xs text-success">
                        <Icons.trendingUp size={14} />
                        This month
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {isLoading ? (
              <DashboardSkeleton />
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                  {summaryCards.map((card, index) => (
                    <motion.div
                      key={card.title}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      custom={index + 1}
                      whileHover={{ y: -6, scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                    >
                      <StatCard {...card} />
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={5}
                  className="glass-panel rounded-[28px] p-4 sm:p-6"
                >
                  <Tabs
                    aria-label="Dashboard sections"
                    selectedKey={selectedTab}
                    onSelectionChange={(key) =>
                      setSelectedTab(key as DashboardTab)
                    }
                    color="primary"
                    variant="underlined"
                    classNames={{
                      base: "w-full",
                      tabList:
                        "relative w-full gap-6 rounded-none border-b border-default-200/60 bg-transparent p-0",
                      cursor: "w-full bg-primary",
                      tab: "h-12 max-w-fit px-0 data-[hover-unselected=true]:opacity-80",
                      tabContent:
                        "font-medium transition-colors group-data-[selected=true]:text-primary",
                      panel: "px-0 pt-6",
                    }}
                  >
                    <Tab key={DashboardTab.OVERVIEW} title="Overview">
                      <AnimatePresence mode="wait">
                        {selectedTab === DashboardTab.OVERVIEW && (
                          <motion.div
                            key="overview-panel"
                            variants={panelMotion}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="grid gap-6 2xl:grid-cols-3"
                          >
                            <PremiumPanel className="2xl:col-span-2">
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">User Growth</h2>
                                <p className="text-soft text-sm">
                                  Monthly user and revenue performance
                                </p>
                              </CardHeader>

                              <CardBody className="h-[340px] px-2 pb-4 pt-2 sm:px-4">
                                <ResponsiveContainer width="100%" height="100%">
                                  <AreaChart data={analyticsData}>
                                    <defs>
                                      <linearGradient
                                        id="usersGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                      >
                                        <stop
                                          offset="5%"
                                          stopColor="currentColor"
                                          stopOpacity={0.35}
                                        />
                                        <stop
                                          offset="95%"
                                          stopColor="currentColor"
                                          stopOpacity={0.03}
                                        />
                                      </linearGradient>
                                    </defs>
                                    <CartesianGrid
                                      strokeDasharray="3 3"
                                      vertical={false}
                                    />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Area
                                      type="monotone"
                                      dataKey="users"
                                      strokeWidth={3}
                                      fill="url(#usersGradient)"
                                      className="text-primary"
                                    />
                                  </AreaChart>
                                </ResponsiveContainer>
                              </CardBody>
                            </PremiumPanel>

                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">Notifications</h2>
                                <p className="text-soft text-sm">
                                  Recent alerts and platform updates
                                </p>
                              </CardHeader>

                              <CardBody className="space-y-3 px-6 pb-6">
                                {notifications.map((note, index) => (
                                  <motion.div
                                    key={note}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.08 }}
                                    className="rounded-2xl border border-default-200/60 bg-white/5 p-4 backdrop-blur-sm"
                                  >
                                    <p className="text-soft text-sm">{note}</p>
                                  </motion.div>
                                ))}
                              </CardBody>
                            </PremiumPanel>

                            <PremiumPanel className="2xl:col-span-2">
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">Recent Transactions</h2>
                                <p className="text-soft text-sm">
                                  Payments, orders, and subscriptions
                                </p>
                              </CardHeader>

                              <CardBody className="px-3 pb-4 sm:px-6">
                                <Table aria-label="Recent transactions table" removeWrapper>
                                  <TableHeader>
                                    <TableColumn>TRANSACTION ID</TableColumn>
                                    <TableColumn>USER</TableColumn>
                                    <TableColumn>TYPE</TableColumn>
                                    <TableColumn>AMOUNT</TableColumn>
                                    <TableColumn>STATUS</TableColumn>
                                  </TableHeader>
                                  <TableBody>
                                    {transactionData.map((item) => (
                                      <TableRow key={item.key}>
                                        <TableCell>{item.id}</TableCell>
                                        <TableCell>{item.user}</TableCell>
                                        <TableCell>{item.type}</TableCell>
                                        <TableCell>{item.amount}</TableCell>
                                        <TableCell>
                                          <Chip
                                            size="sm"
                                            variant="flat"
                                            color={getTransactionStatusColor(item.status)}
                                          >
                                            {item.status}
                                          </Chip>
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </CardBody>
                            </PremiumPanel>

                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">Inventory Status</h2>
                                <p className="text-soft text-sm">
                                  Current stock across categories
                                </p>
                              </CardHeader>

                              <CardBody className="space-y-5 px-6 pb-6">
                                {inventoryData.map((item) => (
                                  <div key={item.item} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                      <span className="font-medium">{item.item}</span>
                                      <span className="text-softer">{item.stock}%</span>
                                    </div>
                                    <Progress value={item.progress} aria-label={item.item} />
                                  </div>
                                ))}
                              </CardBody>
                            </PremiumPanel>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Tab>

                    <Tab key={DashboardTab.ANALYTICS} title="Analytics">
                      <AnimatePresence mode="wait">
                        {selectedTab === DashboardTab.ANALYTICS && (
                          <motion.div
                            key="analytics-panel"
                            variants={panelMotion}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="grid gap-6 xl:grid-cols-2"
                          >
                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">Revenue Analysis</h2>
                                <p className="text-soft text-sm">
                                  Monthly financial performance
                                </p>
                              </CardHeader>

                              <CardBody className="h-[340px] px-2 pb-4 pt-2 sm:px-4">
                                <ResponsiveContainer width="100%" height="100%">
                                  <BarChart data={analyticsData}>
                                    <CartesianGrid
                                      strokeDasharray="3 3"
                                      vertical={false}
                                    />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar
                                      dataKey="revenue"
                                      radius={[10, 10, 0, 0]}
                                      className="fill-primary"
                                    />
                                  </BarChart>
                                </ResponsiveContainer>
                              </CardBody>
                            </PremiumPanel>

                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">Performance Notes</h2>
                                <p className="text-soft text-sm">
                                  Quick interpretation of the dashboard data
                                </p>
                              </CardHeader>

                              <CardBody className="space-y-4 px-6 pb-6">
                                <InsightCard
                                  icon={<Icons.activity size={18} />}
                                  title="User growth is steady"
                                  text="The platform continues to gain users month after month with a healthy trend line."
                                />
                                <InsightCard
                                  icon={<Icons.trendingUp size={18} />}
                                  title="Revenue trend is positive"
                                  text="Revenue movement suggests strong engagement and consistent transaction flow."
                                />
                                <InsightCard
                                  icon={<Icons.shieldAlert size={18} />}
                                  title="Bugs remain manageable"
                                  text="Only a small number of system issues are open, and overall stability looks strong."
                                />
                              </CardBody>
                            </PremiumPanel>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Tab>

                    <Tab key={DashboardTab.USERS} title="Users & Settings">
                      <AnimatePresence mode="wait">
                        {selectedTab === DashboardTab.USERS && (
                          <motion.div
                            key="users-panel"
                            variants={panelMotion}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="grid gap-6 xl:grid-cols-2"
                          >
                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">User Information</h2>
                                <p className="text-soft text-sm">
                                  Admin and staff account details
                                </p>
                              </CardHeader>

                              <CardBody className="space-y-4 px-6 pb-6">
                                {usersData.map((user, index) => (
                                  <motion.div
                                    key={user.email}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.08 }}
                                    whileHover={{ y: -4 }}
                                    className="flex items-center justify-between rounded-2xl border border-default-200/60 bg-white/5 p-4 backdrop-blur-sm"
                                  >
                                    <div className="flex items-center gap-3">
                                      <Avatar name={user.name} />
                                      <div>
                                        <p className="font-medium">{user.name}</p>
                                        <p className="text-softer text-sm">{user.email}</p>
                                      </div>
                                    </div>

                                    <Chip color="secondary" variant="flat">
                                      {user.role}
                                    </Chip>
                                  </motion.div>
                                ))}
                              </CardBody>
                            </PremiumPanel>

                            <PremiumPanel>
                              <CardHeader className="flex flex-col items-start gap-1 px-6 pt-6">
                                <h2 className="text-xl font-semibold">System Settings</h2>
                                <p className="text-soft text-sm">
                                  Current configuration details
                                </p>
                              </CardHeader>

                              <CardBody className="space-y-4 px-6 pb-6">
                                {settingsItems.map((item, index) => (
                                  <div key={item.label}>
                                    <div className="flex items-center justify-between py-2">
                                      <span className="text-softer">{item.label}</span>
                                      <span className="font-medium">{item.value}</span>
                                    </div>
                                    {index !== settingsItems.length - 1 && <Divider />}
                                  </div>
                                ))}

                                <div className="pt-3">
                                  <Button color="primary">Update Settings</Button>
                                </div>
                              </CardBody>
                            </PremiumPanel>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Tab>
                  </Tabs>
                </motion.div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

type PremiumPanelProps = {
  children: ReactNode;
  className?: string;
};

function PremiumPanel({ children, className }: PremiumPanelProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card
        className={cn(
          "glass-panel rounded-[28px] border border-default-200/60 bg-white/10 shadow-none backdrop-blur-xl",
          className
        )}
      >
        {children}
      </Card>
    </motion.div>
  );
}

type InsightCardProps = {
  icon: ReactNode;
  title: string;
  text: string;
};

function InsightCard({ icon, title, text }: InsightCardProps) {
  return (
    <div className="rounded-2xl border border-default-200/60 bg-white/5 p-4 backdrop-blur-sm">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        {icon}
      </div>
      <p className="font-medium">{title}</p>
      <p className="text-soft mt-1 text-sm">{text}</p>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card
            key={index}
            className="glass-panel rounded-[28px] border border-default-200/60 bg-white/10 p-5"
          >
            <div className="space-y-4">
              <Skeleton className="h-4 w-24 rounded-lg" />
              <Skeleton className="h-8 w-32 rounded-lg" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </Card>
        ))}
      </div>

      <Card className="glass-panel rounded-[28px] border border-default-200/60 bg-white/10 p-6">
        <div className="space-y-6">
          <div className="flex gap-4">
            <Skeleton className="h-8 w-24 rounded-lg" />
            <Skeleton className="h-8 w-24 rounded-lg" />
            <Skeleton className="h-8 w-32 rounded-lg" />
          </div>

          <div className="grid gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <Skeleton className="h-[320px] w-full rounded-3xl" />
            </div>
            <div>
              <Skeleton className="h-[320px] w-full rounded-3xl" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function getTransactionStatusColor(
  status: TransactionStatus
): "success" | "warning" | "danger" {
  switch (status) {
    case TransactionStatus.COMPLETED:
      return "success";
    case TransactionStatus.PENDING:
      return "warning";
    case TransactionStatus.FAILED:
      return "danger";
    default:
      return "warning";
  }
}