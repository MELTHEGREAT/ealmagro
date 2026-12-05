import { useState } from "react";
import { PROJECTS } from "../data.js";
import Chips from "./Chips.jsx";
import SupportArt from "./SupportArt.jsx";
import ProjectDialog from "./ProjectDialog.jsx";

export default function Work({ filter, onFilter }) {
  const [open, setOpen] = useState(null);

  return (
    <>
      <h2>Selected work</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {[null, "Web", "Systems", "Support"].map((f) => (
          <button key={f || "All"} type="button" className="pill" aria-pressed={filter === f} onClick={() => onFilter(f)}>{f || "All"}</button>
        ))}
      </div>
      <div className="cards">
        {PROJECTS.map((p) => (
          <article key={p.id} className="card" hidden={!!filter && !p.tags.includes(filter)}>
            {p.link ? (
              <button type="button" className="art" onClick={() => setOpen(p)} aria-label={"Preview " + p.title}>
                <img src={p.img} alt={p.alt} />
                <span className="hint" aria-hidden="true">Preview</span>
              </button>
            ) : (
              <div className="art">{p.img ? <img src={p.img} alt={p.alt} /> : <SupportArt />}</div>
            )}
            <div className="body">
              <span className="kind">{p.kind}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              {p.badge && <span className="badge">{p.badge}</span>}
              <Chips items={p.stack} />
            </div>
          </article>
        ))}
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </>
  );
}
