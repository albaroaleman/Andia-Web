const logos = [
  "GARAGE", "GEARHEAD GARAGE CO.", "TorqueLab GARAGE", "CHECKERED FLAG MOTORS",
  "OVERDRIVE GARAGE", "METRO MOTOR SERVICE", "CHROME CREST MOTORS", "WRENCH & WHEEL CO.",
];

export function Clients() {
  return (
    <section id="nosotros" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">
          ──── Sectores clave
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="text-4xl leading-[1.1] sm:text-5xl">
            Principales<br />Clientes
          </h2>
          <div className="max-w-md md:pt-3">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Trabajamos con plantas de los sectores automotriz, aeronáutico y
              maquinaria pesada. Cada integración sigue un estándar internacional
              de calidad y precisión.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#servicios" className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90">Ver más sectores</a>
              <a href="#contacto" className="rounded-full border border-foreground/30 px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-foreground/5">Cotizar proyecto</a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {logos.map((name) => (
            <div key={name} className="flex h-36 items-center justify-center rounded-xl bg-card text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
