import { Welcome, About, Features, Product, Plaython, Synapse, Clients, Promotional } from "@/components/sections";
import { Analytics } from "@vercel/analytics/next"

export default function HomePage() {
  return (
    <>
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
