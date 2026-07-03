"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Minus, Plus, ShoppingBag } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { addToCart } from "@/app/actions/cart"
import { useCart } from "@/components/cart-provider"
import { authClient } from "@/lib/auth-client"

export function AddToCartButton({ productId }: { productId: number }) {
  const [quantity, setQuantity] = useState(1)
  const [isPending, startTransition] = useTransition()
  const { refresh } = useCart()
  const router = useRouter()
  const { data: session } = authClient.useSession()

  function handleAdd() {
    if (!session?.user) {
      toast.error("Inicia sesión para agregar productos", {
        action: { label: "Ingresar", onClick: () => router.push("/sign-in") },
      })
      return
    }
    startTransition(async () => {
      try {
        await addToCart(productId, quantity)
        await refresh()
        toast.success("Añadido a tu bolsa")
      } catch {
        toast.error("No se pudo agregar el producto")
      }
    })
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center rounded-sm border border-border">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-none"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          aria-label="Disminuir cantidad"
        >
          <Minus className="size-4" />
        </Button>
        <span className="w-10 text-center text-sm tabular-nums">{quantity}</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-none"
          onClick={() => setQuantity((q) => q + 1)}
          aria-label="Aumentar cantidad"
        >
          <Plus className="size-4" />
        </Button>
      </div>
      <Button
        onClick={handleAdd}
        disabled={isPending}
        size="lg"
        className="flex-1 gap-2 rounded-sm uppercase tracking-widest"
      >
        <ShoppingBag className="size-4" />
        {isPending ? "Añadiendo..." : "Añadir a la bolsa"}
      </Button>
    </div>
  )
}
