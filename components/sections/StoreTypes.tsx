"use client";

import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { GradientText } from "@/components/ui/GradientText";
import { storeTypes } from "@/lib/content";
import { motion } from "framer-motion";
import { Store } from "lucide-react";

export function StoreTypes() {
  return (
    <section id="stores" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl">
            Built for{" "}
            <GradientText as="span">any store</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Whether you run a boutique or a multi-brand chain, BILLZ adapts to
            your retail workflow.
          </p>
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {storeTypes.map((type) => (
            <StaggerItem key={type}>
              <motion.div
                whileHover={{
                  scale: 1.03,
                  borderColor: "rgba(95, 227, 210, 0.4)",
                }}
                className="gradient-border flex items-center gap-3 rounded-xl border border-card-border bg-card/60 px-5 py-4 backdrop-blur-sm"
              >
                <Store className="h-4 w-4 shrink-0 text-accent-teal" />
                <span className="text-sm font-medium">{type}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
