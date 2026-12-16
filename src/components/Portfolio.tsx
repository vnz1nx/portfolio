import { ArrowUpRight, Github, Plus } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type Project } from "@/data/projects";
import ProjectDetails from "./ProjectDetails";

function ProjectEntry({ project }: { project: Project }) {
  return (
    <Dialog.Root>
      <article className="project">
        <div className="project-preview">
          <img loading="lazy" src={project.gallery[0].src} alt={project.gallery[0].caption} width="1280" height="800" />
        </div>
        <div className="project-intro">
          <p className="meta">{project.category} · {project.year}</p>
          <h3>
            <Dialog.Trigger className="project-open">
              {project.title}<span className="sr-only">, ver detalhes e galeria</span>
              <span className="round-icon" aria-hidden><Plus size={22} /></span>
            </Dialog.Trigger>
          </h3>
          <p>{project.summary}</p>
        </div>
      </article>
      <Dialog.Portal>
        <Dialog.Overlay className="backdrop" />
        <ProjectDetails project={project} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default function Portfolio() {
  return (
    <section id="projetos" className="wrap section">
      <div className="project-heading">
        <h2>Meus projetos</h2>
        <a className="text-link" href={PROFILE.github} target="_blank" rel="noreferrer">
          <Github size={19} aria-hidden /> Ver GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <div className="projects">
        {PROJECTS.map(project => <ProjectEntry key={project.repo} project={project} />)}
      </div>
    </section>
  );
}
