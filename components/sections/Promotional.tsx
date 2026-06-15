import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

export function Promotional() {
  return (
    <section id="promotional" className="w-full bg-[#EEEAF8] pt-16 sm:pt-20 md:pt-24 overflow-hidden">
      <FadeIn className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading max-w-3xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Get Ready to Maximize Your Productivity With Our Workflow Solutions
        </h2>
        <Link
          href="/get-started"
          className={cn(
            "mt-8 inline-flex items-center justify-center rounded-full px-8 py-3.5",
            "bg-foreground text-white text-sm font-semibold",
            "transition-all duration-200",
            "hover:bg-foreground/90 hover:shadow-lg hover:-translate-y-0.5",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
          )}>
          Get Started
        </Link>
      </FadeIn>
      <FadeIn delay={200} className="relative mt-8 w-full leading-none flex justify-center">
        <Image
          src="/images/promotional-illustration.png"
          alt="Illustrated people collaborating around a browser window with colorful workflow tools"
          width={1440}
          height={520}
          className="object-contain max-h-[500px] w-auto object-bottom"
          priority={false}
        />
      </FadeIn>
    </section>
  );
}