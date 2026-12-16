import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { PROFILE } from "@/data/profile";

const photos = [
  { file: "palco", alt: "Marcos de boina e suspensórios em uma apresentação", caption: "No palco da igreja" },
  { file: "marcos", alt: "Marcos Piedade sorrindo, com camiseta branca e fundo azul", caption: PROFILE.location },
  { file: "formatura", alt: "Marcos de beca e capelo no dia da formatura", caption: "Minha formatura" },
  { file: "sorriso", alt: "Marcos sentado à mesa sob a luz azul", caption: "Fora da tela" },
];

function Album() {
  const [current, setCurrent] = useState(0);
  const photo = photos[current];
  const move = (step: number) => setCurrent(i => (i + step + photos.length) % photos.length);

  return (
    <div className="album" role="group" aria-label="Álbum pessoal" onKeyDown={event => {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }}>
      <button className="turn-photo" aria-label="Mostrar próxima foto" onClick={() => move(1)}>
        <img loading="lazy" width="1000" height="1000" src={`/album/${photo.file}.webp`} alt={photo.alt} />
      </button>
      <div className="photo-nav">
        <button aria-label="Foto anterior" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <p aria-live="polite" aria-atomic="true">
          <span className="sr-only">Foto {current + 1} de {photos.length}. {photo.alt}. </span>
          {photo.caption}
        </p>
        <button aria-label="Próxima foto" onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>
      <div className="negatives">
        {photos.map(({ file, caption }, i) => (
          <button key={file} className="photo-dot" aria-label={`Mostrar foto ${i + 1}, ${caption}`}
            aria-pressed={current === i} onClick={() => setCurrent(i)}>
            <img loading="lazy" width="90" height="75" src={`/album/${file}.webp`} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="sobre" className="about">
      <p className="meta">Sobre mim</p>
      <h2>A história da boina</h2>
      <div className="article-body">
        <div className="story">
          <p>
            A foto em que apareço de boina e suspensórios foi tirada numa apresentação da minha igreja.
            Quando olho para ela, penso em 1905. Daí veio a ideia de contar minha história em forma de jornal.
            No Instagram, essa mesma foto acompanha uma <a className="inline-link" href="https://www.instagram.com/p/DgtTsz4Rij1/" target="_blank" rel="noreferrer">reflexão sobre a minha fé</a>.
          </p>
          <p>
            Meu nome é Marcos Vinicius Gonçalves Piedade. Moro em Goiânia, me formei em Informática
            para Internet no IF Goiano e hoje estudo Engenharia de Software na UniGoiás.
          </p>
          <p>
            Gosto de contar histórias no palco e de programar coisas que me fazem falta no dia a dia.
            Fiz o TaskHub para organizar os estudos. Depois, criei um mini eu que aparece na tela
            para me lembrar das tarefas.
          </p>
          <a className="text-link" href={PROFILE.instagram} target="_blank" rel="noreferrer">
            <Instagram size={18} aria-hidden /> @opiedade_ <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <Album />
      </div>
      <div className="post-links">
        <a href="https://www.instagram.com/p/DgtTsz4Rij1/" target="_blank" rel="noreferrer">
          <img loading="lazy" src="/album/avivamento.webp" width="864" height="864" alt="" />
          <span>Por que tarda o avivamento?</span><ArrowUpRight size={17} aria-hidden />
        </a>
        <a href="https://www.instagram.com/reel/Ddh8tFGNtY7/" target="_blank" rel="noreferrer">
          <img loading="lazy" src="/album/reflexao.webp" width="660" height="1173" alt="" />
          <span>Seja vaso</span><ArrowUpRight size={17} aria-hidden />
        </a>
      </div>
    </section>
  );
}
