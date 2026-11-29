import { DiIllustrator, DiPhotoshop } from "react-icons/di";
import { MdOutlineMovieFilter } from "react-icons/md";
import { SiFigma } from "react-icons/si";
import { TbBrandAdobe, TbBrandAdobeIndesign } from "react-icons/tb";
import { about } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

const toolIcons = [
  { icon: DiPhotoshop, label: "Photoshop" },
  { icon: DiIllustrator, label: "Illustrator" },
  { icon: SiFigma, label: "Figma" },
  { icon: TbBrandAdobeIndesign, label: "InDesign" },
  { icon: MdOutlineMovieFilter, label: "After Effects" },
  { icon: TbBrandAdobe, label: "Creative Cloud" },
];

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
            <p className="text-lg leading-relaxed text-ink/80">{about.bio}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.story}</p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {about.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80} className="rounded-2xl bg-paper p-4">
                <p className="font-display text-3xl font-bold text-ember">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <h3 className="mb-4 font-display text-xl font-semibold">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {about.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm transition hover:border-ember hover:text-ember"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="space-y-10">
          <Reveal>
            <h3 className="mb-5 font-display text-xl font-semibold">Experience</h3>
            <ul className="space-y-5">
              {about.experience.map((job) => (
                <li key={job.title} className="border-b border-ink/10 pb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-ember">{job.year}</p>
                  <p className="mt-1 font-medium">{job.title}</p>
                  <p className="text-sm text-muted">{job.place}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className="mb-5 font-display text-xl font-semibold">Design tools</h3>
            <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3">
              {toolIcons.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="group grid place-items-center rounded-2xl border border-ink/10 bg-paper p-4 transition hover:-translate-y-1 hover:border-ember hover:bg-ink hover:text-cream"
                  title={label}
                >
                  <Icon size={22} />
                </div>
              ))}
            </div>
            <ul className="space-y-4">
              {about.tools.map((tool) => (
                <li key={tool.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{tool.name}</span>
                    <span className="text-muted">{tool.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-sand">
                    <div
                      className="h-full rounded-full bg-ember"
                      style={{ width: `${tool.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
