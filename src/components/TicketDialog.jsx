import { useEffect, useRef, useState } from "react";
import { CATS, TO } from "../data.js";

const newId = () => {
  const d = new Date(), z = (n) => String(n).padStart(2, "0");
  return "NA-" + String(d.getFullYear()).slice(2) + z(d.getMonth() + 1) + z(d.getDate()) + "-" + Math.floor(1000 + Math.random() * 9000);
};

export default function TicketDialog({ open, onClose }) {
  const dl = useRef(null);
  const [id, setId] = useState(newId);
  const [out, setOut] = useState(null); // { gmail, mailto, msg }
  const [copied, setCopied] = useState("Copy message");

  useEffect(() => {
    if (open && !dl.current.open) {
      setId(newId()); setOut(null); setCopied("Copy message");
      dl.current.showModal();
    }
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const su = `[${id}] ${f.get("cat")} request from ${f.get("name")}`;
    const msg = `Ticket: ${id}\nCategory: ${f.get("cat")}\nPriority: ${f.get("pri")}\nFrom: ${f.get("name")} <${f.get("email")}>\n\nTask:\n${String(f.get("task")).trim()}\n`;
    const q = `su=${encodeURIComponent(su)}&body=${encodeURIComponent(msg)}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&${q}`;
    setOut({ gmail, mailto: `mailto:${TO}?subject=${encodeURIComponent(su)}&body=${encodeURIComponent(msg)}`, msg });
    window.open(gmail, "_blank", "noopener");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(`To: ${TO}\n\n${out.msg}`); setCopied("Copied"); } catch { setCopied("Copy not available"); }
  };
  const Opt = ({ name, v, checked, required }) => (
    <label className="opt"><input type="radio" name={name} value={v} defaultChecked={checked} required={required} /><span>{v}</span></label>
  );

  return (
    <dialog ref={dl} aria-labelledby="tkn" onClose={onClose} onClick={(e) => e.target === dl.current && dl.current.close()}>
      <div className="tk">
        <div className="tk-top">
          <div><b id="tkn">New ticket {id}</b><small>To: Normel Almagro, status: open</small></div>
          <button type="button" className="x" aria-label="Close" onClick={() => dl.current.close()}>×</button>
        </div>
        {!out ? (
          <form key={id} onSubmit={submit}>
            <label className="f" htmlFor="tn">Your name</label><input id="tn" name="name" type="text" required autoComplete="name" />
            <label className="f" htmlFor="te">Your email</label><input id="te" name="email" type="email" required autoComplete="email" />
            <fieldset><legend>What do you need?</legend>
              <div className="opts">{CATS.map((c, i) => <Opt key={c} name="cat" v={c} required={i === 0} />)}</div></fieldset>
            <fieldset><legend>Priority</legend>
              <div className="opts">{["Low", "Normal", "Urgent"].map((p) => <Opt key={p} name="pri" v={p} checked={p === "Normal"} />)}</div></fieldset>
            <label className="f" htmlFor="td">Describe the task</label><textarea id="td" name="task" required />
            <button className="btn go" type="submit">Create ticket and open email</button>
          </form>
        ) : (
          <div>
            <b style={{ font: "700 22px 'Bricolage Grotesque',sans-serif" }}>Ticket {id} created</b>
            <p>Your email is ready with everything filled in. Press send in the window that opened. If nothing opened, use one of these:</p>
            <div className="alt">
              <a className="main" href={out.gmail} target="_blank" rel="noopener">Open in Gmail</a>
              <a href={out.mailto} target="_blank" rel="noopener">Open in email app</a>
              <button type="button" onClick={copy}>{copied}</button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
