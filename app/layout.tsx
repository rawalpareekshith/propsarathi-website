import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import ScrollProgressBar from "@/components/ScrollProgressBar"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _playfairDisplay = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PropSarathi - Real Estate Advisor",
  description: "A specialised Real Estate Investment Portfolio Management Company",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ScrollProgressBar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
