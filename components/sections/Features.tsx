import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

const FEATURES = [
  {
    id: "workflows",
    image: "/images/feature-workflows.png",
    title: "Workflows\nThat Work",
    description:
      "At Career Tribe, we streamline your journey from learning to earning. Our platform is designed with intuitive workflows that guide you through skill-building, real-time project collaboration, and seamless access to internships and jobs. With industry-aligned tasks and smart tracking tools, you stay on course-focused, productive, and career-ready.",
  },
  {
    id: "allinone",
    image: "/images/feature-allinone.png",
    title: "All-In-One\nSolution",
    description:
      "Career Tribe brings everything you need to grow your career-under one roof. From discovering internships and job opportunities to upskilling through industry-backed courses and collaborative projects, our platform offers a seamless experience. No more juggling multiple sites-just one powerful solution to learn, connect, and succeed.",
  },
  {
    id: "support",
    image: "/images/feature-support.png",
    title: "Comprehensive\nCustomer Support",
    description:
      "At Career Tribe, we're committed to your success. Our dedicated support team is always ready to assist-whether you need help navigating the platform, finding the right opportunity, or preparing for your next big role. With responsive chat, email, and resource support, we're here whenever you need us.",
  },
  {
    id: "skills",
    image: "/images/feature-skills.png",
    title: "Expert-Led Skill\nDevelopment",
    description:
      "Level up with courses and workshops led by industry professionals. At Career Tribe, you'll gain hands-on experience in the most in-demand skills-from coding and design to marketing and business strategy. Stay ahead of the curve with content that's current, practical, and tailored to real career paths.",
  },
] as const;


export function Features() {
  return (
    <section id="features" className="w-full bg-white">
      <FadeIn className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            What We Offer
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            At Career Tribe, we provide a powerful blend of opportunities
            designed to kickstart your career. From curated internships and job
            placements through industry tie-ups to hands-on projects and skill
            development programs, we bridge the gap between education and
            employment. Whether you&apos;re looking to gain experience, build a
            network, or sharpen your skills, Career Tribe is your launchpad to
            success.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map((feature, index) => (
            <FadeIn key={feature.id} delay={index * 100} className="flex flex-col">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <Image
                  src={feature.image}
                  alt={feature.title.replace("\n", " ")}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw" />
              </div>
              <h3 className="font-heading mt-5 text-lg font-bold leading-snug text-foreground">
                {feature.title.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < feature.title.split("\n").length - 1 && <br />}
                  </span>
                ))}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}