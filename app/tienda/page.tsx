import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { getProducts } from "@/app/actions/products"
import { cn } from "@/lib/utils"

const filters = [
  { value: "all", label: "Todos" },
  { value: "women", label: "Ella" },
  { value: "men", label: "Él" },
  { value: "unisex", label: "Unisex" },
]

export default async function TiendaPage({
  searchParams,
}: {
  searchParams: Promise<{ gender?: string }>
}) {
  const { gender } = await searchParams
  const active = gender ?? "all"
  const all = await getProducts()
  const products = active === "all" ? all : all.filter((p) => p.gender === active)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border/60 bg-card/40">
          <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
            <span className="text-xs uppercase tracking-[0.35em] text-primary">La colección</span>
            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">Nuestros perfumes</h1>
            <p className="mx-auto mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
              Explora fragancias creadas para cada personalidad y ocasión.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <Link
                key={f.value}
                href={f.value === "all" ? "/tienda" : `/tienda?gender=${f.value}`}
                className={cn(
                  "rounded-sm border px-5 py-2 text-xs uppercase tracking-widest transition-colors",
                  active === f.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                {f.label}
              </Link>
            ))}
          </div>

          {products.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">
              No hay perfumes en esta categoría por ahora.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
