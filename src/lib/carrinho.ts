import { useSyncExternalStore } from "react"

// Carrinho de orçamento (sem preço): guarda id + quantidade no navegador e avisa quem está ouvindo.
export type Item = { id: string; qtd: number }

const KEY = "wm-carrinho"
const vazio: Item[] = []
let itens: Item[] = vazio
let carregado = false
const subs = new Set<() => void>()

function carregar() {
  if (carregado) return
  carregado = true
  try {
    const salvo = JSON.parse(localStorage.getItem(KEY) || "[]")
    if (Array.isArray(salvo)) itens = salvo.filter((i) => typeof i?.id === "string" && Number.isInteger(i?.qtd) && i.qtd > 0)
  } catch {}
}

function salvar(novo: Item[]) {
  itens = novo
  try { localStorage.setItem(KEY, JSON.stringify(novo)) } catch {}
  subs.forEach((f) => f())
}

export const carrinho = {
  add(id: string, qtd = 1) {
    carregar()
    salvar(itens.some((i) => i.id === id) ? itens.map((i) => (i.id === id ? { ...i, qtd: i.qtd + qtd } : i)) : [...itens, { id, qtd }])
  },
  set(id: string, qtd: number) {
    carregar()
    salvar(qtd <= 0 ? itens.filter((i) => i.id !== id) : itens.map((i) => (i.id === id ? { ...i, qtd } : i)))
  },
  limpar: () => salvar(vazio),
  abrir: () => window.dispatchEvent(new Event("carrinho:abrir")),
}

export function useCarrinho() {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => { subs.delete(f) } },
    () => { carregar(); return itens },
    () => vazio,
  )
}
