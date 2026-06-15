import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

const CLIENT_LOGOS = [
  { id: "ed-cell", name: "ED-Cell", src: "/images/clients/ed-cell.jpg" },
  { id: "jief", name: "JIEF", src: "/images/clients/jief.jpg" },
  { id: "programmers-hub", name: "Programmers Hub", src: "/images/clients/programmers-hub.png" },
];

export function Clients() {
  return (
    <section id="clients" className="w-full bg-[#f9f9f9]">
      <FadeIn className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-heading mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Academy & Industry Partners
          </h2>
          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-foreground/80 sm:text-base">
            At Career Tribe, we believe in the power of collaboration. Our strong
            network of academic institutions and industry partners ensures that
            students are not just prepared for the workforce-they&apos;re in
            demand. By working closely with universities and leading companies, we
            offer you exclusive internships, job opportunities, and skill-building
            programs that are directly aligned with industry needs.
          </p>
        </div>
        <div className="mt-14 flex flex-wrap justify-center items-center gap-8 lg:gap-10">
          {CLIENT_LOGOS.map((client, index) => (
            <FadeIn key={client.id} delay={index * 50} className="flex flex-col items-center justify-center p-4">
              <div className="relative h-16 w-32 sm:h-20 sm:w-40 lg:h-24 lg:w-48">
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 128px, (max-width: 1024px) 160px, 192px" />
              </div>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}