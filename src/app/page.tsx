import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Beneficios from "@/components/Beneficios"
import PorQue from "@/components/PorQue"
import Obras from "@/components/Obras"
import Acabamentos from "@/components/Acabamentos"
import Catalogo from "@/components/Catalogo"
import Processo from "@/components/Processo"
import Faq from "@/components/Faq"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import Carrinho from "@/components/Carrinho"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Beneficios />
        <Obras />
        <Sobre />
        <PorQue />
        <Acabamentos />
        <Catalogo />
        <Processo />
        <Faq />
      </main>
      <Footer />
      <WhatsAppChat />
      <Carrinho />
    </>
  )
}
