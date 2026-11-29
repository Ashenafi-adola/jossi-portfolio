import { FiArrowDownRight, FiMapPin } from "react-icons/fi";
import { designer } from "../data/content";
import Button from "./Button";

export default function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-ember/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-sage/40 blur-3xl" />

      <div className="relative z-[2] mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 md:grid-cols-[1.15fr_0.85fr] md:px-8 md:pb-24">
        <div>
          <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
            Available for freelance
          </div>

          <h1 className="animate-fade-up font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {designer.name.split(" ")[0]}
            <br />
            <span className="text-ember">{designer.name.split(" ")[1]}</span>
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
            <FiMapPin className="text-ember" />
            {designer.role} · {designer.location}
          </p>
        </div>

        <div className="animate-fade-up relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-ink/5" />
          <div className="animate-float relative overflow-hidden rounded-[2rem] border border-ink/10 bg-sand shadow-2xl">
            <img
              src={designer.portrait}
              alt={`${designer.name} portrait`}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-6 text-cream">
              <p className="font-display text-2xl font-bold">{designer.name}</p>
              <p className="text-sm text-cream/80">{designer.role}</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-ink px-5 py-4 text-cream shadow-xl md:-left-10">
            <p className="font-display text-3xl font-bold">8+</p>
            <p className="text-xs uppercase tracking-widest text-cream/70">Years of craft</p>
          </div>
        </div>
      </div>
    </section>
  );
}
