import Masthead from "@/components/Masthead";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Zoetik from "@/components/Zoetik";
import PracticeLab from "@/components/PracticeLab";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <a href="#conteudo-principal" className="skip">Pular para o conteúdo</a>
    <Masthead />
    <Nav />
    <main id="conteudo-principal">
      <Hero />
      <div className="wrap features">
        <About />
        <Zoetik />
      </div>
      <Portfolio />
      <section className="wrap section ruled" id="trajetoria">
        <h2>Minha trajetória</h2>
        <div className="resume">
          <Experience />
          <Education />
        </div>
        <PracticeLab />
      </section>
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
