"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Button, Card, CardBody, Chip, Divider } from "@heroui/react";
import { Icons } from "@/libs/icons";
import { cn } from "@/utils/cn";
import type { FeatureCard } from "@/interfaces";

const features: FeatureCard[] = [
  {
    title: "Summary Dashboard",
    description:
      "Track performance, monitor key metrics, and get a clean overview of platform activity at a glance.",
    icon: Icons.chartColumn,
  },
  {
    title: "User Management",
    description:
      "Organize user profiles, inspect account activity, and manage access with a structured interface.",
    icon: Icons.users,
  },
  {
    title: "Inventory Tracking",
    description:
      "Follow stock levels, movement trends, and product availability from one central workspace.",
    icon: Icons.package,
  },
  {
    title: "Transactions",
    description:
      "Review payments, order flow, and transaction history with clarity and consistency.",
    icon: Icons.receipt,
  },
  {
    title: "Notifications & Bugs",
    description:
      "Stay on top of alerts, platform notices, and system issues before they become noise.",
    icon: Icons.bell,
  },
  {
    title: "Settings & Control",
    description:
      "Adjust platform behavior, configure preferences, and keep the workspace aligned with your needs.",
    icon: Icons.settings,
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom,
      duration: 0.55,
      ease: "easeOut",
    },
  }),
};

export default function HomePage() {
  return (
    <main className="min-h-screen text-foreground">
      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-12 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-7">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.05}
            >
              <Chip
                startContent={<Icons.sparkles size={14} />}
                color="primary"
                variant="flat"
                className="rounded-full border border-white/10 bg-primary/10 px-3 py-5 text-xs font-semibold"
              >
                Learning & Admin Dashboard
              </Chip>
            </motion.div>

            <div className="space-y-5">
              <motion.h3
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={0.12}
                className="heading-premium max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                EduBoard.
              </motion.h3>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={0.2}
                className="text-soft max-w-2xl text-base leading-8 sm:text-lg"
              >
                Built for modern admin workflows, this dashboard blends analytics,
                user management, inventory control, transactions, alerts, and system
                settings into one polished workspace.
              </motion.p>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.28}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <Button
                as={Link}
                href="/dashboard"
                color="primary"
                size="lg"
                endContent={<Icons.arrowRight size={18} />}
                className="font-semibold"
              >
                Enter Dashboard
              </Button>

              <Button
                variant="bordered"
                size="lg"
                className="border-white/15 bg-white/5 font-semibold backdrop-blur-md"
              >
                Explore Features
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.34}
              className="flex flex-wrap gap-3 pt-1"
            >
              <Chip variant="flat" color="success">
                Summary
              </Chip>
              <Chip variant="flat" color="secondary">
                Analytics
              </Chip>
              <Chip variant="flat" color="warning">
                Inventory
              </Chip>
              <Chip variant="flat" color="danger">
                Notifications
              </Chip>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.18}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[32px] bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_35%)] blur-2xl" />

            <Card className="glass-panel overflow-hidden rounded-[32px] border border-white/10 bg-white/10 shadow-none backdrop-blur-xl">
              <CardBody className="space-y-6 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-softer text-sm font-medium">
                      Live Dashboard Preview
                    </p>
                    <h2 className="heading-premium text-2xl font-bold">
                      Control Center
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icons.shieldCheck size={24} />
                  </div>
                </div>

                <Divider className="bg-white/10" />

                <div className="grid grid-cols-2 gap-4">
                  <PreviewMetric
                    title="Active Users"
                    value="1,245"
                    note="+8.2% this week"
                    noteClassName="text-success"
                  />
                  <PreviewMetric
                    title="Transactions"
                    value="842"
                    note="+12 today"
                    noteClassName="text-primary"
                  />
                  <PreviewMetric
                    title="Inventory"
                    value="320"
                    note="21 items restocked"
                    noteClassName="text-warning"
                  />
                  <PreviewMetric
                    title="Open Bugs"
                    value="04"
                    note="2 require attention"
                    noteClassName="text-danger"
                  />
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-semibold">System Highlights</h4>
                    <Chip size="sm" color="primary" variant="flat">
                      Live
                    </Chip>
                  </div>

                  <div className="text-soft space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span>Notification Queue</span>
                      <span className="font-medium text-foreground">12 New</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Pending Reviews</span>
                      <span className="font-medium text-foreground">09</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>System Health</span>
                      <span className="font-medium text-success">Stable</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <MiniStatus
                    icon={<Icons.bell size={16} />}
                    label="Alerts"
                    value="12"
                  />
                  <MiniStatus
                    icon={<Icons.bug size={16} />}
                    label="Bugs"
                    value="4"
                  />
                  <MiniStatus
                    icon={<Icons.users size={16} />}
                    label="Staff"
                    value="18"
                  />
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>

        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="mt-20"
        >
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              Core Features
            </p>
            <h2 className="heading-premium text-3xl font-bold tracking-tight sm:text-4xl">
              Everything needed for a calm, capable dashboard experience
            </h2>
            <p className="text-soft">
              Each section is designed to keep information readable, actions
              close at hand, and the whole system feeling deliberate rather than crowded.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={0.48 + index * 0.06}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.22 }}
                >
                  <Card className="glass-panel hover-lift h-full rounded-[28px] border border-white/10 bg-white/10 shadow-none backdrop-blur-xl">
                    <CardBody className="space-y-5 p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon size={22} />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold">{feature.title}</h3>
                        <p className="text-soft text-sm leading-7">
                          {feature.description}
                        </p>
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </section>
    </main>
  );
}

type PreviewMetricProps = {
  title: string;
  value: string;
  note: string;
  noteClassName?: string;
};

function PreviewMetric({
  title,
  value,
  note,
  noteClassName,
}: PreviewMetricProps) {
  return (
    <div className="hover-lift rounded-[22px] border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="text-softer text-sm">{title}</p>
      <h3 className="heading-premium mt-2 text-2xl font-bold">{value}</h3>
      <p className={cn("mt-1 text-xs", noteClassName ?? "text-softer")}>
        {note}
      </p>
    </div>
  );
}

type MiniStatusProps = {
  icon: ReactNode;
  label: string;
  value: string;
};

function MiniStatus({ icon, label, value }: MiniStatusProps) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/5 p-3 text-center backdrop-blur-md">
      <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <p className="text-softer text-xs">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}