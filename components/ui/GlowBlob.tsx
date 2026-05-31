import { cn } from "@/lib/utils";

export function GlowBlob({
  className,
  color = "teal",
}: {
  className?: string;
  color?: "teal" | "indigo" | "purple";
}) {
  const colors = {
    teal: "bg-teal-400/30 dark:bg-teal-400/20",
    indigo: "bg-indigo-500/30 dark:bg-indigo-500/20",
    purple: "bg-purple-500/25 dark:bg-purple-500/15",
  };

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-[100px]",
        colors[color],
        className
      )}
    />
  );
}
