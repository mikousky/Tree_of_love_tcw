import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, Truck, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { getFeaturedProducts } from "@/app/actions/products"

export default async function HomePage() {
  const featured = await getFeaturedProducts()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
            <div className="flex flex-col items-start">
              <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
                <Sparkles className="size-3.5" />
                Colección exclusiva
              </span>
              <h1 className="font-serif text-5xl leading-[1.05] text-balance text-foreground sm:text-6xl lg:text-7xl">
                El arte de la <span className="text-primary">fragancia</span>
              </h1>
              <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Descubre perfumes artesanales compuestos con ingredientes nobles. Cada esencia es una
                firma olfativa creada para perdurar en la memoria.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2 rounded-sm uppercase tracking-widest">
                  <Link href="/tienda">
                    Explorar tienda
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-sm uppercase tracking-widest"
                >
                  <Link href="/sign-up">Crear cuenta</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
              <Image
                src="/hero-perfume.png"
                alt="Perfume de lujo Maison Aurum"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Value props */}
        <section className="border-y border-border/60 bg-card/40">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              { icon: Sparkles, title: "Ingredientes nobles", desc: "Esencias seleccionadas de las mejores casas." },
              { icon: Truck, title: "Envío asegurado", desc: "Entrega elegante y protegida a tu puerta." },
              { icon: ShieldCheck, title: "100% auténtico", desc: "Garantía de originalidad en cada frasco." },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <f.icon className="mt-0.5 size-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-serif text-lg text-foreground">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="text-xs uppercase tracking-[0.35em] text-primary">Selección destacada</span>
            <h2 className="mt-3 font-serif text-4xl text-foreground">Nuestros favoritos</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg" className="rounded-sm uppercase tracking-widest">
              <Link href="/tienda">Ver toda la colección</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
