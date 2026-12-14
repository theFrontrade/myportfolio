import { Fragment, useEffect, useRef, useState } from "react";
import { profile, roles, stack } from "../data";
import { HeroArt } from "./Illustrations";
import { ArrowRight, Download, MapPin, Cap } from "./Icons";

function RotatingWord({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="rotator" aria-live="off">
      {words.map((w, n) => (
        <span key={w} className={n === i ? "is-current" : n === (i - 1 + words.length) % words.length ? "is-prev" : ""} aria-hidden={n !== i}>
          {w}
        </span>
      ))}
    </span>
  );
}

const Words = ({ children, start = 0 }) =>
  children.split(" ").map((w, i) => (
    <Fragment key={i}>
      <span className="word"><span style={{ "--i": start + i }}>{w}</span></span>{" "}
    </Fragment>
  ));

export default function Hero() {
  const artRef = useRef(null);

  // Subtle pointer parallax on the illustration layers.
  useEffect(() => {
    const el = artRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - 0.5;
        const y = e.clientY / innerHeight - 0.5;
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="display">
            <span className="sr-only">{profile.name} — {profile.role}. </span>
            <span aria-hidden="true">
              <Words start={1}>I craft</Words>
              <span className="word"><span style={{ "--i": 3 }}><em className="serif">delightful</em></span></span>{" "}
              <Words start={4}>web & mobile</Words>
              <Words start={7}>experiences people love.</Words>
            </span>
          </h1>

          <p className="hero-lead intro" style={{ "--i": 8 }}>
            Hi, I'm <strong>{profile.name}</strong> ({profile.handle}) — a frontend & mobile engineer with four years of
            experience using React, React Native, Next.js & TypeScript to build <RotatingWord words={roles.map((r) => `${r}.`)} />
          </p>

          <div className="hero-ctas intro" style={{ "--i": 9 }}>
            <a className="btn btn-primary btn-lg magnetic" href="#work">
              See my work <ArrowRight width={18} height={18} />
            </a>
            <a className="btn btn-ghost btn-lg" href={profile.resume} download>
              <Download width={18} height={18} /> Résumé
            </a>
          </div>

          <ul className="hero-meta intro" style={{ "--i": 10 }}>
            <li><MapPin width={16} height={16} /> {profile.location}</li>
            <li><Cap width={16} height={16} /> {profile.education}</li>
          </ul>
        </div>

        <div className="hero-visual intro" style={{ "--i": 4 }} ref={artRef}>
          <HeroArt />
        </div>
      </div>

      <div className="marquee" aria-label="Technologies I use">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1}>
              {stack.map((s) => (
                <li key={s}>
                  <span className="star" aria-hidden="true">✦</span> {s}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
