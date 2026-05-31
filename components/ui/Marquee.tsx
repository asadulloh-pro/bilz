import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Marquee({
  children,
  className,
  speed = "normal",
}: {
  children: ReactNode;
  className?: string;
  speed?: "slow" | "normal" | "fast";
}) {
  const duration = {
    slow: "60s",
    normal: "40s",
    fast: "25s",
  }[speed];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee gap-8"
        style={{ animationDuration: duration }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
