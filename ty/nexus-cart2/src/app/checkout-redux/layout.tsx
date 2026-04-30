import { ReduxProvider } from "@/features/cart-redux/ReduxProvider"

export default function CheckoutReduxLayout({
  children
}: {
  children: React.ReactNode
}) {
  return <ReduxProvider>{children}</ReduxProvider>
}