"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { waLink } from "@/lib/contact"

const CENAS = [
  { src: "/media/real/hero-1.webp", alt: "Sofá modular branco no deck de uma casa com jardim", txt: "Projetos personalizados em móveis artesanais para áreas internas e externas." },
  { src: "/media/real/hero-2.webp", alt: "Poltronas de corda e mesa lateral ao lado da piscina", txt: "Poltronas de corda à beira da piscina." },
  { src: "/media/real/hero-3.webp", alt: "Poltronas com almofadas verdes na varanda gourmet", txt: "Varandas e áreas gourmet sob medida." },
  { src: "/media/real/hero-4.webp", alt: "Chaises e sofá no deck entre a piscina e o gramado", txt: "Do deck ao gramado, feitos para sol e chuva." },
]

// silhuetas (viewBox 100x100) que moldam a foto em cada troca: sofá, mesa, espreguiçadeira
const svg = (corpo: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><g fill='#000'>${corpo}</g></svg>`)}")`
const MOLDES = [
  svg("<rect x='14' y='28' width='72' height='28' rx='7'/><rect x='8' y='50' width='84' height='18' rx='5'/><rect x='3' y='38' width='16' height='32' rx='7'/><rect x='81' y='38' width='16' height='32' rx='7'/><rect x='12' y='68' width='5' height='9' rx='1.5'/><rect x='83' y='68' width='5' height='9' rx='1.5'/>"),
  svg("<rect x='4' y='38' width='92' height='9' rx='3'/><rect x='10' y='46' width='80' height='5' rx='1'/><rect x='12' y='50' width='6' height='36' rx='2'/><rect x='82' y='50' width='6' height='36' rx='2'/><rect x='44' y='22' width='12' height='16' rx='5'/><circle cx='50' cy='20' r='7'/>"),
  svg("<path d='M6 50 H66 L86 18 Q89 14 93 17 Q96 20 94 24 L72 60 H6 Q2 60 2 55 Q2 50 6 50 Z'/><rect x='10' y='58' width='5' height='16' rx='1.5'/><rect x='62' y='58' width='5' height='16' rx='1.5'/>"),
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  // Mesma mecânica do hero da NX Boats, mas com móveis no lugar do círculo: o hero fica preso,
  // a cena atual encolhe até a silhueta de um móvel, a próxima nasce dentro dela e se espalha pela tela.
  // A máscara é a silhueta (--molde, tamanho --m) somada a um degradê radial esfumado (raio --r, borda --f)
  // que escurece a tela das bordas para o centro sem desenhar um círculo nítido.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = root.current!
    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>(".cena-img")
      const txts = gsap.utils.toArray<HTMLElement>(".cena-txt")
      const num = el.querySelector<HTMLElement>(".cena-num")!
      // m = tamanho da silhueta; R = raio do círculo que cobre a tela inteira
      const m = () => Math.min(window.innerWidth * 0.8, window.innerHeight * 0.62)
      const R = () => Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40
      // F = largura do esfumado; o raio vai até -F para o degradê sumir por completo
      const F = () => Math.max(window.innerWidth, window.innerHeight) * 0.35
      const px = (n: number) => `${n}px`
      gsap.set(imgs, { "--f": () => px(F()) })

      gsap.set(txts.slice(1), { autoAlpha: 0, y: 40 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el, start: "top top", end: `+=${(CENAS.length - 1) * 100}%`, scrub: 0.6, pin: true, invalidateOnRefresh: true,
          onUpdate: (st) => { num.textContent = String(Math.round(st.progress * (CENAS.length - 1)) + 1).padStart(2, "0") },
        },
      })

      for (let i = 1; i < imgs.length; i++) {
        const A = imgs[i - 1], B = imgs[i], t = `c${i}`
        tl.addLabel(t, i === 1 ? 0 : ">")
          .set(imgs.slice(0, Math.max(0, i - 1)), { autoAlpha: 0 }, t)
          .to(txts[i - 1], { autoAlpha: 0, y: -40, duration: 0.5 }, t)
          .set([A, B], { "--molde": MOLDES[i - 1] }, t)
          .fromTo(A, { "--r": () => px(R()), "--m": () => px(m() * 1.6) }, { "--r": () => px(-F()), "--m": () => px(m()), duration: 1.2, ease: "power2.inOut" }, t)
          .fromTo(B, { "--r": () => px(-F()), "--m": "0px" }, { "--m": () => px(m()), duration: 0.5, ease: "power2.out" }, `${t}+=1.1`)
          .to(B, { "--r": () => px(R()), "--m": () => px(m() * 1.6), duration: 1.2, ease: "power2.inOut" }, `${t}+=1.6`)
          .fromTo(B, { scale: 1.15 }, { scale: 1, duration: 1.2, ease: "none" }, `${t}+=1.6`)
          .to(txts[i], { autoAlpha: 1, y: 0, duration: 0.6 }, `${t}+=2.4`)
      }
      tl.to({}, { duration: 0.5 })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" className="hero" ref={root}>
      {CENAS.map((s, i) => (
        <img key={s.src} className="cena-img" src={s.src} alt={i === 0 ? s.alt : ""} fetchPriority={i === 0 ? "high" : "low"} />
      ))}
      <div className="hero-txt">
        {CENAS.map((s, i) => i === 0
          ? <h1 key={s.src} className="cena-txt">{s.txt}</h1>
          : <p key={s.src} className="cena-txt" aria-hidden="true">{s.txt}</p>)}
        <p className="hero-sub">Design exclusivo, feito para durar. Atendimento consultivo e personalizado via WhatsApp.</p>
        <div className="hero-ctas">
          <a className="btn light" href={waLink("Olá! Quero solicitar um projeto da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
          <a className="btn ghost" href="#obras">Ver obras entregues</a>
        </div>
      </div>
      <p className="hero-cont" aria-hidden="true"><span className="cena-num">01</span> / {String(CENAS.length).padStart(2, "0")} · role para ver</p>
    </section>
  )
}
