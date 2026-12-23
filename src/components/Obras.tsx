const OBRAS = [
  { n: 1, alt: "Sofá modular branco em deck de madeira" },
  { n: 2, alt: "Par de chaises em trama sintética no deck" },
  { n: 3, alt: "Poltronas e mesa de centro ao lado da piscina" },
  { n: 4, alt: "Chaises em frente ao gramado" },
  { n: 5, alt: "Mesa com ombrelone e cadeiras na área da piscina" },
  { n: 6, alt: "Espreguiçadeiras em piscina com borda de pedra" },
  { n: 7, alt: "Chaises com almofadas brancas sobre a piscina" },
  { n: 8, alt: "Conjunto de estar externo sob a varanda" },
  { n: 9, alt: "Espreguiçadeiras no gramado ao lado da piscina" },
]

export default function Obras() {
  return (
    <section id="obras" className="obras">
      <div className="sec-head">
        <span className="label">Obras entregues</span>
        <h2>Casas reais, móveis da nossa fábrica.</h2>
        <p>Projetos entregues de Sarandi e Maringá a Erechim (RS), Mairinque (SP) e Bataguassu (MS).</p>
      </div>
      <ul className="obras-grid">
        {OBRAS.map((o) => (
          <li key={o.n}><img src={`/media/real/obra-${o.n}.webp`} alt={o.alt} loading="lazy" /></li>
        ))}
      </ul>
      <div className="ambientes">
        <div><h3>Ambientes internos</h3><p>Soluções sofisticadas para área gourmet e espaços sociais confortáveis.</p></div>
        <div><h3>Ambientes externos</h3><p>Criamos móveis para área de lazer, varandas, áreas gourmet, jardins, lounges e espaços ao ar livre que inspiram bem-estar.</p></div>
      </div>
    </section>
  )
}
