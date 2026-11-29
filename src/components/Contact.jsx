import { useState } from "react";
import { FaBehance, FaDribbble, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { designer } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

const initial = { name: "", email: "", project: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");
  const ref = useReveal();

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill in your name, email, and project notes.");
      return;
    }
    setStatus(`Thanks ${form.name}. I’ll reply within 2 business days.`);
    setForm(initial);
  };

  return (
    <section id="contact" className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={
              <span className="text-cream">
                Let’s make something <span className="text-ember">unforgettable.</span>
              </span>
            }
          />
          <p className="max-w-md text-cream/70">
            Tell me about your brand, timeline, and what success looks like. I take a limited number of
            projects each quarter.
          </p>

          <ul className="mt-10 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <FiMail className="text-ember" />
              <a href={`mailto:${designer.email}`} className="hover:text-ember">
                {designer.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-ember" />
              <a href={`tel:${designer.phone.replace(/\s/g, "")}`} className="hover:text-ember">
                {designer.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMapPin className="text-ember" />
              {designer.location}
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            {[
              [FaInstagram, designer.socials.instagram, "Instagram"],
              [FaBehance, designer.socials.behance, "Behance"],
              [FaDribbble, designer.socials.dribbble, "Dribbble"],
              [FaLinkedinIn, designer.socials.linkedin, "LinkedIn"],
            ].map(([Icon, href, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 transition hover:border-ember hover:bg-ember"
              >
                <Icon />
              </a>
            ))}
          </div>

          <a
            href={`https://wa.me/${designer.whatsapp}?text=${encodeURIComponent("Hi Ava, I’d like to talk about a design project.")}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-ink transition hover:-translate-y-0.5"
          >
            <FaWhatsapp size={18} />
            Chat on WhatsApp
          </a>
        </div>

        <form
          ref={ref}
          onSubmit={onSubmit}
          className="reveal rounded-3xl bg-cream p-6 text-ink shadow-2xl md:p-8"
        >
          <label className="mb-4 block text-sm">
            Name
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none transition focus:border-ember"
              placeholder="Your name"
            />
          </label>
          <label className="mb-4 block text-sm">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none transition focus:border-ember"
              placeholder="you@studio.com"
            />
          </label>
          <label className="mb-4 block text-sm">
            Project type
            <select
              name="project"
              value={form.project}
              onChange={onChange}
              className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none transition focus:border-ember"
            >
              <option value="">Select a service</option>
              <option>Logo design</option>
              <option>Branding</option>
              <option>Poster design</option>
              <option>Social media graphics</option>
              <option>UI/UX design</option>
            </select>
          </label>
          <label className="mb-6 block text-sm">
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              rows={4}
              className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-paper px-4 py-3 outline-none transition focus:border-ember"
              placeholder="Tell me about the project…"
            />
          </label>
          <Button as="button" type="submit" className="w-full">
            Send inquiry
          </Button>
          {status && <p className="mt-4 text-sm text-muted">{status}</p>}
        </form>
      </div>
    </section>
  );
}
