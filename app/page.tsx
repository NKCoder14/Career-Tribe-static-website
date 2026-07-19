import { Welcome, About, Features, Product, Plaython, Synapse, Clients, Promotional } from "@/components/sections";
import { Analytics } from "@vercel/analytics/next"

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Career Tribe",
            url: "https://careertribe.co.in",
            logo: "https://careertribe.co.in/logo.png",
          }),
        }}
      />
      <Analytics />
      <Welcome />
      <About />
      <Features />
      <Product />
      <Plaython />
      <Synapse />
      <Clients />
      <Promotional />
    </>
  );
}
