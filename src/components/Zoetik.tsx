import { ArrowUpRight, Instagram } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function Zoetik() {
  return (
    <section id="zoetik">
      <div className="studio">
        <p className="kicker">Oficina de sites</p>
        <h2>Zoetik</h2>
        <img loading="lazy" className="studio-art" src="/album/zoetik.webp" width="560" height="630"
          alt="Ilustração da Zoetik com folhas e aviões de papel saindo de um computador antigo" />
        <p>
          Na Zoetik, junto desenho e programação para criar sites institucionais, portfólios e páginas de lançamento.
          O nome vem de <em>zoé</em>, palavra grega que significa vida.
        </p>
        <p>
          Começo ouvindo a história de quem me procura. Depois, desenho o caminho de quem vai visitar o site,
          seja para encontrar o horário de um encontro ou agendar um serviço.
        </p>
        <div className="studio-links">
          <a className="button" href={PROFILE.zoetik} target="_blank" rel="noreferrer">
            zoetik.com.br <ArrowUpRight size={16} aria-hidden />
          </a>
          <a className="text-link" href={PROFILE.zoetikInstagram} target="_blank" rel="noreferrer">
            <Instagram size={17} aria-hidden /> @zoetik.br
          </a>
        </div>
        <div className="post-links">
          <a href="https://www.instagram.com/p/DgoBevjDTbc/" target="_blank" rel="noreferrer">
            <img loading="lazy" src="/album/oficina.webp" alt="" width="50" height="60" />
            <span>Como nasceu a Zoetik</span>
          </a>
          <a href="https://www.instagram.com/reel/Dg5oZHltRYl/" target="_blank" rel="noreferrer">
            <img loading="lazy" src="/album/mini-eu.webp" alt="" width="50" height="60" />
            <span>O meu mini eu em ação</span>
          </a>
        </div>
      </div>
    </section>
  );
}
