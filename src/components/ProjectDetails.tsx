import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Maximize2, Minimize2, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { Project } from "@/data/projects";

export default function ProjectDetails({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const touchStart = useRef<number>();
  const { gallery } = project;
  const active = gallery[index];
  const move = (step: number) => setIndex(i => (i + step + gallery.length) % gallery.length);

  return (
    <Dialog.Content className="case" data-expanded={expanded}
      onEscapeKeyDown={event => {
        if (expanded) {
          event.preventDefault();
          setExpanded(false);
        }
      }}
      onKeyDown={event => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}>
      <div className="case-top">
        <Dialog.Title>{project.title}</Dialog.Title>
        <Dialog.Close className="round-icon" aria-label="Fechar projeto"><X /></Dialog.Close>
      </div>
      <div className="case-body">
        <div className="gallery">
          <button className="gallery-image" aria-label={expanded ? "Reduzir imagem" : "Ampliar imagem"}
            aria-pressed={expanded} onClick={() => setExpanded(!expanded)}
            onTouchStart={event => { touchStart.current = !expanded && event.touches.length === 1 ? event.touches[0].clientX : undefined; }}
            onTouchEnd={event => {
              if (touchStart.current === undefined) return;
              const delta = event.changedTouches[0].clientX - touchStart.current;
              if (Math.abs(delta) > 50) move(delta > 0 ? -1 : 1);
              touchStart.current = undefined;
            }}>
            <img src={active.src} alt={active.caption} />
            <span>{expanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</span>
          </button>
          <div className="gallery-controls">
            <button className="round-icon" aria-label="Tela anterior" onClick={() => move(-1)}><ArrowLeft /></button>
            <p aria-live="polite" aria-atomic="true">
              <strong>{index + 1} / {gallery.length}</strong> {active.caption}
            </p>
            <button className="round-icon" aria-label="Próxima tela" onClick={() => move(1)}><ArrowRight /></button>
          </div>
          <div className="thumbnails">
            {gallery.map(({ src, caption }, i) => (
              <button key={src} aria-label={caption} aria-pressed={index === i} onClick={() => setIndex(i)}>
                <img src={src} alt="" width="128" height="80" />
              </button>
            ))}
          </div>
        </div>
        <div className="case-story">
          <p className="meta">{project.category} · {project.year}</p>
          <h3>Por que surgiu</h3>
          <Dialog.Description>{project.need}</Dialog.Description>
          <h3>Como funciona</h3>
          <p>{project.solution}</p>
          <h3>Por dentro do código</h3>
          <p>{project.engineering}</p>
          <p className="technologies">{project.stack.join(" · ")}</p>
          <div className="case-links">
            {project.demo && (
              <a className="button" href={project.demo} target="_blank" rel="noreferrer">
                Abrir projeto <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
            <a className="text-link" href={`${PROFILE.github}/${project.repo}`} target="_blank" rel="noreferrer">
              <Github size={17} aria-hidden /> {project.mobileRepo ? "Código desktop" : "Ver código"}
            </a>
            {project.mobileRepo && (
              <a className="text-link" href={`${PROFILE.github}/${project.mobileRepo}`} target="_blank" rel="noreferrer">
                <Github size={17} aria-hidden /> Código Android
              </a>
            )}
          </div>
        </div>
      </div>
    </Dialog.Content>
  );
}
