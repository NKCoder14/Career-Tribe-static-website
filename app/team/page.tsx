import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the Career Core team at Career Tribe — the brains behind the blueprint driving education and employability.",
};

const TEAM_MEMBERS = [
  {
    id: "ankita",
    name: "Ankita Shivapujimath",
    role: "Chief Executive Officer",
    photo: "/images/team/ankita.jpg",
    linkedin: "https://www.linkedin.com/in/ankita-shivapujimath-58a20a340/",
  },
  {
    id: "nitesh",
    name: "Nitesh Kalyanshetti",
    role: "Chief Technology Officer",
    photo: "/images/team/nitesh.jpg",
    linkedin: "https://www.linkedin.com/in/nitesh-kalyanshetti/",
  },
] as const;

export default function TeamPage() {
  return (
    <>
      <section className="w-full bg-white">
        <FadeIn className="mx-auto max-w-4xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-center text-4xl font-bold text-foreground sm:text-5xl">
            Career Core
          </h1>
          <p className="mt-4 text-center text-sm italic text-brand-gold sm:text-base">
            &ldquo;The brains behind the blueprint.&rdquo;
          </p>
          <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
            Career Core drives the vision of bridging education with
            employability. From industry partnerships to strategic career
            frameworks, this team shapes how learners discover, prepare for, and
            connect with the future of work.
          </p>
        </FadeIn>
      </section>
      <section className="w-full bg-[#D9D9D9]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            {TEAM_MEMBERS.map((member, index) => (
              <FadeIn key={member.id} delay={index * 150} className="flex flex-col items-center">
                <div className="relative h-48 w-48 overflow-hidden rounded-full ring-4 ring-white/30 sm:h-56 sm:w-56">
                  <Image
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 192px, 224px"
                  />
                </div>
                <Link
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex flex-col items-center bg-brand-gold px-8 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md text-center">
                  <p className="font-heading text-sm font-bold text-foreground sm:text-base">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground/80 sm:text-sm">
                    {member.role}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}