import Image from "next/image";
import Link from "next/link";
import { Briefcase, Users, Cpu } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

const HERO_BADGES = [
  { label: "Professional", icon: Briefcase },
  { label: "Youth-Friendly", icon: Users },
  { label: "Tech-Driven", icon: Cpu },
] as const;

export function Welcome() {
  return (
    <section
      id="welcome"
      className="relative w-full overflow-hidden bg-white">
      <FadeIn className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-1 flex-col items-start text-left">
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
            Connect.<br /> Collaborate.<br /> Launch Your Career
          </h1>
          <p
            className={cn(
              "mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
            )}>
            Career Tribe empowers you to build skills, collaborate with industry
            leaders, and launch your career through impactful projects and
            opportunities
          </p>
          <Link
            href="/get-started"
            className={cn(
              "mt-8 inline-flex items-center justify-center rounded-md px-6 py-3",
              "bg-foreground text-white text-sm font-semibold",
              "transition-all duration-200",
              "hover:bg-foreground/90 hover:shadow-lg",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
            )}>
            Get Started
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {HERO_BADGES.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2",
                  "bg-white text-xs font-medium text-foreground sm:text-sm",
                  "shadow-sm"
                )}>
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-white">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
          <Image
            src="/images/hero-illustration.png"
            alt="Illustration of people collaborating around a mobile app screen with colorful plants and decorative elements"
            width={580}
            height={580}
            priority
            className="h-auto w-full max-w-[480px] object-contain lg:max-w-[580px]" />
        </div>
      </FadeIn>
    </section>
  );
}