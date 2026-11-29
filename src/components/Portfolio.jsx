import { useMemo, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { categories, projects } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import ProjectModal from "./ProjectModal";
import SectionHeading from "./SectionHeading";

function Card({ project, onOpen, delay }) {
  const ref = useReveal(delay);

  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => onOpen(project, e.currentTarget)}
      aria-label={`${project.title}, ${project.category}. Open project details`}
      className={`reveal group relative overflow-hidden rounded-3xl bg-surface-2 text-left ${
        project.tall ? "md:row-span-2" : ""
      }`}
    >
      <img
        src={project.image}
        alt=""
        loading="lazy"
        className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
          project.tall ? "h-full min-h-[420px]" : "h-72 md:h-80"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/75">{project.category}</p>
          <h3 className="mt-1 font-display text-2xl font-semibold">{project.title}</h3>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-strong text-white transition group-hover:rotate-45">
          <FiArrowUpRight />
        </span>
      </div>
    </button>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const [trigger, setTrigger] = useState(null);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const open = (project, el) => {
    setTrigger(el);
    setActive(project);
  };

  const close = () => {
    setActive(null);
    trigger?.focus();
  };

  return (
    <section id="portfolio" className="border-y border-line bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Selected work" title="Projects that made a mark." />

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  filter === cat
                    ? "bg-fg text-bg"
                    : "border border-line bg-bg text-muted hover:border-fg hover:text-fg"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Card key={project.id} project={project} onOpen={open} delay={i * 70} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={close} />
    </section>
  );
}
