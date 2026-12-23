const ITENS = [
  "Frete grátis para Maringá, Sarandi e região",
  "Atendimento online via WhatsApp",
  "Produtos personalizáveis",
  "Parcelamento em até 10x no cartão sem juros",
  "Desconto especial no PIX à vista",
]

export default function Beneficios() {
  return (
    <ul className="beneficios" aria-label="Vantagens">
      {ITENS.map((t) => <li key={t}>{t}</li>)}
    </ul>
  )
}
