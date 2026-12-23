import { waLink } from "@/lib/contact"

const PONTOS = [
  { t: "Estrutura em alumínio", d: "Leve, resistente à corrosão e com pintura eletrostática de alta performance." },
  { t: "Feito para área externa", d: "Acabamentos pensados para áreas internas e externas, que mantêm a beleza por muito mais tempo." },
  { t: "Combinações sob medida", d: "Cores, texturas e acabamentos que refletem o seu estilo." },
]

const NUMEROS = [
  { n: "12", t: "meses", d: "de garantia por defeito de fabricação" },
  { n: "10x", t: "", d: "sem juros no cartão" },
  { n: "12", t: "anos", d: "fabricando móveis artesanais" },
]

export default function Fabrica() {
  return (
    <section id="fabrica" className="fabrica">
      <div className="fb-txt" data-reveal>
        <span className="bracket">[ Da nossa fábrica ]</span>
        <h2>Do alumínio <em>à última trama.</em></h2>
        <ul>
          {PONTOS.map((p) => <li key={p.t}><strong>{p.t}</strong><p>{p.d}</p></li>)}
        </ul>
        <a className="pill" href={waLink("Olá! Quero conhecer os móveis da fábrica Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Falar com a fábrica <i>+</i></a>
      </div>
      <div className="fb-media" data-reveal>
        <video src="/media/c-solda2.mp4" poster="/media/c-solda2.jpg" autoPlay muted loop playsInline preload="none" />
        <video src="/media/c-costura.mp4" poster="/media/c-costura.jpg" autoPlay muted loop playsInline preload="none" />
      </div>
      <dl className="fb-nums">
        {NUMEROS.map((x) => (
          <div key={x.d} data-reveal><dt>{x.n} {x.t && <span>{x.t}</span>}</dt><dd>{x.d}</dd></div>
        ))}
      </dl>
    </section>
  )
}
