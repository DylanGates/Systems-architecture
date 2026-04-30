import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Nexus Cart - State Management Showcase",
  description: "Compare Redux Toolkit vs Zustand in Next.js 15"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}