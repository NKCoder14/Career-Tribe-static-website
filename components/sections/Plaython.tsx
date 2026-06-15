import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

export function Plaython() {
  return (
    <section id="plaython" className="w-full pb-16 lg:pb-24">
      <FadeIn className="flex flex-col lg:flex-row lg:min-h-[480px]">
        <div className="relative w-full lg:w-1/2 min-h-[320px] lg:min-h-[480px]">
          <Image
            src="/images/plaython-event.jpg"
            alt="PLAYTHON – Students attending the first AI game development workshop by Career Tribe and JIEF"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div
          className="flex w-full flex-col justify-center px-8 py-14 lg:w-1/2 lg:px-16 lg:py-20"
          style={{ backgroundColor: "#F5C2D8" }}>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]">
            PLAYTHON – First Game with AI
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-foreground/80 sm:text-base">
            Career Tribe, in collaboration with the JCE Innovation &amp;
            Entrepreneurship Foundation (JIEF), conducted a hands-on workshop
            where 50+ students built their first Python game and learned the
            basics of AI-powered game development.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
            Led by Bhagavan KP, CEO of Tsiar Sports Pvt. Ltd., the session
            introduced participants to programming fundamentals, game loops, and
            early AI integration. This marks an important milestone for Career
            Tribe as the first incubatee of the foundation.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}