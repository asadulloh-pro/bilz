"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { GlowBlob } from "@/components/ui/GlowBlob";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <motion.div
            whileHover={{ scale: 1.005 }}
            className="gradient-border relative overflow-hidden rounded-3xl border border-card-border bg-gradient-to-br from-indigo-600/20 via-background to-teal-500/10 p-10 text-center md:p-16"
          >
            <GlowBlob className="left-1/4 top-0 h-64 w-64" color="indigo" />
            <GlowBlob className="right-1/4 bottom-0 h-64 w-64" color="teal" />

            <div className="relative">
              <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Ready to automate your store?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
                Join 6,000+ stores saving time, selling more, and building
                stronger customer loyalty with BILLZ.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href="#onboarding">
                  Try now — free for 7 days
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#features" variant="secondary">
                  Explore features
                </Button>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
