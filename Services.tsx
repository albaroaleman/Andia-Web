import plc from "@/assets/plc-cabinet.jpg";
import eng from "@/assets/engineer-plc.jpg";
import code from "@/assets/ladder-code.jpg";
import test from "@/assets/test-panel.jpg";
import kuka from "@/assets/kuka-robot.jpg";
import tablet from "@/assets/engineer-tablet.jpg";

const items = [
  { img: plc, title: "Componentes de alta calidad.", desc: "Programamos con la estructura que exige cada componente previamente diseñado para la ejecución de sus procesos." },
  { img: eng, title: "Siemens y Allen-Bradley nativos", desc: "Trabajamos con TIA Portal, Step 7 y RSLogix como principales lenguajes de programación." },
  { img: code, title: "Alto nivel de estandarización.", desc: "Escribimos bloques organizados y comentados. El siguiente técnico entiende el código sin llamarte." },
  { img: test, title: "Validación en banco de pruebas", desc: "Simulamos el programa antes de tocarlo en planta. Así reducimos paradas y sorpresas." },
  { img: kuka, title: "Integración con robots y drives", desc: "Coordinamos PLC con robots KUKA, ABB y variadores de velocidad en un solo lazo." },
  { img: tablet, title: "Puesta en marcha sin rodeos", desc: "Desde la primera conexión hasta el último sensor ajustado, dejamos la línea completamente integrada." },
];

export function Services() {
  return (
    <section id="servicios" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <h2 className="text-4xl leading-[1.1] sm:text-5xl">
            Diseñamos y aplicamos estándares PLC
          </h2>
          <div className="max-w-md md:pt-3">
            <p className="text-sm leading-relaxed text-muted-foreground">
              No escribimos código que funcione por casualidad. Cada línea está
              optimizada bajo un estándar previamente definido.
            </p>
            <a
              href="#contacto"
              className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Ver servicios de plc
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <article key={it.title} className="overflow-hidden rounded-xl bg-card">
              <img
                src={it.img}
                alt={it.title}
                width={800}
                height={600}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold">{it.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{it.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
