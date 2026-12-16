import { EXPERIENCES } from "@/data/profile";

export default function Experience() {
  return (
    <div>
      <h3>Experiência</h3>
      <ol className="timeline">
        {EXPERIENCES.map(item => (
          <li key={item.id}>
            <p className="meta">{item.period}</p>
            <h4>{item.role}</h4>
            <p>{item.company} · {item.location}</p>
            <details>
              <summary>O que fiz</summary>
              <ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
