import { ENDERECO, MAPS, waLink } from "@/lib/contact"

const PASSOS = [
  { n: "01", t: "Chame no WhatsApp", d: "Fale com nossa equipe e inicie seu atendimento com praticidade." },
  { n: "02", t: "Conte o que você procura", d: "Compartilhe suas ideias, referências e necessidades com nossos especialistas." },
  { n: "03", t: "Defina medidas, cores e acabamentos", d: "Personalizamos cada detalhe para o seu espaço e estilo de vida." },
  { n: "04", t: "Produção artesanal sob medida", d: "Móveis exclusivos feitos artesanalmente com materiais de alta qualidade." },
  { n: "05", t: "Receba seu projeto com exclusividade", d: "Entrega cuidadosa e suporte completo para seu ambiente ficar perfeito." },
]

export default function Processo() {
  return (
    <section id="processo" className="processo">
      <span className="label">Atendimento consultivo e exclusivo</span>
      <h2>Do primeiro contato ao ambiente pronto.</h2>
      <p className="pr-intro">Um processo simples, transparente e totalmente personalizado. Do primeiro contato à entrega, você conta com atendimento consultivo e exclusivo via WhatsApp.</p>

      <ol className="passos">
        {PASSOS.map((s) => (
          <li key={s.n} className="passo">
            <span>{s.n}</span>
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>

      <div className="pr-media">
        <figure className="filme">
          <video src="/media/video.mp4" poster="/media/c-sala.jpg" controls preload="none" playsInline />
          <figcaption className="label">Assista e veja como nasce um projeto exclusivo</figcaption>
        </figure>
        <div className="loja">
          <span className="label">Visite nossa loja</span>
          <p>{ENDERECO}</p>
          <div className="loja-ctas">
            <a className="btn dark" href={MAPS} target="_blank" rel="noopener noreferrer">Calcular rota</a>
            <a className="btn" href={waLink("Olá! Quero visitar a loja da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Agendar visita</a>
          </div>
        </div>
      </div>
    </section>
  )
}
