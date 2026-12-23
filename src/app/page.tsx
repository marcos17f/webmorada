import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Sobre from "@/components/Sobre"
import Acabamentos from "@/components/Acabamentos"
import Fabrica from "@/components/Fabrica"
import Catalogo from "@/components/Catalogo"
import Processo from "@/components/Processo"
import Faq from "@/components/Faq"
import Footer from "@/components/Footer"
import WhatsAppChat from "@/components/WhatsAppChat"
import ScrollSetup from "@/components/ScrollSetup"

export default function Home() {
  return (
    <>
      <ScrollSetup />
      <Nav />
      <main>
        <Hero />
        <Sobre />
        <Acabamentos />
        <Fabrica />
        <Catalogo />
        <Processo />
        <Faq />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}
