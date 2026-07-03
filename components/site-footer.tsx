import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-serif text-2xl font-semibold tracking-[0.25em] text-primary">
              MAISON AURUM
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Fragancias artesanales de lujo, compuestas con los ingredientes más nobles para quienes
              buscan una firma olfativa inolvidable.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-primary">Comprar</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tienda" className="transition-colors hover:text-primary">
                  Todos los perfumes
                </Link>
              </li>
              <li>
                <Link href="/tienda?gender=women" className="transition-colors hover:text-primary">
                  Para ella
                </Link>
              </li>
              <li>
                <Link href="/tienda?gender=men" className="transition-colors hover:text-primary">
                  Para él
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-primary">Cuenta</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/sign-in" className="transition-colors hover:text-primary">
                  Iniciar sesión
                </Link>
              </li>
              <li>
                <Link href="/sign-up" className="transition-colors hover:text-primary">
                  Crear cuenta
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition-colors hover:text-primary">
                  Mis pedidos
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Maison Aurum. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
