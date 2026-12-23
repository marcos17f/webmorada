import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const body = Inter({ subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "Web Morada Decor | Móveis artesanais em alumínio",
  description: "Móveis artesanais sob medida em alumínio para áreas internas e externas. Fábrica e loja em Sarandi - PR, atendimento para todo o Brasil.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={body.variable}>
      <body>{children}</body>
    </html>
  )
}
