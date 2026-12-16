import { PRACTICE_TABS } from "@/data/profile";

export default function PracticeLab() {
  return (
    <div id="especialidade" className="lab">
      <h3>Na prática</h3>
      {PRACTICE_TABS.map(tab => (
        <details key={tab.id} name="pratica">
          <summary>{tab.label}</summary>
          <div className="sample">
            <div>
              <p>{tab.summary}</p>
              <ul>{tab.routines.map(routine => <li key={routine}>{routine}</li>)}</ul>
              <p className="technologies">{tab.stack.join(" · ")}</p>
            </div>
            <figure>
              <figcaption>{tab.artifactTitle} · {tab.artifactLang}</figcaption>
              <pre tabIndex={0}><code>{tab.artifactBody}</code></pre>
            </figure>
          </div>
        </details>
      ))}
    </div>
  );
}
