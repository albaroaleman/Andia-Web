import { Linkedin } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-4 left-1/2 z-50 w-[min(1100px,calc(100%-2rem))] -translate-x-1/2 rounded-full border border-white/10 bg-white/10 px-5 py-2.5 backdrop-blur-md">
      <nav className="flex items-center justify-between gap-6">
        <a href="#top" className="text-sm font-semibold text-foreground whitespace-nowrap">
          Andia Automation Solutions
        </a>
        <ul className="hidden items-center gap-8 text-sm text-foreground/85 md:flex">
          <li><a href="#servicios" className="hover:text-foreground">Servicios</a></li>
          <li><a href="#nosotros" className="hover:text-foreground">Nosotros</a></li>
          <li><a href="#contacto" className="hover:text-foreground">Contacto</a></li>
        </ul>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="LinkedIn" className="hidden text-foreground/80 hover:text-foreground sm:block">
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#contacto"
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Cotiza tu proyecto
          </a>
        </div>
      </nav>
    </header>
  );
}
