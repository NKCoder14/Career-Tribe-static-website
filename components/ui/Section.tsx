import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types";

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("w-full py-16 md:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}