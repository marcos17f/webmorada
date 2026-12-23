const PERGUNTAS = [
  { q: "Vocês fazem sob medida?", a: "Sim! Todos os móveis são projetados sob medida para o seu espaço, com funcionalidade e estética exclusivas." },
  { q: "Atendem áreas externas?", a: "Sim. Os móveis têm estrutura em alumínio com pintura eletrostática e material resistente para área externa: varandas, piscinas, jardins e áreas gourmet." },
  { q: "Posso escolher cores e acabamentos?", a: "Pode. Você escolhe entre corda náutica, tricô náutico, fibra sintética, tela sling, náutico e tecido Aquablock, além das opções de cores." },
  { q: "Os móveis têm garantia?", a: "Sim, 12 meses de garantia por defeito de fabricação." },
]

export default function Faq() {
  return (
    <section id="faq" className="faq">
      <div className="sec-head" data-reveal>
        <span className="bracket">[ Perguntas frequentes ]</span>
        <h2>Ficou alguma <em>dúvida?</em></h2>
      </div>
      <div className="faq-list">
        {PERGUNTAS.map((p, i) => (
          <details key={p.q} data-reveal open={i === 0}>
            <summary>{p.q}<i aria-hidden="true">+</i></summary>
            <p>{p.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
