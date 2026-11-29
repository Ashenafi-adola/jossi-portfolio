import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
    >
      <article
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-bg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={`${project.title} preview`} className="h-64 w-full object-cover md:h-80" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-bg text-fg shadow"
            aria-label="Close project details"
          >
            <FiX size={20} />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-accent-text">
            {project.category} · {project.year}
          </p>
          <h3 id="project-title" className="mt-2 font-display text-3xl font-bold">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">Client: {project.client}</p>
          <p className="mt-4 leading-relaxed text-fg/85">{project.summary}</p>
        </div>
      </article>
    </div>
  );
}
