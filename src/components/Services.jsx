import { HiOutlineSparkles } from "react-icons/hi";
import { services } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <SectionHeading eyebrow="Services" title="What we can make together." />

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} delay={i * 80} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service, delay }) {
  const ref = useReveal(delay);

  return (
    <article
      ref={ref}
      className="reveal group rounded-3xl border border-ink/10 bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:border-ember hover:bg-ink hover:text-cream"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="font-display text-sm tracking-widest text-ember">{service.id}</span>
        <HiOutlineSparkles className="text-ember transition group-hover:rotate-12" />
      </div>
      <h3 className="font-display text-2xl font-semibold md:text-3xl">{service.title}</h3>
      <p className="mt-3 leading-relaxed text-muted group-hover:text-cream/75">{service.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {service.details.map((item) => (
          <li
            key={item}
            className="rounded-full border border-ink/10 px-3 py-1 text-xs group-hover:border-cream/20"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
