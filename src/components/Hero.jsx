import { Fragment, useEffect, useRef, useState } from "react";
import { profile, stack } from "../data";
import { ArrowRight, Download, MapPin } from "./Icons";

const shippedFor = ["Federal Ministry of Housing", "Ministry of Finance (M-REIF)", "CIPMN", "Tapnob", "Tidmuv"];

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
          <p className="hero-hello intro" style={{ "--i": 0 }}>
            <img src={profile.photo} alt="" width="40" height="40" />
            <span>
              <strong>{profile.name}</strong>
              <span>Frontend & React Native developer</span>
            </span>
          </p>

          <h1 id="hero-title" className="display">
            <span className="sr-only">{profile.name}, frontend and React Native developer: </span>
            <Words start={1}>I build web and</Words>
            <Words start={5}>mobile apps for</Words>
            <span className="word"><span style={{ "--i": 8 }}><span className="hl">government,</span></span></span>{" "}
            <span className="word"><span style={{ "--i": 9 }}><span className="hl">fintech</span></span></span>{" "}
            <Words start={10}>and startups.</Words>
          </h1>

          <p className="hero-lead intro" style={{ "--i": 10 }}>
            I'm a frontend and React Native developer in Kaduna, Nigeria. Over the last four years I've shipped the
            Renewed Hope housing portal, the Tapnob app for iOS and Android, CIPMN's member platforms and more.
            Right now I'm at Qshelter.
          </p>

          <div className="hero-ctas intro" style={{ "--i": 11 }}>
            <a className="btn btn-primary btn-lg magnetic" href="#work">
              See my work <ArrowRight width={18} height={18} />
            </a>
            <a className="btn btn-ghost btn-lg" href={profile.resume} download>
              <Download width={18} height={18} /> Résumé
            </a>
          </div>

          <div className="shipped intro" style={{ "--i": 12 }}>
            <p className="mono">Shipped for</p>
            <ul>
              {shippedFor.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </div>

        <div className="hero-visual intro" style={{ "--i": 5 }} ref={artRef} aria-hidden="true">
          <figure className="shot shot-browser">
            <span className="browser-bar"><i /><i /><i /><b>renewedhopehomes.fmhud.gov.ng</b></span>
            <img src="/img/projects/rh2.webp" alt="" width="1600" height="900" fetchpriority="high" />
            <figcaption className="shot-tag"><span className="mono">Next.js</span> Renewed Hope portal</figcaption>
          </figure>
          <figure className="shot shot-phone">
            <img src="/img/projects/tapnob-m-home-dark.webp" alt="" width="498" height="1080" />
            <figcaption className="shot-tag"><span className="mono">React Native</span> Tapnob app</figcaption>
          </figure>
          <p className="shot-loc"><MapPin width={14} height={14} /> Kaduna, Nigeria</p>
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
