"use server"

import { db } from "@/lib/db"
import { products } from "@/lib/db/schema"
import { desc, eq } from "drizzle-orm"

export async function getProducts() {
  return db.select().from(products).orderBy(desc(products.featured), desc(products.createdAt))
}

export async function getFeaturedProducts() {
  return db.select().from(products).where(eq(products.featured, true)).limit(4)
}

export async function getProductById(id: number) {
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1)
  return rows[0] ?? null
}
