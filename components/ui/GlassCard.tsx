"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow:
                "0 20px 40px rgba(90, 103, 216, 0.12), 0 0 0 1px rgba(95, 227, 210, 0.15)",
            }
          : undefined
      }
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "gradient-border rounded-2xl border border-card-border bg-card p-6 backdrop-blur-xl",
        hover && "cursor-default transition-shadow",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
