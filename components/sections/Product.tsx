import Image from "next/image";
import { Briefcase, Monitor, Pen } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const PRODUCT_FEATURES = [
  {
    id: "career-kit",
    icon: Briefcase,
    label: "Career Success Kit",
  },
  {
    id: "realtime",
    icon: Monitor,
    label: "Real-Time Project",
  },
  {
    id: "creative",
    icon: Pen,
    label: "Full Creative Flexibility",
  },
] as const;

export function Product() {
  return (
    <section id="product" className="w-full bg-white">
      <FadeIn className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-1 items-center justify-center">
          <Image
            src="/images/product-illustration.png"
            alt="Career Tribe platform dashboard showing connected students collaborating on projects"
            width={560}
            height={460}
            style={{ width: "100%", height: "auto" }}
            className="max-w-[480px] object-contain lg:max-w-[560px]" />
        </div>
        <div className="flex flex-1 flex-col items-start">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
            Designed for Innovators, Backed by Experience
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Career Tribe was created by innovators who understand the journey
            from classroom to career. Whether you&apos;re a designer, developer,
            marketer, or strategist, our platform is crafted to support your
            creativity and ambition. We know what it takes-because we&apos;ve
            been there too.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-nowrap items-start sm:items-center gap-4 sm:gap-6 lg:gap-8">
            {PRODUCT_FEATURES.map(({ id, icon: Icon, label }) => (
              <div key={id} className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-foreground/5 text-foreground">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}