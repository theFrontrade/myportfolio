import { useState } from "react";
import { profile, about, services, projects, experience, testimonials, socials } from "../data";
import ProjectCover from "./ProjectCover";
import { CircleText, ContactArt } from "./Illustrations";
import { ArrowUpRight, ArrowUp, Github, Mail, Phone, Copy, Check, Quote, socialIcon } from "./Icons";

export const SectionHead = ({ eyebrow, title, children, id }) => (
  <div className="section-head">
    <p className="eyebrow" data-reveal>
      <span className="mono">{eyebrow}</span>
    </p>
    <h2 id={id} className="h2" data-reveal style={{ "--d": 1 }}>{title}</h2>
    {children && <p className="section-lead" data-reveal style={{ "--d": 2 }}>{children}</p>}
  </div>
);

/* ------------------------------------------------------------------ About */
export function About() {
  const stats = [
    { n: "4+", l: "Years building for the web" },
    { n: `${projects.length}+`, l: "Projects shipped, web & mobile" },
    { n: `${experience.length}`, l: "Teams I've built with" },
  ];
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="portrait-wrap" data-reveal>
          <div className="portrait">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="700" height="700" loading="lazy" decoding="async" />
          </div>
          <a href="#contact" className="portrait-badge" aria-label="Get in touch">
            <CircleText text="FRONTEND ENGINEER • WEB & MOBILE • " />
          </a>
          <div className="portrait-card">
            <span className="mono">Currently</span>
            <strong>Building for the web</strong>
          </div>
        </div>

        <div>
          <SectionHead id="about-title" eyebrow="(03) About me" title={<>Precision of a surveyor, <em className="serif">craft</em> of an engineer.</>} />
          <div className="about-cards">
            {about.map((a, i) => (
              <article key={a.title} className="about-card" data-reveal style={{ "--d": i + 2 }}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
          <dl className="stats">
            {stats.map((s, i) => (
              <div key={s.l} data-reveal style={{ "--d": i + 4 }}>
                <dt>{s.l}</dt>
                <dd>{s.n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Services */
export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" eyebrow="(04) Services" title={<>What I can do <em className="serif">for you</em></>}>
          From the first wireframe to the final deploy, I care about how it looks, how it feels and how fast it loads.
        </SectionHead>
        <ol className="service-list">
          {services.map((s, i) => (
            <li key={s.n} className="service" data-reveal style={{ "--d": i }}>
              <span className="mono service-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="service-arrow" aria-hidden="true"><ArrowUpRight /></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Work */
const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
};

function ProjectCard({ p, index, onOpen, featured }) {
  return (
    <article className={`project ${featured ? "project-featured" : ""}`} data-reveal style={{ "--d": index % 3 }} onPointerMove={glow}>
      <button type="button" className="project-media" onClick={() => onOpen(p)} aria-label={`Open ${p.name} gallery`}>
        <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>
        {p.images ? (
          <img src={p.images[0]} alt={`${p.name} — screenshot`} loading="lazy" decoding="async" width="1600" height="900" />
        ) : (
          <ProjectCover project={p} />
        )}
        <span className="project-view" aria-hidden="true">View <ArrowUpRight width={16} height={16} /></span>
      </button>
      <div className="project-body">
        <div className="project-top">
          <span className="mono project-kind">{p.kind}</span>
          <span className="mono project-year">{p.year}</span>
        </div>
        <h3 className="project-title">
          <button type="button" onClick={() => onOpen(p)}>{p.name}</button>
        </h3>
        <p>{p.desc}</p>
        <ul className="tags" aria-label="Built with">
          {p.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="project-links">
          {p.link && (
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Live site <ArrowUpRight width={16} height={16} />
            </a>
          )}
          {p.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
              {l.label} <ArrowUpRight width={16} height={16} />
            </a>
          ))}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
              <Github width={16} height={16} /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work({ onOpen }) {
  const [showAll, setShowAll] = useState(false);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const visible = showAll ? rest : rest.slice(0, 6);
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work-title" eyebrow="(01) Selected work" title={<>Products I've <em className="serif">helped ship</em></>}>
          iOS & Android apps, federal government platforms, fintech products and startup builds. Click any project to take a closer look.
        </SectionHead>

        <div className="featured-list">
          {featured.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} onOpen={onOpen} featured />)}
        </div>

        <h3 className="sub-head" data-reveal><span className="mono">More projects</span></h3>
        <div className="project-grid">
          {visible.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} onOpen={onOpen} />)}
        </div>
        {rest.length > 6 && (
          <div className="center" data-reveal>
            <button type="button" className="btn btn-ghost" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
              {showAll ? "Show fewer" : `Show all ${rest.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Experience */
export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead id="experience-title" eyebrow="(02) Experience" title={<>Where I've <em className="serif">made an impact</em></>}>
          Four years of contract and product work for government, fintech, logistics and travel teams.
        </SectionHead>
        <ol className="timeline">
          {experience.map((x, i) => (
            <li key={x.company} className="job" data-reveal style={{ "--d": i % 3 }}>
              <div className="job-meta">
                <span className="mono job-dates">{x.dates}</span>
                <span className="job-place">{x.place}</span>
              </div>
              <div className="job-main">
                <h3>{x.company}</h3>
                <p className="job-role">{x.role}</p>
                <ul>
                  {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Testimonials */
export function Testimonials() {
  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHead id="reviews-title" eyebrow="(05) Kind words" title={<>People I've <em className="serif">worked with</em></>} />
        <div className="review-grid">
          {testimonials.map((t, i) => (
            <figure key={t.name} className="review" data-reveal style={{ "--d": i }} onPointerMove={glow}>
              <Quote className="review-quote" />
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption>
                <img src={t.img} alt="" width="48" height="48" loading="lazy" decoding="async" />
                <span>{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-card" data-reveal>
          <div className="contact-glow" aria-hidden="true" />
          <ContactArt />
          <p className="eyebrow"><span className="mono">(06) Contact</span></p>
          <h2 id="contact-title" className="display contact-title">
            Have a project in mind?<br />
            <em className="serif">Let's build it.</em>
          </h2>
          <p className="section-lead">
            Whether it's a web platform or an iOS & Android app, tell me about your idea and I'll get back within a day.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary btn-lg magnetic" href={`mailto:${profile.email}?subject=Project%20enquiry`}>
              <Mail width={18} height={18} /> {profile.email}
            </a>
            <button type="button" className="btn btn-ghost btn-lg" onClick={copy} aria-live="polite">
              {copied ? <><Check width={18} height={18} /> Copied!</> : <><Copy width={18} height={18} /> Copy email</>}
            </button>
          </div>
          <ul className="contact-socials">
            {socials.map((s) => {
              const Ico = socialIcon[s.id];
              return (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={s.label}>
                    <Ico /> <span>{s.label}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a href={`tel:${profile.phone}`} aria-label={`Call ${profile.phoneDisplay}`}>
                <Phone /> <span>{profile.phoneDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Footer */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-big" aria-hidden="true">{profile.handle}</p>
        <div className="footer-row">
          <p>© {new Date().getFullYear()} {profile.name}. Designed & built with care.</p>
          <a href="#top" className="link-arrow">Back to top <ArrowUp width={16} height={16} /></a>
        </div>
      </div>
    </footer>
  );
}
