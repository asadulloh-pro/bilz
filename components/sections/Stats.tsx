import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { GlowBlob } from "@/components/ui/GlowBlob";
import { GradientText } from "@/components/ui/GradientText";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden py-24 md:py-32">
      <GlowBlob className="left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2" color="purple" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-barlow)] text-3xl font-bold tracking-tight sm:text-4xl">
            Results that{" "}
            <GradientText as="span">speak for themselves</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Over 6,000 stores save hundreds of hours, sell more, and improve
            customer loyalty with BILLZ automation.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
