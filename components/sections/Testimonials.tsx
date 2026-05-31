"use client";

import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { GradientText } from "@/components/ui/GradientText";
import { testimonials } from "@/lib/content";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by{" "}
            <GradientText as="span">retail leaders</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Hear from store owners and managers who transformed their business
            with BILLZ.
          </p>
        </Reveal>

        <StaggerContainer className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {testimonials.map((item) => (
            <StaggerItem key={item.name} className="mb-6 break-inside-avoid">
              <motion.blockquote
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="gradient-border rounded-2xl border border-card-border bg-card/70 p-6 backdrop-blur-xl"
              >
                <Quote className="mb-3 h-5 w-5 text-accent-teal/60" />
                <p className="text-sm leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-card-border pt-4">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </footer>
              </motion.blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
