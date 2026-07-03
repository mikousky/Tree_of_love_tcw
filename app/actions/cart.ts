"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { cartItems, products } from "@/lib/db/schema"
import { and, eq } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

export async function getCart() {
  const userId = await getUserId()
  const rows = await db
    .select({
      id: cartItems.id,
      quantity: cartItems.quantity,
      productId: products.id,
      name: products.name,
      brand: products.brand,
      price: products.price,
      imageUrl: products.imageUrl,
      sizeMl: products.sizeMl,
      stock: products.stock,
    })
    .from(cartItems)
    .innerJoin(products, eq(cartItems.productId, products.id))
    .where(eq(cartItems.userId, userId))
    .orderBy(cartItems.createdAt)
  return rows
}

export async function getCartCount() {
  try {
    const userId = await getUserId()
    const rows = await db
      .select({ quantity: cartItems.quantity })
      .from(cartItems)
      .where(eq(cartItems.userId, userId))
    return rows.reduce((sum, r) => sum + r.quantity, 0)
  } catch {
    return 0
  }
}

export async function addToCart(productId: number, quantity = 1) {
  const userId = await getUserId()
  const existing = await db
    .select()
    .from(cartItems)
    .where(and(eq(cartItems.userId, userId), eq(cartItems.productId, productId)))
    .limit(1)

  if (existing[0]) {
    await db
      .update(cartItems)
      .set({ quantity: existing[0].quantity + quantity })
      .where(and(eq(cartItems.id, existing[0].id), eq(cartItems.userId, userId)))
  } else {
    await db.insert(cartItems).values({ userId, productId, quantity })
  }
  revalidatePath("/cart")
  revalidatePath("/")
}

export async function updateCartQuantity(itemId: number, quantity: number) {
  const userId = await getUserId()
  if (quantity <= 0) {
    await db.delete(cartItems).where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)))
  } else {
    await db
      .update(cartItems)
      .set({ quantity })
      .where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)))
  }
  revalidatePath("/cart")
}

export async function removeFromCart(itemId: number) {
  const userId = await getUserId()
  await db.delete(cartItems).where(and(eq(cartItems.id, itemId), eq(cartItems.userId, userId)))
  revalidatePath("/cart")
}

export async function clearCart() {
  const userId = await getUserId()
  await db.delete(cartItems).where(eq(cartItems.userId, userId))
  revalidatePath("/cart")
}
