import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Career Tribe terms and conditions of service.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="w-full bg-white">
      <section className="relative overflow-hidden w-full" style={{ backgroundColor: "#FBE6F3" }}>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 relative z-10">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground font-medium tracking-tight">
            Terms & Conditions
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
            Welcome to Career Tribe! These Terms & Conditions (&quot;Terms&quot;) govern your use of our platform and services. By accessing or using Career Tribe, you agree to comply with and be bound by these Terms. Please read them carefully.
          </p>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
            <p className="mt-2 leading-relaxed">
              By using the Career Tribe platform, you agree to comply with these Terms and all applicable laws and regulations. If you do not agree to these Terms, please refrain from using the platform.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">2. User Registration</h2>
            <p className="mt-2 leading-relaxed">
              To access certain features of Career Tribe, you may need to create an account. You agree to provide accurate, current, and complete information during the registration process and to update it as necessary. You are responsible for maintaining the confidentiality of your account credentials.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">3. Use of Platform</h2>
            <p className="mt-2 leading-relaxed">
              You agree to use the platform solely for lawful purposes and in accordance with our guidelines. You are prohibited from:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>Using the platform for any unlawful or harmful activities.</li>
              <li>Uploading or sharing content that is illegal, offensive, or violates the rights of others.</li>
              <li>Impersonating any person or entity, or falsely stating or misrepresenting your affiliation with any person or entity.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">4. Privacy and Data Protection</h2>
            <p className="mt-2 leading-relaxed">
              Your privacy is important to us. By using the platform, you consent to our Privacy Policy, which outlines how we collect, use, and protect your personal data. Please review our Privacy Policy for further information.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">5. Intellectual Property</h2>
            <p className="mt-2 leading-relaxed">
              The content, features, and functionality of the platform, including but not limited to text, graphics, logos, and software, are owned by Career Tribe or its licensors and are protected by intellectual property laws. You may not use, reproduce, or distribute any of the platform&apos;s content without prior permission.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">6. Third-Party Links and Services</h2>
            <p className="mt-2 leading-relaxed">
              Career Tribe may provide links to third-party websites, services, or content. We are not responsible for the accuracy, availability, or content of these third-party sites or services. Your interactions with third parties are solely at your own risk.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">7. Job and Internship Opportunities</h2>
            <p className="mt-2 leading-relaxed">
              Career Tribe connects users with potential job and internship opportunities through industry collaborations. While we strive to provide accurate and relevant listings, we do not guarantee employment or job placement.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">8. Limitation of Liability</h2>
            <p className="mt-2 leading-relaxed">
              Career Tribe is not liable for any damages, losses, or liabilities arising from your use or inability to use the platform, including errors, interruptions, or delays in service.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">9. Modifications to the Terms</h2>
            <p className="mt-2 leading-relaxed">
              We may update or modify these Terms from time to time. Changes will be effective immediately upon posting on the platform. You are encouraged to review the Terms periodically to stay informed of any updates.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">10. Termination</h2>
            <p className="mt-2 leading-relaxed">
              Career Tribe reserves the right to suspend or terminate your access to the platform at any time for violations of these Terms or for any other reason, without notice.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">11. Governing Law</h2>
            <p className="mt-2 leading-relaxed">
              These Terms will be governed by and construed in accordance with the laws of Republic of India, without regard to its conflict of law principles.
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">12. Contact Us</h2>
            <p className="mt-2 leading-relaxed">
              If you have any questions or concerns about these Terms, please contact us at team@careertribe.co.in
            </p>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-foreground">13. Disclaimer of Liability</h2>
            <p className="mt-2 leading-relaxed">
              While Career Tribe strives to provide a safe and reliable platform, we are not responsible for any accidents, injuries, losses, damages, or other issues that may occur as a result of using our services. This includes, but is not limited to, issues related to job or internship placements, collaborations, third-party services, or technical problems on the platform. By using Career Tribe, you acknowledge that you do so at your own risk, and Career Tribe is not liable for any adverse outcomes that may result from your use of the platform.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}