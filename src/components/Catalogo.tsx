"use client"

import { useRef, useState } from "react"
import { CATEGORIAS, PRODUTOS, type Produto } from "@/lib/produtos"
import { DETALHES } from "@/lib/detalhes"
import { carrinho } from "@/lib/carrinho"
import { waLink } from "@/lib/contact"

const PASSO = 12

export default function Catalogo() {
  const [cat, setCat] = useState("Todos")
  const [qtd, setQtd] = useState(PASSO)
  const lista = cat === "Todos" ? PRODUTOS : PRODUTOS.filter((p) => p.categoria === cat)
  const dlg = useRef<HTMLDialogElement>(null)
  const [aberto, setAberto] = useState<Produto | null>(null)
  const [n, setN] = useState(1)
  const [ok, setOk] = useState(false)
  const abrir = (p: Produto) => { setAberto(p); setN(1); setOk(false); dlg.current?.showModal() }

  return (
    <section id="catalogo" className="catalogo">
      <div className="sec-head">
        <span className="label">Catálogo · {PRODUTOS.length} peças</span>
        <h2>Escolha a peça, a gente personaliza.</h2>
        <p>Medidas, cores e acabamentos sob consulta. Toque em uma peça para ver os detalhes, monte seu carrinho e envie tudo pelo WhatsApp.</p>
      </div>

      <div className="cat-chips" role="group" aria-label="Filtrar por categoria">
        {["Todos", ...CATEGORIAS].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setQtd(PASSO) }}>{c}</button>
        ))}
      </div>

      <ul className="cat-grid">
        {lista.slice(0, qtd).map((p) => (
          <li key={p.id} className="prod">
            <button type="button" onClick={() => abrir(p)}>
              <div className="prod-img"><img src={`/media/p/${p.id}.webp`} alt={p.nome} loading="lazy" /></div>
              <small>{p.categoria}</small>
              <strong>{p.nome}</strong>
              <span className="mini">Ver detalhes</span>
            </button>
          </li>
        ))}
      </ul>

      {qtd < lista.length && (
        <button type="button" className="btn cat-more" onClick={() => setQtd(qtd + PASSO)}>Ver mais peças</button>
      )}

      <dialog ref={dlg} className="prod-dlg" aria-label={aberto?.nome} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        {aberto && (
          <div className="pd-in">
            <button type="button" className="pd-x" onClick={() => dlg.current?.close()} aria-label="Fechar">×</button>
            <div className="pd-img"><img src={`/media/p/${aberto.id}.webp`} alt={aberto.nome} /></div>
            <div className="pd-txt">
              <small>{aberto.categoria}</small>
              <h3>{aberto.nome}</h3>
              <div className="pd-acoes">
                <div className="qtd">
                  <button type="button" onClick={() => setN(Math.max(1, n - 1))} aria-label="Diminuir">−</button>
                  <span aria-live="polite">{n}</span>
                  <button type="button" onClick={() => setN(n + 1)} aria-label="Aumentar">+</button>
                </div>
                <button type="button" className="btn dark" onClick={() => { carrinho.add(aberto.id, n); setOk(true) }}>{ok ? "Adicionado ✓" : "Adicionar ao carrinho"}</button>
              </div>
              {ok && <button type="button" className="pd-ver" onClick={() => { dlg.current?.close(); carrinho.abrir() }}>Ver carrinho</button>}
              <a className="pd-wa" href={waLink(`Olá! Quero um orçamento do produto: ${aberto.nome}.`)} target="_blank" rel="noopener noreferrer">Ou pedir só esta peça pelo WhatsApp</a>
              <div className="pd-desc">
                {(DETALHES[aberto.id] ?? []).map((l, i) => (l.endsWith(":") ? <h4 key={i}>{l}</h4> : <p key={i}>{l}</p>))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
