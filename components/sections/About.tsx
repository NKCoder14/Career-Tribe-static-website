import { FadeIn } from "@/components/ui/FadeIn";

export function About() {
  return (
    <section id="about" className="w-full bg-brand-gold">
      <FadeIn className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16 lg:gap-20">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
            With the Right Support, You Don&apos;t Just Learn - You Lead.
          </h2>
          <p className="text-base leading-relaxed text-foreground/80 sm:text-lg md:pt-2">
            Welcome to Career Tribe - your gateway to real-world opportunities.
            We are dedicated to bridging the gap between education and the
            workforce by offering hands-on experiences, connecting you with top
            industry professionals, and providing the resources needed to launch
            a successful career.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}