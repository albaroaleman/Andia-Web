import heroImg from "@/assets/hero-robot.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="max-w-5xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Integración de sistemas automatizados complejos.
          <br />
          Líneas de producción optimizadas a alto nivel.
        </h1>

        <div className="mt-12 grid items-end gap-10 md:grid-cols-2">
          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Programación de PLC e integración de robots para que las líneas de
              montaje en planta respondan a los desafíos del mercado actual.
            </p>
            <a
              href="#contacto"
              className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Cotiza tu proyecto
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src={heroImg}
              alt="Robot industrial soldando carrocería en línea de producción"
              width={1280}
              height={896}
              className="h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
