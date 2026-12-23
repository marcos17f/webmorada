"use client"

import { useState } from "react"
import { CNPJ, ENDERECO, INSTAGRAM, MAPS, waLink } from "@/lib/contact"

export default function Footer() {
  const [nome, setNome] = useState("")

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Olá! Sou ${nome.trim() || "um cliente"} e quero criar um projeto exclusivo com a Web Morada Decor.`
    window.open(waLink(msg), "_blank", "noopener,noreferrer")
  }

  return (
    <footer className="footer" id="contato">
      <div className="f-cols">
        <div>
          <h4>Loja e fábrica</h4>
          <p>{ENDERECO}</p>
          <a href={MAPS} target="_blank" rel="noopener noreferrer">Calcular rota</a>
        </div>
        <div>
          <h4>Atendimento</h4>
          <a href={waLink("Olá! Vim pelo site da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <p className="dim">Para todo o Brasil</p>
        </div>
        <div>
          <h4>Siga</h4>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <form className="f-form" onSubmit={enviar}>
          <h4>Vamos criar algo único juntos</h4>
          <p className="dim">Diga seu nome e continue a conversa pelo WhatsApp. Rápido, seguro e sem compromisso.</p>
          <div className="f-input">
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" aria-label="Seu nome" autoComplete="name" />
            <button type="submit" className="pill dark"><i>+</i> Enviar</button>
          </div>
        </form>
      </div>

      <div className="f-line">
        <span>© {new Date().getFullYear()} Web Morada Decor · CNPJ {CNPJ}</span>
        <span style={{ opacity: 0.6 }}>Desenvolvido por <b>MarcosLab</b></span>
        <a href="#inicio" className="bracket">[ Voltar ao topo ]</a>
      </div>

      <div className="f-word" aria-hidden="true"><span>Morada</span></div>
    </footer>
  )
}
