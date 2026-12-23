"use client"

import { useEffect } from "react"
import DockNav, { type DockTab } from "./DockNav"
import { CarrinhoBotao } from "./Carrinho"
import { waLink } from "@/lib/contact"

const TABS: DockTab[] = [
  { label: "Catálogo", panel: { type: "split", items: [
    { title: "Jogos de sofá", desc: "Tricô e corda náutica", href: "#catalogo", img: "/media/p/28.webp" },
    { title: "Chaises", desc: "Para piscina e varanda", href: "#catalogo", img: "/media/p/22.webp" },
    { title: "Balanços", desc: "Gota e suspenso", href: "#catalogo", img: "/media/p/05.webp" },
  ] } },
  { label: "Acabamentos", panel: { type: "cards", items: [
    { title: "Trama sintética", desc: "Nosso carro-chefe", href: "#acabamentos", img: "/media/real/ac-trama.webp" },
    { title: "Corda Náutica", desc: "Resistente e elegante", href: "#acabamentos", img: "/media/real/ac-corda.webp" },
  ] } },
  { label: "Obras", href: "#obras" },
  { label: "Sobre", href: "#sobre" },
]

export default function Nav() {
  // logo e barra trocam de tom: claro sobre o hero e o rodapé (escuros), escuro sobre as seções brancas
  useEffect(() => {
    const f = () => {
      const claro = document.querySelector(".beneficios"), footer = document.querySelector("footer")
      if (!claro || !footer) return
      const y = 40
      document.documentElement.dataset.topo = claro.getBoundingClientRect().top <= y && footer.getBoundingClientRect().top > y ? "claro" : "escuro"
    }
    f()
    window.addEventListener("scroll", f, { passive: true })
    window.addEventListener("resize", f)
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f) }
  }, [])

  return (
    <>
      <a className="logo-canto" href="#inicio" aria-label="Web Morada Decor, voltar ao início">
        <picture className="logo-escuro"><source media="(max-width: 720px)" srcSet="/media/logo-icone-claro.png" /><img src="/media/logo-claro.png" alt="" /></picture>
        <picture className="logo-claro"><source media="(max-width: 720px)" srcSet="/media/logo-icone-cor.png" /><img src="/media/logo-cor.png" alt="" /></picture>
      </a>
      <DockNav tabs={TABS} extra={<CarrinhoBotao />} cta={{ label: "Orçamento", href: waLink("Olá! Quero um orçamento da Web Morada Decor."), external: true }} />
    </>
  )
}
