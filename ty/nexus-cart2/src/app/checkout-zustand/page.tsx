"use client"

import { useState } from "react"
import { useCartStore } from "@/features/cart-zustand/useCartStore"
import { checkoutAction } from "@/features/shared/actions/checkout"
import { MOCK_PRODUCTS } from "@/features/shared/lib/types"
import { Button } from "@/features/shared/components/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/features/shared/components/card"
import { formatCurrency } from "@/features/shared/lib/utils"
import { Minus, Plus, ShoppingCart, Trash2, ArrowRight, CheckCircle } from "lucide-react"

export default function CheckoutZustandPage() {
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotal, getItemCount } = useCartStore()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const total = getTotal()
  const itemCount = getItemCount()

  const handleCheckout = async () => {
    setIsCheckingOut(true)
    try {
      const result = await checkoutAction({
        items: items.map(item => ({
          id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        })),
        customerId: "customer-demo-123"
      })
      
      if (result.success) {
        setOrderId(result.orderId)
        clearCart()
      }
    } finally {
      setIsCheckingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 to-slate-800 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center font-bold">
            Z
          </div>
          <div>
            <h1 className="text-3xl font-bold">Zustand + Server Actions</h1>
            <p className="text-slate-400 text-sm">
              State management via direct store mutations (Chalkboard pattern)
            </p>
          </div>
        </div>

        {orderId && (
          <div className="mb-6 p-4 bg-emerald-500/20 border border-emerald-500/50 rounded-lg flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-300">Order Confirmed!</p>
              <p className="text-sm text-slate-400">Order ID: {orderId}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Products Panel */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Available Products
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {MOCK_PRODUCTS.map(product => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 bg-slate-900 rounded-lg"
                >
                  <span className="text-3xl">{product.image}</span>
                  <div className="flex-1">
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-slate-400">{product.description}</p>
                    <p className="text-emerald-400 font-semibold mt-1">
                      {formatCurrency(product.price)}
                    </p>
                  </div>
                  <Button
                    onClick={() => addItem(product)}
                    variant="outline"
                    size="sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Cart Panel */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  Cart
                  <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">
                    {itemCount}
                  </span>
                </span>
                {items.length > 0 && (
                  <Button
                    onClick={clearCart}
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear
                  </Button>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {items.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Your cart is empty</p>
                  <p className="text-sm">Add products from the left panel</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map(item => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 p-3 bg-slate-900 rounded-lg"
                    >
                      <span className="text-2xl">{item.product.image}</span>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.product.name}</p>
                        <p className="text-slate-400 text-xs">
                          {formatCurrency(item.product.price)} each
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center font-mono">{item.quantity}</span>
                        <Button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button
                        onClick={() => removeItem(item.product.id)}
                        variant="ghost"
                        size="icon"
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className="flex-col gap-4 pt-4 border-t border-slate-700">
              <div className="flex justify-between w-full text-lg">
                <span>Total</span>
                <span className="font-bold text-emerald-400">{formatCurrency(total)}</span>
              </div>
              <Button 
                className="w-full bg-emerald-500 hover:bg-emerald-600" 
                size="lg"
                disabled={items.length === 0 || isCheckingOut}
                onClick={handleCheckout}
              >
                {isCheckingOut ? (
                  <>Processing...</>
                ) : (
                  <>
                    Checkout with Server Action
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}