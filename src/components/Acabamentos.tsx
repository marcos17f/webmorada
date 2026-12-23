import { waLink } from "@/lib/contact"

const FOTOS = [
  { src: "ac-trama", t: "Trama sintética" },
  { src: "ac-corda", t: "Corda náutica" },
  { src: "ac-madeira", t: "Tampo em madeira" },
]

const ACABAMENTOS = [
  { t: "Corda Náutica" },
  { t: "Fibra Sintética" },
  { t: "Náutico" },
  { t: "Tecido Aquablock", d: "Impermeável" },
  { t: "Tricô Náutico", d: "Nosso carro-chefe" },
  { t: "Tela Sling" },
]

export default function Acabamentos() {
  return (
    <section id="acabamentos" className="acab">
      <div className="sec-head">
        <span className="label">Qualidade em cada detalhe</span>
        <h2>Materiais e acabamentos que unem beleza e resistência.</h2>
        <p>Você personaliza a composição de acordo com o ambiente, o estilo desejado e as necessidades funcionais do seu projeto.</p>
      </div>
      <ul className="acab-fotos">
        {FOTOS.map((f) => (
          <li key={f.src}><img src={`/media/real/${f.src}.webp`} alt={f.t} loading="lazy" /><span>{f.t}</span></li>
        ))}
      </ul>
      <ul className="acab-lista">
        {ACABAMENTOS.map((a) => (
          <li key={a.t}>
            <a href={waLink(`Olá! Quero saber mais sobre o acabamento ${a.t}.`)} target="_blank" rel="noopener noreferrer"><strong>{a.t}</strong>{a.d && <span>{a.d}</span>}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
