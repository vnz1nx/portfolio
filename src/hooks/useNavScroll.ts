import { useEffect, useState } from "react";

export const SECTIONS = [
  { id: "topo", label: "Capa" },
  { id: "sobre", label: "Sobre mim" },
  { id: "zoetik", label: "Zoetik" },
  { id: "projetos", label: "Projetos" },
  { id: "trajetoria", label: "Trajetória" },
];

export function useNavScroll() {
  const [activeSection, setActiveSection] = useState("topo");

  useEffect(() => {
    const sections = [...SECTIONS, { id: "contato" }].map(({ id }) => document.getElementById(id));
    const update = () => {
      let current = "topo";
      let top = -Infinity;
      for (const section of sections) {
        if (!section) continue;
        const y = Math.round(section.getBoundingClientRect().top);
        // Sobre e Zoetik ficam lado a lado em telas largas.
        if (y <= 110 && (y > top || location.hash === "#" + section.id)) {
          current = section.id;
          top = y;
        }
      }
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atEnd ? "contato" : current);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return activeSection;
}
