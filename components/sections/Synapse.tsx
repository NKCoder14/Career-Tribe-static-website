import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

export function Synapse() {
  return (
    <section id="synapse" className="w-full">
      <FadeIn className="flex flex-col lg:flex-row lg:min-h-[480px]">
        <div className="flex w-full flex-col justify-center bg-brand-gold px-8 py-14 lg:w-1/2 lg:px-16 lg:py-20">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            SYNAPSE 2025
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-foreground/80 sm:text-base">
            Career Tribe, in collaboration with the JCE Innovation &amp;
            Entrepreneurship Foundation (JIEF), hosted SYNAPSE 2025 to promote
            innovation, industry engagement, and career growth for students from
            across the country.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
            The event saw 100+ participants from 10+ colleges, working on
            real-world challenges provided by 8+ partner companies. Students
            received mentorship, built impactful projects, and demonstrated
            their skills in a competitive setting.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
            A major outcome of the event was 17+ internship offers, giving
            deserving participants direct access to industry opportunities.
            SYNAPSE 2025 strengthened student–industry collaboration and
            provided a strong platform for practical learning and future-ready
            skill development.
          </p>
        </div>
        <div className="relative w-full lg:w-1/2 min-h-[320px] lg:min-h-[480px]">
          <Image
            src="/images/synapse-event.jpg"
            alt="SYNAPSE 2025 — Career Tribe event at JCE with 100+ participants from 10+ colleges"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
      </FadeIn>
    </section>
  );
}