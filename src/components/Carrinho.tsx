"use client"

import { useEffect, useRef } from "react"
import { PRODUTOS } from "@/lib/produtos"
import { carrinho, useCarrinho } from "@/lib/carrinho"
import { waLink } from "@/lib/contact"

export function CarrinhoBotao() {
  const total = useCarrinho().reduce((s, i) => s + i.qtd, 0)
  return (
    <button type="button" className="dk-extra" onClick={carrinho.abrir} aria-label={`Carrinho, ${total} ${total === 1 ? "peça" : "peças"}`}>
      Carrinho{total > 0 && <span>{total}</span>}
    </button>
  )
}

export default function Carrinho() {
  const ref = useRef<HTMLDialogElement>(null)
  const itens = useCarrinho()

  useEffect(() => {
    const abrir = () => ref.current?.showModal()
    window.addEventListener("carrinho:abrir", abrir)
    return () => window.removeEventListener("carrinho:abrir", abrir)
  }, [])

  const linhas = itens.map((i) => ({ ...i, p: PRODUTOS.find((p) => p.id === i.id) })).filter((l) => l.p)
  const msg = `Olá! Quero um orçamento destas peças da Web Morada Decor:\n${linhas.map((l) => `• ${l.qtd}x ${l.p!.nome}`).join("\n")}`

  return (
    <dialog ref={ref} className="carrinho" aria-label="Carrinho" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className="car-in">
        <header>
          <h2>Carrinho</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Fechar carrinho">×</button>
        </header>
        {linhas.length === 0 ? (
          <p className="car-vazio">Seu carrinho está vazio. Escolha as peças no catálogo e envie tudo de uma vez pelo WhatsApp.</p>
        ) : (
          <ul className="car-lista">
            {linhas.map((l) => (
              <li key={l.id}>
                <img src={`/media/p/${l.id}.webp`} alt="" />
                <div>
                  <strong>{l.p!.nome}</strong>
                  <div className="qtd">
                    <button type="button" onClick={() => carrinho.set(l.id, l.qtd - 1)} aria-label="Diminuir">−</button>
                    <span aria-live="polite">{l.qtd}</span>
                    <button type="button" onClick={() => carrinho.set(l.id, l.qtd + 1)} aria-label="Aumentar">+</button>
                    <button type="button" className="car-rem" onClick={() => carrinho.set(l.id, 0)}>Remover</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        {linhas.length > 0 && (
          <footer>
            <p>Os valores são passados pela nossa equipe no WhatsApp, com medidas, cores e acabamentos do seu jeito.</p>
            <a className="btn dark" href={waLink(msg)} target="_blank" rel="noopener noreferrer">Finalizar pelo WhatsApp</a>
            <button type="button" className="car-limpar" onClick={carrinho.limpar}>Esvaziar carrinho</button>
          </footer>
        )}
      </div>
    </dialog>
  )
}
