import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="meu-nome">
      <img className="hero-portrait" src="/album/gravura-frontal.webp" width="1254" height="1254"
        alt="Gravura de Marcos Piedade de frente, sorrindo e usando camisa branca" />
      <div className="intro">
        <p className="kicker">Desenvolvedor de software</p>
        <h1 id="meu-nome">Marcos<br /> Piedade</h1>
        <p className="intro-copy">
          Sou cristão, estudante de Engenharia de Software e criador da <a href="#zoetik">Zoetik</a>.
          Aqui compartilho um pouco da minha vida em Goiânia, no palco e por trás do código.
        </p>
        <SocialLinks />
      </div>
    </section>
  );
}
