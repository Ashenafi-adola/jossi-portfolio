import { FiArrowDownRight, FiMapPin } from "react-icons/fi";
import { about, designer } from "../data/content";
import Button from "./Button";

export default function Hero() {
  const [first, ...rest] = designer.name.split(" ");
  const years = about.stats.find((s) => s.label === "Years designing")?.value;

  return (
    <section id="home" className="grain relative overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-glow-1 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-glow-2 blur-3xl" />

      <div className="relative z-[2] mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:pb-24">
        <div>
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance
          </div>

          <h1 className="animate-fade-up font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {first}
            <br />
            <span className="text-accent-text">{rest.join(" ")}</span>
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {designer.intro}
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4">
            <Button href="#portfolio">
              View work
              <FiArrowDownRight />
            </Button>
            <Button href="#contact" variant="ghost">
              Start a project
            </Button>
          </div>

          <p className="animate-fade-up mt-8 flex items-center gap-2 text-sm text-muted">
            <FiMapPin className="text-accent-text" aria-hidden="true" />
            {designer.role} · {designer.location}
          </p>
        </div>

        <div className="animate-fade-up relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-fg/5" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface-2 shadow-soft">
            <img
              src={designer.portrait}
              alt={`Portrait of ${designer.name}`}
              className="aspect-[4/5] w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
              <p className="font-display text-2xl font-bold">{designer.name}</p>
              <p className="text-sm text-white/80">{designer.role}</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-2xl border border-line bg-panel px-5 py-4 text-on-panel shadow-xl md:-left-10">
            <p className="font-display text-3xl font-bold">{years}+</p>
            <p className="text-xs uppercase tracking-widest text-on-panel/70">Years of craft</p>
          </div>
        </div>
      </div>
    </section>
  );
}
