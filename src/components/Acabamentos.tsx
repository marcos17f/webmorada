import { waLink } from "@/lib/contact"

const ACABAMENTOS = [
  { key: "corda", t: "Corda Náutica" },
  { key: "trico", t: "Tricô Náutico", d: "Nosso carro-chefe" },
  { key: "fibra", t: "Fibra Sintética" },
  { key: "sling", t: "Tela Sling" },
  { key: "nautico", t: "Náutico" },
  { key: "aquablock", t: "Tecido Aquablock", d: "Impermeável" },
]

export default function Acabamentos() {
  return (
    <section id="acabamentos" className="acab">
      <div className="sec-head" data-reveal>
        <span className="bracket">[ Qualidade em cada detalhe ]</span>
        <h2>Materiais que unem beleza <em>e resistência.</em></h2>
        <p>Você escolhe a composição de acordo com o ambiente, o estilo e o uso do seu projeto.</p>
      </div>
      <div className="acab-grid">
        {ACABAMENTOS.map((a, i) => (
          <a key={a.key} className="acab-item" data-reveal href={waLink(`Olá! Quero saber mais sobre o acabamento ${a.t}.`)} target="_blank" rel="noopener noreferrer">
            <div className="acab-img"><img src={`/media/ac-${a.key}.webp`} alt={`Acabamento ${a.t}`} loading="lazy" /></div>
            <div className="acab-meta">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <strong>{a.t}</strong>
              {a.d && <small>{a.d}</small>}
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
