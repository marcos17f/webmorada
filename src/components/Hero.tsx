"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { waLink } from "@/lib/contact"

const BENEFICIOS = ["Frete grátis para Maringá, Sarandi e região", "Atendimento online via WhatsApp", "Produtos personalizáveis", "Até 10x sem juros no cartão", "Desconto especial no PIX à vista"]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ctx = gsap.context(() => {
      gsap.from(".hero-h .ln > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, delay: 0.1 })
      gsap.from(".hero-arch", { clipPath: "inset(100% 0 0 0 round 999px 999px 0 0)", duration: 1.4, ease: "power3.inOut", delay: 0.2 })
      gsap.from(".hero-side > *:not(.hero-h)", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.6 })
      // ao rolar, o arco se abre até virar retângulo e o vídeo afasta
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } })
      tl.to(".hero-arch", { borderRadius: "24px 24px 0 0", ease: "none" }, 0).to(".hero-arch video", { scale: 1.12, ease: "none" }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="inicio" className="hero" ref={root}>
      <div className="hero-side">
        <span className="bracket">[ Design exclusivo. Feito para durar. ]</span>
        <h1 className="hero-h">
          <span className="ln"><span>Móveis artesanais</span></span>
          <span className="ln"><span>para áreas internas</span></span>
          <span className="ln"><span><em>e externas.</em></span></span>
        </h1>
        <p>Projetos sob medida em alumínio, feitos na nossa fábrica em Sarandi - PR, com atendimento consultivo pelo WhatsApp.</p>
        <div className="hero-ctas">
          <a className="pill dark" href={waLink("Olá! Quero solicitar um projeto exclusivo da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Solicitar projeto <i>+</i></a>
          <a className="pill" href="#catalogo">Ver catálogo <i>+</i></a>
        </div>
        <span className="bracket hero-note">Há 12 anos · Fábrica e loja em Sarandi - PR · Entregamos em todo o Brasil</span>
      </div>

      <div className="hero-arch">
        <video src="/media/hero.mp4" poster="/media/hero.jpg" autoPlay muted loop playsInline preload="auto" aria-label="Produção artesanal: solda, armação, trama e costura" />
        <span className="hero-tag">Feito à mão, peça por peça</span>
      </div>

      <div className="marquee" aria-label="Benefícios">
        <div className="marquee-track">
          {[...BENEFICIOS, ...BENEFICIOS].map((b, i) => <span key={i} aria-hidden={i >= BENEFICIOS.length}>{b} <i>✦</i></span>)}
        </div>
      </div>
    </section>
  )
}
