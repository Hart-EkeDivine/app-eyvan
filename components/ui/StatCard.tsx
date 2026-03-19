"use client";

import { Card, CardBody, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

export default function StatCard({
  title,
  value,
  change,
  trend,
}: StatCardProps) {
  const isUp = trend === "up";

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="glass-panel rounded-[28px] border border-white/10 bg-white/10 backdrop-blur-xl shadow-none overflow-hidden">
        <CardBody className="relative space-y-4 p-5">

          {/* Glow effect */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_40%)]" />

          <div className="relative flex items-start justify-between">

            <div>
              <p className="text-sm text-default-500">{title}</p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight">
                {value}
              </h3>
            </div>

            <div
              className={`rounded-2xl p-3 ${
                isUp
                  ? "bg-success/15 text-success"
                  : "bg-warning/15 text-warning"
              }`}
            >
              {isUp ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
            </div>
          </div>

          <Chip
            color={isUp ? "success" : "warning"}
            variant="flat"
            size="sm"
            className="w-fit"
          >
            {change}
          </Chip>

        </CardBody>
      </Card>
    </motion.div>
  );
}