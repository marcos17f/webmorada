"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const DESTAQUES = [
  { n: "12 anos", d: "de história, tradição e experiência" },
  { n: "Sob medida", d: "peças exclusivas criadas para o seu espaço" },
  { n: "Todo o Brasil", d: "entregamos em cada região do país" },
]

export default function Sobre() {
  const root = useRef<HTMLElement>(null)

  // As fotos flutuam em velocidades diferentes enquanto o texto acende.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".float").forEach((el, i) => {
        gsap.to(el, { yPercent: i % 2 ? -22 : 18, rotate: i % 2 ? -4 : 5, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="sobre" className="sobre" ref={root}>
      <span className="bracket">[ Sobre a Web Morada Decor ]</span>
      <h2 data-words>Cada ambiente conta uma história</h2>
      <p className="sobre-p" data-reveal>
        Há 12 anos transformamos ideias em móveis artesanais que unem beleza, resistência e funcionalidade. Design autoral, personalização de verdade e um atendimento próximo, que entende cada projeto.
      </p>
      <dl className="sobre-nums">
        {DESTAQUES.map((x) => (
          <div key={x.n} data-reveal><dt>{x.n}</dt><dd>{x.d}</dd></div>
        ))}
      </dl>
      <img className="float f1" src="/media/c-daybed.jpg" alt="" width={260} height={460} />
      <img className="float f2" src="/media/c-balanco.jpg" alt="" width={220} height={390} />
      <img className="float f3" src="/media/c-mesa.jpg" alt="" width={200} height={355} />
    </section>
  )
}
