"use client";

import { GlowBlob } from "@/components/ui/GlowBlob";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <GlowBlob className="-left-20 top-10 h-64 w-64" color="teal" />
      <GlowBlob className="-right-16 bottom-0 h-56 w-56" color="indigo" />

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="gradient-border relative overflow-hidden rounded-2xl border border-card-border bg-card/90 p-1 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl"
      >
        <div className="rounded-xl bg-[#16182d] p-4 dark:bg-[#16182d]">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <div className="h-3 w-3 rounded-full bg-green-400/80" />
            <span className="ml-2 text-xs text-slate-400">BILLZ Dashboard</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Revenue", value: "$24,580", color: "from-teal-400/20 to-teal-400/5" },
              { label: "Orders", value: "1,284", color: "from-indigo-400/20 to-indigo-400/5" },
              { label: "Customers", value: "892", color: "from-purple-400/20 to-purple-400/5" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.03 }}
                className={`rounded-lg bg-gradient-to-br ${stat.color} p-3`}
              >
                <p className="text-[10px] text-slate-400">{stat.label}</p>
                <p className="mt-1 text-sm font-semibold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {[85, 62, 74, 48].map((width, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-700/50">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${width}%` }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-500"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {["Inventory", "Sales", "Finance", "Marketing"].map((tab, i) => (
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ borderColor: "rgba(95, 227, 210, 0.4)" }}
                className="rounded-lg border border-slate-700/50 px-3 py-2 text-xs text-slate-300"
              >
                {tab}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <GlowBlob className="left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2" color="indigo" />
      <GlowBlob className="right-0 top-1/3 h-80 w-80" color="teal" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-card-border bg-card/60 px-4 py-1.5 text-xs text-muted backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Store automation platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-[family-name:var(--font-barlow)] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
            >
              A superpower for{" "}
              <GradientText as="span">clothing stores</GradientText>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              Inventory, customers, POS, finance, and more — all in one simple
              store automation platform. Save time, sell more, and grow loyalty.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href="#onboarding">
                Try now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#features" variant="secondary">
                <Play className="h-4 w-4" />
                Watch video
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
