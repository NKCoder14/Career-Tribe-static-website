import Image from "next/image";
import { FOOTER_CONTACT, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer id="footer" className="w-full">
      <div className="bg-brand-gold">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Career Tribe logo"
              width={60}
              height={60}
              className="h-[60px] w-[60px] rounded-full object-contain" />
            <div className="flex flex-col leading-tight">
              <span className="font-heading text-xl font-bold text-foreground">
                Career Tribe
              </span>
              <span className="text-sm text-foreground/70 italic">
                Your Journey Starts Here
              </span>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full bg-foreground/10" />
        </div>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h3 className="font-heading text-lg font-bold text-foreground mb-6">
            Contact
          </h3>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-6">
              <div>
                {FOOTER_CONTACT.address.map((line, i) => (
                  <p key={i} className="text-sm text-foreground/80 leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground/80 mb-1">
                  General Inquiries:
                </p>
                <a href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, "")}`}
                  className="text-sm text-foreground/80 underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-foreground">
                  {FOOTER_CONTACT.phone}
                </a>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground/80 mb-1">
                For Any Enquiries:
              </p>
              <a href={`mailto:${FOOTER_CONTACT.email}`}
                className="text-sm text-foreground/80 underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-foreground">
                {FOOTER_CONTACT.email}
              </a>
            </div>
            <div className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-foreground/80 underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground w-fit">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-brand-gold-dark">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-white/90">
            © {new Date().getFullYear()} by Career Tribe.
          </p>
        </div>
      </div>
    </footer>
  );
}