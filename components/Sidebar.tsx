"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { navItems } from "@/constants/navItems";
import { Icons } from "@/libs/icons";
import { cn } from "@/utils/cn";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "hidden xl:flex xl:w-72 xl:flex-col",
        "min-h-screen px-5 py-6",
        "border-r border-white/10",
        "bg-white/5 backdrop-blur-xl"
      )}
    >
      <div className="mb-8">
        <Link href="/dashboard" className="block">
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "flex items-center gap-3 rounded-[28px] p-3",
              "border border-white/10 bg-white/5 backdrop-blur-md",
              "hover:bg-white/10"
            )}
          >
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl",
                "bg-primary/10 text-primary"
              )}
            >
              <Icons.dashboard size={22} />
            </div>

            <div>
              <h2 className="heading-premium text-xl font-bold tracking-tight">
                EduBoard
              </h2>
              <p className="text-sm text-softer">Admin Dashboard</p>
            </div>
          </motion.div>
        </Link>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.label} href={item.href} className="block">
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
                className={cn(
                  "relative flex items-center justify-between overflow-hidden rounded-2xl px-4 py-3",
                  "transition-colors duration-200",
                  isActive
                    ? "bg-primary text-white shadow-lg"
                    : "text-foreground hover:bg-white/10"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-indicator"
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-white"
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 28,
                    }}
                  />
                )}

                <span className="relative z-10 flex items-center gap-3">
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </span>

                <Icons.chevronRight
                  size={16}
                  className={cn(
                    "relative z-10 transition-opacity duration-200",
                    isActive ? "opacity-100" : "opacity-50"
                  )}
                />
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.35 }}
        className="mt-6"
      >
        <div
          className={cn(
            "rounded-[28px] p-4",
            "border border-white/10 bg-white/5 backdrop-blur-xl"
          )}
        >
          <div className="mb-4 flex items-center gap-3">
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-2xl",
                "bg-primary/10 text-primary"
              )}
            >
              <Icons.sparkles size={18} />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                Workspace Boost
              </p>
              <p className="text-xs text-softer">
                Keep everything sharp and organized
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm leading-6 text-soft">
              Explore reports, manage users, track inventory, and monitor
              platform activity from one polished control center.
            </p>

            <Button
              color="primary"
              variant="flat"
              fullWidth
              className="font-medium"
            >
              Open Guide
            </Button>
          </div>
        </div>
      </motion.div>
    </aside>
  );
}