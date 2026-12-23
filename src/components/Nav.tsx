"use client"

import DockNav, { type DockTab } from "./DockNav"
import { waLink } from "@/lib/contact"

const TABS: DockTab[] = [
  { label: "Catálogo", panel: { type: "split", items: [
    { title: "Jogos de sofá", desc: "Tricô e corda náutica", href: "#catalogo", img: "/media/p/28.webp" },
    { title: "Chaises", desc: "Para piscina e varanda", href: "#catalogo", img: "/media/p/22.webp" },
    { title: "Balanços", desc: "Gota e suspenso", href: "#catalogo", img: "/media/p/05.webp" },
  ] } },
  { label: "Acabamentos", panel: { type: "cards", items: [
    { title: "Tricô Náutico", desc: "Nosso carro-chefe", href: "#acabamentos", img: "/media/ac-trico.webp" },
    { title: "Corda Náutica", desc: "Resistente e elegante", href: "#acabamentos", img: "/media/ac-corda.webp" },
  ] } },
  { label: "Fábrica", href: "#fabrica" },
  { label: "Sobre", href: "#sobre" },
]

export default function Nav() {
  return <DockNav brand={{ label: "Web Morada", href: "#inicio" }} tabs={TABS} cta={{ label: "Orçamento", href: waLink("Olá! Quero um orçamento da Web Morada Decor."), external: true }} />
}
