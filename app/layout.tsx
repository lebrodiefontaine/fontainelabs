import type React from "react"
import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Fontaine Labs | Consumer Mobile Apps",
  description:
    "Fontaine Labs builds polished consumer mobile applications for habits, relationships, and better everyday decisions.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-slate-900">{children}</body>
    </html>
  )
}
