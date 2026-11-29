import { DiIllustrator, DiPhotoshop } from "react-icons/di";
import { MdOutlineBrush, MdOutlineMovieFilter } from "react-icons/md";
import { SiFigma } from "react-icons/si";
import { TbBrandAdobeIndesign } from "react-icons/tb";
import { about } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

const toolIcons = {
  Photoshop: DiPhotoshop,
  Illustrator: DiIllustrator,
  Figma: SiFigma,
  InDesign: TbBrandAdobeIndesign,
  "After Effects": MdOutlineMovieFilter,
  Procreate: MdOutlineBrush,
};

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useReveal(delay);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading eyebrow="About" title="Design with intention, not decoration." />

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-fg/85">{about.bio}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.story}</p>
          </Reveal>

          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 80}
                className="rounded-2xl border border-line bg-surface p-4"
              >
                <dd className="font-display text-3xl font-bold text-accent-text">{stat.value}</dd>
                <dt className="mt-1 text-xs uppercase tracking-wider text-muted">{stat.label}</dt>
              </Reveal>
            ))}
          </dl>

          <Reveal className="mt-10">
            <h3 className="mb-4 font-display text-xl font-semibold">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {about.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-sm transition hover:border-accent hover:text-accent-text"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="space-y-10">
          <Reveal>
            <h3 className="mb-5 font-display text-xl font-semibold">Experience</h3>
            <ol className="relative space-y-6 border-l border-line pl-6">
              {about.experience.map((job) => (
                <li key={job.title} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" />
                  <p className="text-xs uppercase tracking-[0.2em] text-accent-text">{job.year}</p>
                  <p className="mt-1 font-medium">{job.title}</p>
                  <p className="text-sm text-muted">{job.place}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <h3 className="mb-5 font-display text-xl font-semibold">Design tools</h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {about.tools.map((name) => {
                const Icon = toolIcons[name];
                return (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-sm transition hover:-translate-y-0.5 hover:border-accent"
                  >
                    {Icon && <Icon size={22} className="shrink-0 text-accent-text" aria-hidden="true" />}
                    {name}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
