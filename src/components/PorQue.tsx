import { waLink } from "@/lib/contact"

const ITENS = [
  "Móveis em alumínio",
  "Pintura eletrostática",
  "Material resistente para área externa",
  "Projetos sob medida",
  "Garantia de 12 meses por defeito de fabricação",
  "Opções de cores",
  "Capas de proteção para os móveis",
  "Novas capas para renovar o ambiente",
]

export default function PorQue() {
  return (
    <section id="porque" className="porque">
      <div className="sec-head">
        <span className="label">Por que escolher a Web Morada Decor?</span>
        <h2>Você não compra apenas móveis. Investe em um projeto exclusivo.</h2>
        <p>Feito para durar, com materiais premium e um ótimo acabamento. Cada detalhe é pensado para entregar beleza, conforto e resistência em ambientes internos e externos.</p>
      </div>
      <ul className="porque-lista">
        {ITENS.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <a className="btn dark" href={waLink("Olá! Quero um atendimento consultivo da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
    </section>
  )
}
