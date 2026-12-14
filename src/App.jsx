import { useEffect, useState } from "react";
import Nav, { navLinks } from "./components/Nav";
import Hero from "./components/Hero";
import { About, Services, Work, Experience, Testimonials, Contact, Footer } from "./components/Sections";
import ProjectModal from "./components/ProjectModal";

function useRevealOnScroll() {
  useEffect(() => {
    const pending = () => document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      pending().forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    pending().forEach((el) => io.observe(el));
    // Elements added later (e.g. "Show all projects") get observed too.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          if (n.matches("[data-reveal]:not(.is-in)")) io.observe(n);
          n.querySelectorAll?.("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
        });
      }
    });
    mo.observe(document.getElementById("main") || document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = ["top", ...navLinks.map((l) => l.id)].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === "top" ? "" : e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

function useScrollProgress() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - root.clientHeight;
      root.style.setProperty("--progress", max > 0 ? (root.scrollTop / max).toFixed(4) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}

function useMagnetic() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const els = [...document.querySelectorAll(".magnetic")];
    const move = (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = (e) => { e.currentTarget.style.transform = ""; };
    els.forEach((el) => { el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); });
    return () => els.forEach((el) => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
  }, []);
}

export default function App() {
  const [project, setProject] = useState(null);
  const active = useActiveSection();
  useRevealOnScroll();
  useScrollProgress();
  useMagnetic();

  useEffect(() => {
    document.documentElement.classList.add("is-ready");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", !!project);
  }, [project]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <Nav active={active} />
      <main id="main">
        <Hero />
        <Work onOpen={setProject} />
        <Experience />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={project} onClose={() => setProject(null)} />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
