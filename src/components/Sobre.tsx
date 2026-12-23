const DESTAQUES = [
  { n: "12 anos de história", d: "Tradição, experiência e paixão pelo que fazemos." },
  { n: "Projetos sob medida", d: "Peças exclusivas criadas para o seu espaço." },
  { n: "Atendimento para todo o Brasil", d: "Entregamos qualidade e exclusividade em cada região do país." },
]

export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="sobre-txt">
        <span className="label">Sobre a Web Morada Decor</span>
        <h2>Conheça a Web Morada Decor</h2>
        <p>Há 12 anos, a Web Morada Decor transforma ideias em móveis artesanais que unem beleza, resistência e funcionalidade. Somos especializados em móveis para áreas internas e externas, desenvolvendo e comercializando peças exclusivas para clientes em todo o Brasil.</p>
        <p>Nascemos em Sarandi - PR, perto de Maringá. Atendemos a região com entrega própria e enviamos para todo o país. Nos destacamos pelo design autoral, pela qualidade em cada detalhe, pela personalização de verdade e pelo atendimento próximo e consultivo, que entende e valoriza cada projeto.</p>
        <dl className="sobre-nums">
          {DESTAQUES.map((x) => <div key={x.n}><dt>{x.n}</dt><dd>{x.d}</dd></div>)}
        </dl>
        <blockquote>Cada ambiente conta uma história, e nós criamos móveis para que a sua história seja vivida com sofisticação, conforto e exclusividade.</blockquote>
      </div>
      <img className="sobre-img" src="/media/real/showroom.webp" alt="Showroom da Web Morada Decor com mesa de madeira e cadeiras de corda" loading="lazy" />
    </section>
  )
}
