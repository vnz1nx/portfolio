import { EDUCATION, CERTIFICATIONS, LANGUAGES } from "@/data/profile";

export default function Education() {
  return (
    <div id="formacao">
      <h3>Formação</h3>
      <ol className="timeline">
        {EDUCATION.map(item => (
          <li key={item.id}>
            <p className="meta">{item.status}</p>
            <h4>{item.degree}</h4>
            <p>{item.institution} · {item.location}</p>
            <p>{item.focus}</p>
          </li>
        ))}
      </ol>
      <details>
        <summary>Cursos e idiomas</summary>
        <ul>
          {CERTIFICATIONS.map(item => <li key={item.title}>{item.title} · {item.issuer}, {item.date}</li>)}
          {LANGUAGES.map(item => <li key={item.name}>{item.name} · {item.level}</li>)}
        </ul>
      </details>
    </div>
  );
}
