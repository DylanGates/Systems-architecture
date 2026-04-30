"use server"

import { revalidatePath } from "next/cache"

export type CheckoutResult = 
  | { success: true; orderId: string }
  | { success: false; error: string }

interface CheckoutData {
  items: Array<{ id: string; quantity: number; price: number }>
  customerId: string
}

export async function checkoutAction(data: CheckoutData): Promise<CheckoutResult> {
  try {
    // Simulate ACID transaction with Postgres
    // In production: await prisma.$transaction([...])
    
    const total = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    console.log(`[Server Action] Checkout completed:`, {
      orderId,
      items: data.items.length,
      total,
      customerId: data.customerId
    })

    // Revalidate the checkout page to refresh server data
    revalidatePath("/checkout-redux")
    revalidatePath("/checkout-zustand")

    return { success: true, orderId }
  } catch (error) {
    console.error("[Server Action] Checkout failed:", error)
    return { success: false, error: "Failed to process checkout" }
  }
}