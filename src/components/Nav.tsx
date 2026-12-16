import { useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { SECTIONS, useNavScroll } from "@/hooks/useNavScroll";

export default function Nav() {
  const active = useNavScroll();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="header" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="wrap header-inner">
        <span className="city">Goiânia, Brasil</span>
        <button className="menu-toggle" ref={toggle} aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-controls="links" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />} Menu
        </button>
        <nav aria-label="Navegação principal" id="links" data-open={open}>
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="contact-button" aria-current={active === "contato" ? "location" : undefined} href="#contato" onClick={() => setOpen(false)}>
          <Mail size={18} aria-hidden /> Contato
        </a>
      </div>
    </header>
  );
}
