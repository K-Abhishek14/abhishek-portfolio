import Image from "next/image";
import { ContactForm, LazyScene, Navbar, Reveal } from "@/components/Client";
import { profile as p, skills, highlighted, expertise, experience, projects, education } from "@/data/content";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id}><Reveal><h2>{title}</h2>{children}</Reveal></section>;
}
const Links = () => (
  <p className="links">
    <a href={p.resume} download>Download resume</a><a href={p.linkedin}>LinkedIn</a><a href={p.github}>GitHub</a><a href={`mailto:${p.email}`}>Email</a>
  </p>
);

export default function Home() {
  const shown = projects.filter((x) => x.visible);
  const form = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const nav = ["About", "Skills", "Expertise", "Experience", ...(shown.length ? ["Projects"] : []), "Education", "Contact"];
  return (
    <>
      <Navbar items={nav} />
      <main>
        <section id="home" className="hero">
          <div>
            <h1>Hi, I’m {p.name}</h1>
            <p className="lead">{p.title}</p>
            <p>{p.tagline}</p>
            <p className="actions">
              <a className="btn" href={shown.length ? "#projects" : "#experience"}>{shown.length ? "View projects" : "View experience"}</a>
              <a className="btn" href="#contact">Hire me</a>
            </p>
            <Links />
          </div>
          <div className="visual">
            <LazyScene />
            <Image className="photo" src="/images/abhishek.jpg" alt={p.name} width={220} height={275} priority />
          </div>
        </section>
        <Section id="about" title="About"><p>{p.bio}</p><p>{p.company} · {p.location}</p></Section>
        <Section id="skills" title="Tech stack">
          <div className="grid">{Object.entries(skills).map(([g, list]) => (
            <article key={g} className="card"><h3>{g}</h3><ul className="chips">{list.map((s) => <li key={s} className={highlighted.includes(s) ? "hi" : ""}>{s}</li>)}</ul></article>
          ))}</div>
        </Section>
        <Section id="expertise" title="Engineering expertise"><ul className="chips">{expertise.map((e) => <li key={e}>{e}</li>)}</ul></Section>
        <Section id="experience" title="Experience">
          <ol className="timeline">{experience.map((j) => (
            <li key={j.company}><span className="mark">{j.mark}</span><h3>{j.role}, {j.company}</h3><p className="muted">{j.dates}</p><p>{j.text}</p>{j.stack && <p className="muted">{j.stack}</p>}</li>
          ))}</ol>
        </Section>
        {shown.length > 0 && (
          <Section id="projects" title="Projects">
            <div className="grid">{shown.map((x) => (
              <article key={x.name} className="card"><p className="muted">{x.industry}</p><h3>{x.name}</h3><p>{x.about}</p>
                <details><summary>View details</summary>{x.role && <p>My contribution: {x.role}</p>}<p>Technologies: {x.stack}</p></details>
                {x.url && <a href={x.url}>Visit site</a>}
              </article>
            ))}</div>
          </Section>
        )}
        <Section id="education" title="Education"><p>{education}</p></Section>
        <Section id="contact" title="Contact">
          {form ? <ContactForm id={form} /> : <p>Email me at <a href={`mailto:${p.email}`}>{p.email}</a>.</p>}
          <Links />
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {p.name}</footer>
    </>
  );
}
