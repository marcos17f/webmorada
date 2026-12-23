import { ENDERECO, MAPS, waLink } from "@/lib/contact"

const PASSOS = [
  { n: "01", t: "Chame no WhatsApp", d: "Fale com nossa equipe e inicie seu atendimento com praticidade." },
  { n: "02", t: "Conte o que procura", d: "Compartilhe ideias, referências e necessidades com nossos especialistas." },
  { n: "03", t: "Defina os detalhes", d: "Medidas, cores e acabamentos pensados para o seu espaço e estilo de vida." },
  { n: "04", t: "Produção artesanal", d: "Móveis exclusivos feitos à mão com materiais de alta qualidade." },
  { n: "05", t: "Receba seu projeto", d: "Entrega cuidadosa e suporte completo para o ambiente ficar perfeito." },
]

export default function Processo() {
  return (
    <section id="processo" className="processo">
      <span className="bracket" data-reveal>[ Atendimento consultivo e exclusivo ]</span>
      <h2 data-reveal>Do primeiro contato<br /><em>ao ambiente pronto.</em></h2>

      <ol className="passos">
        {PASSOS.map((s) => (
          <li key={s.n} className="passo" data-reveal>
            <span>{s.n}</span>
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>

      <div className="pr-media">
        <figure className="filme" data-reveal>
          <video src="/media/video.mp4" poster="/media/c-sala.jpg" controls preload="none" playsInline />
          <figcaption className="bracket">[ Assista e veja como nasce um projeto exclusivo ]</figcaption>
        </figure>
        <div className="loja" data-reveal>
          <span className="bracket">[ Visite nossa loja ]</span>
          <p>{ENDERECO}</p>
          <div className="loja-ctas">
            <a className="pill dark" href={MAPS} target="_blank" rel="noopener noreferrer">Calcular rota <i>+</i></a>
            <a className="pill" href={waLink("Olá! Quero visitar a loja da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Agendar visita <i>+</i></a>
          </div>
        </div>
      </div>
    </section>
  )
}
