import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/profile";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3600);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus("Copiado!");
    } catch {
      setStatus("Selecione o e-mail para copiar.");
    }
  };

  return (
    <section id="contato" className="contact">
      <div className="wrap section">
        <div>
          <h2>Vamos conversar?</h2>
          <p>Se quiser trocar uma ideia, falar sobre uma vaga ou tirar um site do papel, me chama.</p>
          <p className="availability">{PROFILE.availability}</p>
          <SocialLinks />
        </div>
        <div className="direct">
          <div className="email">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button aria-label="Copiar e-mail" onClick={copyEmail}>
              {status === "Copiado!" ? <Check size={19} /> : <Copy size={19} />}
            </button>
            <small role="status">{status}</small>
          </div>
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">
            <MessageCircle size={19} aria-hidden /> WhatsApp · {PROFILE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
