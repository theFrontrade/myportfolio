import { useEffect, useRef, useState } from "react";
import ProjectCover from "./ProjectCover";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, Github } from "./Icons";

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  const [closing, setClosing] = useState(false);
  const count = project?.images?.length ?? 1;

  useEffect(() => {
    const d = ref.current;
    if (project && d && !d.open) {
      setIdx(0);
      setClosing(false);
      d.showModal();
    }
  }, [project]);

  const close = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return finish();
    setClosing(true);
    setTimeout(finish, 280);
  };
  const finish = () => {
    ref.current?.close();
    setClosing(false);
    onClose();
  };

  const go = (dir) => setIdx((i) => (i + dir + count) % count);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Swipe support on touch screens.
  const touch = useRef(0);

  return (
    <dialog
      ref={ref}
      className={`modal ${closing ? "is-closing" : ""}`}
      aria-labelledby="modal-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === ref.current && close()}
    >
      {project && (
        <div className="modal-inner">
          <header className="modal-head">
            <div>
              <p className="mono modal-kind">{project.kind}</p>
              <h2 id="modal-title">{project.name}</h2>
            </div>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close gallery" autoFocus>
              <Close />
            </button>
          </header>

          <div
            className="gallery"
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            }}
          >
            <div className="gallery-track" style={{ transform: `translateX(${-idx * 100}%)` }}>
              {project.images ? project.images.map((src, i) => (
                <img key={src} src={src} alt={`${project.name} screen ${i + 1} of ${count}`} aria-hidden={i !== idx} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
              )) : <ProjectCover project={project} />}
            </div>
            {count > 1 && (
              <>
                <button type="button" className="gallery-nav prev" onClick={() => go(-1)} aria-label="Previous screen"><ArrowLeft /></button>
                <button type="button" className="gallery-nav next" onClick={() => go(1)} aria-label="Next screen"><ArrowRight /></button>
              </>
            )}
          </div>

          {count > 1 && (
            <div className="thumbs" role="tablist" aria-label="Screens">
              {project.images.map((src, i) => (
                <button key={src} type="button" role="tab" aria-selected={i === idx} aria-label={`Screen ${i + 1}`} className={i === idx ? "is-active" : ""} onClick={() => setIdx(i)}>
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}

          <div className="modal-body">
            <p>{project.desc}</p>
            <ul className="tags">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="project-links">
              {project.link && <a className="btn btn-primary btn-sm" href={project.link} target="_blank" rel="noopener noreferrer">Visit live site <ArrowUpRight width={16} height={16} /></a>}
              {project.links?.map((l) => <a key={l.href} className="btn btn-ghost btn-sm" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <ArrowUpRight width={16} height={16} /></a>)}
              {project.github && <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noopener noreferrer"><Github width={16} height={16} /> Source code</a>}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
