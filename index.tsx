import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";
import { Clients } from "@/components/site/Clients";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Andia Automation Solutions — Integración PLC y robótica industrial" },
      { name: "description", content: "Programación de PLC e integración de robots para líneas de producción optimizadas con estándar internacional." },
      { property: "og:title", content: "Andia Automation Solutions" },
      { property: "og:description", content: "Integración de sistemas automatizados complejos. Líneas de producción optimizadas a alto nivel." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <Clients />
      <Footer />
    </main>
  );
}
