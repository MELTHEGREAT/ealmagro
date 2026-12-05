import { useEffect, useRef } from "react";
import Chips from "./Chips.jsx";

export function ExtIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" /><path d="M8 7h9v9" />
    </svg>
  );
}

export default function ProjectDialog({ project, onClose }) {
  const dl = useRef(null);

  useEffect(() => {
    if (project && dl.current && !dl.current.open) dl.current.showModal();
  }, [project]);

  const p = project;
  return (
    <dialog ref={dl} className="pd" aria-labelledby="pd-title" onClose={onClose} onClick={(e) => e.target === dl.current && dl.current.close()}>
      {p && (
        <>
          <div className="pd-top">
            <div>
              <small>{p.kind}</small>
              <b id="pd-title">{p.title}</b>
            </div>
            <button type="button" className="x" aria-label="Close preview" onClick={() => dl.current.close()}>×</button>
          </div>
          <img className="pd-img" src={p.img} alt={p.alt} />
          <div className="pd-body">
            <p>{p.desc}</p>
            <Chips items={p.stack} />
            <div className="pd-actions">
              <a className="btn live" href={p.link} target="_blank" rel="noopener">View live <ExtIcon /></a>
              <button type="button" className="btn ghost" onClick={() => dl.current.close()}>Close</button>
              <span className="pd-host">{new URL(p.link).host}</span>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
