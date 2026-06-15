import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Career Tribe privacy policy — how we handle your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-white">
      <section className="relative overflow-hidden w-full" style={{ backgroundColor: "#FBE6F3" }}>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 relative z-10">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-medium tracking-tight">
            Privacy Policy
          </h1>
        </div>
        <div className="absolute bottom-0 right-0 w-full sm:w-[120%] md:w-[80%] lg:w-[60%] h-12 md:h-20 lg:h-24 pointer-events-none text-brand-gold">
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="w-full h-full fill-current"
            xmlns="http://www.w3.org/2000/svg">
            <path d="M0,100 C300,70 600,10 1000,0 L1000,100 Z" />
          </svg>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose prose-sm sm:prose-base prose-foreground max-w-none space-y-6 text-foreground/90">
          <p className="leading-relaxed">
            At Career Tribe, we respect your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard the information you provide to us through our platform.
          </p>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">1. Information We Collect</h2>
            <p className="mt-2 leading-relaxed">
              We collect personal information, such as your name, email address, phone number, educational background, and professional interests, to provide you with personalized career opportunities, internships, job recommendations, and skill development resources.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">2. How We Use Your Information</h2>
            <p className="mt-2 leading-relaxed">We use the information to:</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Enhance your experience on our platform</li>
              <li>Offer job and internship recommendations</li>
              <li>Help you connect with industry partners</li>
              <li>Send you updates about relevant opportunities, events, and features</li>
            </ul>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">3. Data Security</h2>
            <p className="mt-2 leading-relaxed">
              We implement industry-standard security measures to protect your data from unauthorized access, disclosure, alteration, or destruction.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">4. Sharing Your Information</h2>
            <p className="mt-2 leading-relaxed">
              We do not sell or rent your personal information. We may share data with trusted third-party partners (such as universities and industry employers) to deliver services like job placements and internships, only with your consent.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">5. Your Rights</h2>
            <p className="mt-2 leading-relaxed">
              You have the right to access, update, and delete your personal information. You can also opt out of receiving promotional communications at any time.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">6. Changes to This Privacy Policy</h2>
            <p className="mt-2 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be communicated through our platform and will be effective immediately upon posting.
            </p>
          </div>
          <p className="pt-4 leading-relaxed">
            By using Career Tribe, you consent to the terms outlined in this Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  );
}