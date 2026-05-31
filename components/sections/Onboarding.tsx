import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";
import { GlowBlob } from "@/components/ui/GlowBlob";
import { contactPhone, onboardingCards } from "@/lib/content";
import { ArrowRight, Headphones } from "lucide-react";

export function Onboarding() {
  return (
    <section id="onboarding" className="relative overflow-hidden py-24 md:py-32">
      <GlowBlob className="right-0 top-0 h-80 w-80" color="teal" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-card-border bg-card/60 px-4 py-1.5 text-xs text-accent-teal backdrop-blur-sm">
            <Headphones className="h-3.5 w-3.5" />
            Free setup & 7-day trial
          </div>
          <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            We install. We configure.{" "}
            <GradientText as="span">We train. Free.</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Our managers help enter products, connect equipment, train staff,
            and give you 7 days free.
          </p>
        </Reveal>

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-2">
          {onboardingCards.map((card) => (
            <StaggerItem key={card.title}>
              <GlassCard className="flex h-full flex-col">
                <h3 className="font-[family-name:var(--font-barlow)] text-xl font-semibold">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
                <Button
                  href={`tel:${contactPhone.replace(/\s/g, "")}`}
                  variant="secondary"
                  className="mt-6 self-start"
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
