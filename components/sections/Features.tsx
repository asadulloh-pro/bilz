import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { features } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            One platform —{" "}
            <GradientText as="span">every task solved</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted">
            From inventory to finance, BILLZ brings every store workflow into
            one simple, powerful system.
          </p>
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <StaggerItem key={feature.title}>
                <GlassCard className="group h-full">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 to-indigo-500/20 text-accent-teal transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted opacity-0 transition-all group-hover:opacity-100 group-hover:text-accent-teal" />
                  </div>
                  <h3 className="font-[family-name:var(--font-barlow)] text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                  {feature.stat && (
                    <p className="mt-4 text-xs font-medium text-accent-teal">
                      {feature.stat}
                    </p>
                  )}
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal className="mt-12 text-center" delay={0.2}>
          <p className="text-muted">
            ...and many more capabilities.{" "}
            <a
              href="#onboarding"
              className="font-medium text-accent-indigo underline-offset-4 hover:underline"
            >
              See all features
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
