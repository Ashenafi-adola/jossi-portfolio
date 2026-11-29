import { useEffect } from "react";
import { FiX } from "react-icons/fi";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
    >
      <article
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={project.title} className="h-64 w-full object-cover md:h-80" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream text-ink"
            aria-label="Close project details"
          >
            <FiX size={20} />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-ember">
            {project.category} · {project.year}
          </p>
          <h3 id="project-title" className="mt-2 font-display text-3xl font-bold">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">Client: {project.client}</p>
          <p className="mt-4 leading-relaxed text-ink/80">{project.summary}</p>
          <p className="mt-4 text-sm text-muted">
            Replace this image with your final mockup by swapping the URL in{" "}
            <code className="rounded bg-sand px-1">src/data/content.js</code>.
          </p>
        </div>
      </article>
    </div>
  );
}
