import { Github, Instagram, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";

const profiles = [
  { url: PROFILE.instagram, label: "Instagram", Icon: Instagram },
  { url: PROFILE.github, label: "GitHub", Icon: Github },
  { url: PROFILE.linkedin, label: "LinkedIn", Icon: Linkedin },
];

export default function SocialLinks() {
  return (
    <ul className="socials" aria-label="Redes sociais">
      {profiles.map(({ url, label, Icon }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noreferrer">
            <Icon size={20} strokeWidth={1.9} aria-hidden /> {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
