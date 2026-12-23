"use client"

import { useState } from "react"
import { CATEGORIAS, PRODUTOS } from "@/lib/produtos"
import { waLink } from "@/lib/contact"

const PASSO = 12

export default function Catalogo() {
  const [cat, setCat] = useState("Todos")
  const [qtd, setQtd] = useState(PASSO)
  const lista = cat === "Todos" ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === cat)

  return (
    <section id="catalogo" className="catalogo">
      <div className="sec-head" data-reveal>
        <span className="bracket">[ Catálogo · {PRODUTOS.length} peças ]</span>
        <h2>Escolha a peça, <em>a gente personaliza.</em></h2>
        <p>Medidas, cores e acabamentos sob consulta. Toque em uma peça e peça seu orçamento pelo WhatsApp.</p>
      </div>

      <div className="cat-chips" role="group" aria-label="Filtrar por categoria">
        {["Todos", ...CATEGORIAS].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setQtd(PASSO) }}>{c}</button>
        ))}
      </div>

      <ul className="cat-grid">
        {lista.slice(0, qtd).map((p) => (
          <li key={p.id} className="prod">
            <a href={waLink(`Olá! Quero um orçamento do produto: ${p.nome}.`)} target="_blank" rel="noopener noreferrer">
              <div className="prod-img"><img src={`/media/p/${p.id}.webp`} alt={p.nome} loading="lazy" /></div>
              <small>{p.categoria}</small>
              <strong>{p.nome}</strong>
              <span className="mini">Pedir orçamento <i>+</i></span>
            </a>
          </li>
        ))}
      </ul>

      {qtd < lista.length && (
        <button type="button" className="pill cat-more" onClick={() => setQtd(qtd + PASSO)}>Ver mais peças <i>+</i></button>
      )}
    </section>
  )
}
