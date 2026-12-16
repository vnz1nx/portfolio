import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
      <span className="edition">O Piedade</span>
      <a href="#topo">Voltar ao topo <ArrowUp size={17} aria-hidden /></a>
    </footer>
  );
}
