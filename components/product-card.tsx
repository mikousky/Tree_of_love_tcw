import Link from "next/link"
import Image from "next/image"
import { formatPrice } from "@/lib/format"

type Product = {
  id: number
  name: string
  brand: string
  price: number
  imageUrl: string | null
  sizeMl: number
  gender: string
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/producto/${product.id}`} className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-secondary/40">
        <Image
          src={product.imageUrl || "/placeholder.svg?height=600&width=450&query=luxury%20perfume"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col items-center text-center">
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {product.brand}
        </span>
        <h3 className="mt-1 font-serif text-lg text-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <span className="mt-1 text-xs text-muted-foreground">{product.sizeMl} ml</span>
        <span className="mt-2 text-sm font-medium text-primary">{formatPrice(product.price)}</span>
      </div>
    </Link>
  )
}
