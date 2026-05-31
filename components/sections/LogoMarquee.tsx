import { Marquee } from "@/components/ui/Marquee";
import { trustedBrands } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";

export function LogoMarquee() {
  return (
    <section className="border-y border-card-border bg-card/30 py-10 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-8 text-center">
          <p className="text-sm text-muted">
            Trusted by <span className="font-semibold text-foreground">6,000+</span> stores worldwide
          </p>
        </Reveal>
      </div>
      <Marquee>
        {trustedBrands.map((brand) => (
          <div
            key={brand}
            className="flex shrink-0 items-center rounded-full border border-card-border bg-card/50 px-6 py-2 text-sm font-medium text-muted backdrop-blur-sm transition-colors hover:border-accent-teal/30 hover:text-foreground"
          >
            {brand}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
