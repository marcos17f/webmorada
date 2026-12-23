import { CNPJ, ENDERECO, INSTAGRAM, MAPS, waLink } from "@/lib/contact"

// mesmo modelo do rodapé da Metal Forte: painel arredondado sobre um fundo de pontos que some para cima
export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="f-dots" aria-hidden="true" />
      <div className="f-cta">
        <span className="label">Vamos criar algo único juntos</span>
        <h2>Seu ambiente merece um projeto exclusivo.</h2>
        <p>Na Web Morada Decor, desenvolvemos móveis personalizados para áreas internas e externas, com materiais premium e total personalização. Do conceito à entrega, você conta com um atendimento próximo e dedicado em cada etapa.</p>
        <a className="btn light" href={waLink("Olá! Quero criar um projeto exclusivo com a Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
      </div>
      <div className="f-panel">
        <div className="f-cols">
          <div>
            <img className="f-logo" src="/media/logo-claro.png" alt="Web Morada Decor" width={800} height={91} loading="lazy" />
            <p className="f-tag">Móveis artesanais sob medida em alumínio para áreas internas e externas. Fábrica e loja em Sarandi - PR.</p>
            <div className="f-social">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
              </a>
              <a href={waLink("Olá! Vim pelo site da Web Morada Decor.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4zM9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8l.8-1-1-2z" /></svg>
              </a>
            </div>
            <p className="f-copy">© {new Date().getFullYear()} Web Morada Decor. Todos os direitos reservados. CNPJ {CNPJ}</p>
            <p className="f-copy">Desenvolvido por <b>MarcosLab</b></p>
          </div>
          <nav aria-label="Móveis">
            <p className="f-h">Móveis</p>
            <ul><li><a href="#catalogo">Catálogo</a></li><li><a href="#acabamentos">Acabamentos</a></li><li><a href="#obras">Obras entregues</a></li></ul>
          </nav>
          <nav aria-label="Empresa">
            <p className="f-h">Empresa</p>
            <ul><li><a href="#sobre">Sobre nós</a></li><li><a href="#processo">Como funciona</a></li><li><a href="#faq">Dúvidas</a></li></ul>
          </nav>
          <div>
            <p className="f-h">Contato</p>
            <ul>
              <li><a href={waLink("Olá! Quero um orçamento da Web Morada Decor.")} target="_blank" rel="noopener noreferrer">Pedir orçamento</a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@web_morada_decor</a></li>
              <li><a href="https://webmoradadecor.com.br/compraronline" target="_blank" rel="noopener noreferrer">Compre online</a></li>
              <li><a href={MAPS} target="_blank" rel="noopener noreferrer">{ENDERECO}</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
