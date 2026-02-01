import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "TerraTech - Smart Crop Advisory Platform",
  description:
    "AI-powered smart farming platform for Indian farmers. Get crop recommendations, pest control advice, and optimize your agricultural yields.",
  keywords: ["farming", "agriculture", "crop advisory", "smart farming", "AI", "India"],
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#2D7C4C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
