import { useState } from "react";
import { FILTERS, SERVICES, HELP, EXPERIENCE, STACK, TOOLS, PROJECTS, TO } from "./data.js";
import Section from "./components/Section.jsx";
import Mesh from "./components/Mesh.jsx";
import Work from "./components/Work.jsx";
import Chips from "./components/Chips.jsx";
import DotLens from "./components/DotLens.jsx";
import TicketDialog from "./components/TicketDialog.jsx";

export default function App() {
  const [filter, setFilter] = useState(null);
  const [note, setNote] = useState("");
  const [ticket, setTicket] = useState(false);

  const apply = (f) => { setFilter(f); setNote(""); };
  const pick = (tag) => {
    if (FILTERS.includes(tag)) {
      const off = filter === tag; apply(off ? null : tag);
      if (!off) document.getElementById("work").scrollIntoView();
    } else {
      apply(null); setNote(tag + ": see services below");
      document.getElementById("services").scrollIntoView();
    }
  };
  const count = PROJECTS.filter((p) => !filter || p.tags.includes(filter)).length;
  const read = note || (filter ? `${filter}: ${count} ${count === 1 ? "project" : "projects"}` : "Showing all projects");
  const openTicket = () => setTicket(true);

  return (
    <>
      <DotLens />
      <header><div className="wrap"><nav>
        <a className="logo" href="#top" aria-label="Normel Almagro, home">Normel Almagro</a>
        <a className="l" href="#work">Work</a><a className="l" href="#about">About</a>
        <a className="l" href="#services">Services</a><a className="l" href="#contact">Contact</a>
        <button type="button" className="btn" onClick={openTicket}>Let’s Work →</button>
      </nav></div></header>

      <main id="top" className="wrap">
        <div className="hero">
          <div>
            <p className="status"><span className="dot" />Based in the Philippines / Available for digital work</p>
            <p className="name">Normel Almagro</p>
            <h1>I build, organize, and support digital work.</h1>
            <p className="lead">IT graduate and Technical Support Specialist with hands-on experience in web development, troubleshooting, digital tools, and business operations.</p>
            <p className="hint">Tap a node to filter the projects below.</p>
          </div>
          <Mesh active={filter} read={read} onPick={pick} />
        </div>

        <Section id="work" k={0}><Work filter={filter} onFilter={apply} /></Section>

        <Section id="services" k={1}>
          <h2>What I can help with</h2>
          <div className="svc">
            {SERVICES.map(([t, d]) => <div className="item on" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
          <div className="help">
            <h3>How I can help</h3>
            <Chips items={HELP} />
            <p className="note">I work as an individual professional. Tell me the task, and I’ll tell you plainly whether I’m the right fit.</p>
          </div>
        </Section>

        <Section id="about" k={2} className="about">
          <div>
            <h2 style={{ marginBottom: 24 }}>About me</h2>
            <p className="big">IT graduate + Technical Support Specialist. I’m comfortable in code, in a ticket queue, and in a spreadsheet.</p>
            <p className="note" style={{ marginTop: 20 }}>I like work that needs clear thinking and tidy follow-through.</p>
          </div>
          <div>
            <dl>
              <dt>Education</dt><dd>Polytechnic University of the Philippines, BS Information Technology, Unisan Campus, 2022 to 2025, Cum Laude</dd>
              <dt>Recognition</dt><dd>Best in Capstone, Best in OJT</dd>
            </dl>
            <p style={{ fontWeight: 500, margin: "24px 0 10px" }}>Experience</p>
            <ul className="tl">{EXPERIENCE.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ul>
            <p style={{ fontWeight: 500, margin: "12px 0 0" }}>Tech stack</p><Chips items={STACK} />
            <p style={{ fontWeight: 500, margin: "22px 0 0" }}>Tools</p><Chips items={TOOLS} />
          </div>
        </Section>

        <Section id="contact" k={3} className="contact">
          <h2>Have a project or task in mind?</h2>
          <p className="lead" style={{ margin: "0 0 28px" }}>Let’s work.</p>
          <button type="button" className="btn" onClick={openTicket}>Let’s talk →</button>
          <ul className="links">
            <li><span>Email</span><a href={"mailto:" + TO}>{TO}</a></li>
            <li><span>LinkedIn</span><a href="https://linkedin.com/in/normel-almagro-7370522bb">linkedin.com/in/normel-almagro-7370522bb</a></li>
            <li><span>Portfolio</span><a href="https://normela-portfolio.vercel.app">normela-portfolio.vercel.app</a></li>
          </ul>
        </Section>
      </main>
      <footer><div className="wrap">© 2026 Normel Almagro</div></footer>
      <TicketDialog open={ticket} onClose={() => setTicket(false)} />
    </>
  );
}
