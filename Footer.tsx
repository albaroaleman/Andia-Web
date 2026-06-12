export function Footer() {
  return (
    <footer id="contacto" className="border-t border-border/60 pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold">Andia Automation Solutions</p>
          <ul className="flex flex-wrap gap-8 text-sm">
            <li><a href="#top" className="text-primary">Inicio</a></li>
            <li><a href="#nosotros" className="text-foreground/85 hover:text-foreground">Nosotros</a></li>
            <li><a href="#servicios" className="text-foreground/85 hover:text-foreground">Servicios</a></li>
            <li><a href="#contacto" className="text-foreground/85 hover:text-foreground">Contacto</a></li>
          </ul>
        </div>
        <hr className="my-8 border-border/60" />
        <div className="flex flex-col gap-3 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 Andia Automation Solutions. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="underline hover:text-foreground">Aviso legal</a>
            <a href="#" className="underline hover:text-foreground">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
