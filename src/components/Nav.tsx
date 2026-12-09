"use client"

import DockNav, { type DockTab } from "./DockNav"
import { waLink } from "@/lib/contact"

const TABS: DockTab[] = [
  { label: "Joalheria", panel: { type: "split", items: [
    { title: "Pulseiras em ouro", desc: "Joalheria", href: "#joalheria", img: "/media/j6.jpg" },
    { title: "Colares", desc: "Joalheria", href: "#joalheria", img: "/media/j1.jpg" },
    { title: "Relógios", desc: "Relojoaria", href: "#joalheria", img: "/media/j5.jpg" },
  ] } },
  { label: "Salão", panel: { type: "cards", items: [
    { title: "Escovas e cuidados", desc: "Assinatura Brilhante", href: "#salao", img: "/media/s1.jpg" },
    { title: "Beleza completa", desc: "Do começo ao fim", href: "#salao", img: "/media/s2.jpg" },
  ] } },
  { label: "Sobre", href: "#sobre" },
]

export default function Nav() {
  return <DockNav brand={{ label: "Brilhante", href: "#inicio" }} tabs={TABS} cta={{ label: "Agendar", href: waLink("Olá! Quero agendar minha experiência na Brilhante Conceito."), external: true }} />
}
