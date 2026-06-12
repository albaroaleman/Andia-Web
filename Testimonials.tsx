import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";

const items = [
  { q: "La integración del robot de soldadura la hicieron en dos semanas, justo lo que prometieron. La línea no ha parado desde entonces.", name: "Ing. Ricardo Fuentes", role: "Supervisor de producción, sector automotriz", img: a1 },
  { q: "Necesitábamos reprogramar cuatro líneas de montaje sin detener la producción. Lo lograron en fines de semana programados.", name: "Lic. Mariana Ávila", role: "Gerente de proyectos, industria aeronáutica", img: a2 },
  { q: "El diagnóstico del PLC fue exacto. En 48 horas teníamos el reemplazo programado y la máquina operando.", name: "Sr. Carlos Mondragón", role: "Jefe de mantenimiento, maquinaria pesada", img: a3 },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">
          ──── Resultados reales
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="text-4xl leading-[1.1] sm:text-5xl">
            Más de 3 proyectos entregados con estándar internacional
          </h2>
          <div className="max-w-md md:pt-3">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Cada integración de PLC o robot que realizamos se mide contra un
              solo parámetro: que la línea funcione sin interrupciones desde el
              primer arranque.
            </p>
            <a
              href="#contacto"
              className="mt-6 inline-flex rounded-full border border-foreground/30 px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-foreground/5"
            >
              Convierte tu línea en el próximo caso
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((t) => (
            <article key={t.name} className="flex flex-col rounded-xl bg-card p-7">
              <Quote className="h-5 w-5 text-muted-foreground" />
              <p className="mt-4 flex-1 text-xs leading-relaxed text-foreground/85">{t.q}</p>
              <div className="mt-10 flex items-center gap-3">
                <img src={t.img} alt={t.name} width={48} height={48} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-semibold">{t.name}</p>
                  <p className="text-[11px] text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-2">
          <button aria-label="Anterior" className="rounded-md border border-border p-2 text-foreground/70 hover:bg-card">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button aria-label="Siguiente" className="rounded-md border border-border p-2 text-foreground/70 hover:bg-card">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
