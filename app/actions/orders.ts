"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { cartItems, orders, products } from "@/lib/db/schema"
import { desc, eq } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export type CheckoutInput = {
  fullName: string
  address: string
  city: string
  postalCode: string
  phone?: string
}

export async function placeOrder(input: CheckoutInput) {
  const userId = await getUserId()

  const rows = await db
    .select({
      quantity: cartItems.quantity,
      productId: products.id,
      name: products.name,
      brand: products.brand,
      price: products.price,
      imageUrl: products.imageUrl,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, userId))

  if (rows.length === 0) {
    return { ok: false as const, error: "Tu carrito está vacío." }
  }

  const total = rows.reduce((sum, r) => sum + r.price * r.quantity, 0)

  const [order] = await db
    .insert(orders)
    .values({
      userId,
      total,
      status: "confirmado",
      fullName: input.fullName,
      address: input.address,
      city: input.city,
      postalCode: input.postalCode,
      phone: input.phone ?? null,
      items: rows,
    })
    .returning({ id: orders.id })

  await db.delete(cartItems).where(eq(cartItems.userId, userId))

  revalidatePath("/cart")
  revalidatePath("/account")
  return { ok: true as const, orderId: order.id }
}

export async function getOrders() {
  const userId = await getUserId()
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt))
}
