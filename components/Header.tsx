"use client";

import { Avatar, Badge, Button, Input } from "@heroui/react";
import { motion } from "framer-motion";
import { Icons } from "@/libs/icons";
import { cn } from "@/utils/cn";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-30",
        "border-b border-white/10",
        "bg-white/5 backdrop-blur-xl"
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4 px-4 py-4 sm:px-6 xl:px-8",
          "lg:flex-row lg:items-center lg:justify-between"
        )}
      >
        <div className="space-y-1">
          <p className="text-sm font-medium text-softer">Welcome back</p>
          <h1 className="heading-premium text-2xl font-bold tracking-tight sm:text-3xl">
            Dashboard Overview
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input
            placeholder="Search users, inventory, reports..."
            startContent={
              <Icons.search size={18} className="text-default-400" />
            }
            radius="lg"
            classNames={{
              base: "w-full sm:w-80",
              inputWrapper: cn(
                "border border-white/10 bg-white/5",
                "backdrop-blur-md shadow-none",
                "hover:bg-white/10",
                "group-data-[focus=true]:border-primary"
              ),
              input: "text-foreground placeholder:text-default-400",
            }}
          />

          <div className="flex items-center gap-2">
            <motion.div whileHover={{ y: -2, scale: 1.03 }}>
              <Button
                isIconOnly
                radius="full"
                variant="light"
                className={cn(
                  "bg-white/5 text-foreground",
                  "border border-white/10",
                  "hover:bg-white/10"
                )}
              >
                <Badge content="8" color="danger" shape="circle">
                  <Icons.bell size={20} />
                </Badge>
              </Button>
            </motion.div>

            <motion.div whileHover={{ y: -2, scale: 1.03 }}>
              <Button
                isIconOnly
                radius="full"
                variant="light"
                className={cn(
                  "bg-white/5 text-foreground",
                  "border border-white/10",
                  "hover:bg-white/10"
                )}
              >
                <Badge content="2" color="warning" shape="circle">
                  <Icons.bug size={20} />
                </Badge>
              </Button>
            </motion.div>

            <motion.div whileHover={{ y: -2, scale: 1.03 }}>
              <Button
                isIconOnly
                radius="full"
                variant="light"
                className={cn(
                  "bg-white/5 text-foreground",
                  "border border-white/10",
                  "hover:bg-white/10"
                )}
              >
                <Icons.settings size={20} />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              className={cn(
                "ml-1 flex items-center gap-3 rounded-2xl px-3 py-2",
                "border border-white/10 bg-white/5 backdrop-blur-md"
              )}
            >
              <Avatar
                name="Divine Hart"
                size="sm"
                className="ring-2 ring-white/10"
              />

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-foreground">
                  Divine Hart
                </p>
                <p className="text-xs text-softer">Administrator</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}