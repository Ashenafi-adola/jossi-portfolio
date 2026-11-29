import { useState } from "react";
import { FaBehance, FaDribbble, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { designer } from "../data/content";
import { useReveal } from "../hooks/useReveal";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

const initial = { name: "", email: "", project: "", message: "" };
const firstName = designer.name.split(" ")[0];
const field =
  "mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-fg outline-none transition placeholder:text-muted/70 focus:border-accent focus-visible:outline-none";

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: "", text: "" });
  const ref = useReveal();

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const emailOk = /^\S+@\S+\.\S+$/.test(form.email.trim());
    if (!form.name.trim() || !emailOk || !form.message.trim()) {
      setStatus({ type: "error", text: "Please add your name, a valid email, and a few project notes." });
      return;
    }

    // No backend: open the visitor's email app with the inquiry pre-filled.
    const subject = `${form.project || "Project"} inquiry from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${designer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({ type: "success", text: "Your email app should open with the message ready to send." });
    setForm(initial);
  };

  const socials = [
    [FaInstagram, designer.socials.instagram, "Instagram"],
    [FaBehance, designer.socials.behance, "Behance"],
    [FaDribbble, designer.socials.dribbble, "Dribbble"],
    [FaLinkedinIn, designer.socials.linkedin, "LinkedIn"],
  ];

  return (
    <section id="contact" className="border-t border-line bg-panel text-on-panel">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <SectionHeading
            eyebrow="Contact"
            tone="panel"
            title={
              <>
                Let’s make something <span className="text-accent">unforgettable.</span>
              </>
            }
          />
          <p className="max-w-md text-on-panel/70">
            Tell me about your brand, timeline, and what success looks like. I take a limited number of
            projects each quarter.
          </p>

          <ul className="mt-10 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <FiMail className="text-accent" aria-hidden="true" />
              <a href={`mailto:${designer.email}`} className="hover:text-accent">
                {designer.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-accent" aria-hidden="true" />
              <a href={`tel:${designer.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                {designer.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMapPin className="text-accent" aria-hidden="true" />
              {designer.location}
            </li>
          </ul>

          <div className="mt-8 flex gap-3">
            {socials.map(([Icon, href, label]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-on-panel/20 transition hover:border-accent hover:bg-accent-strong"
              >
                <Icon />
              </a>
            ))}
          </div>

          <a
            href={`https://wa.me/${designer.whatsapp}?text=${encodeURIComponent(`Hi ${firstName}, I’d like to talk about a design project.`)}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-black transition hover:-translate-y-0.5"
          >
            <FaWhatsapp size={18} aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>

        <form
          ref={ref}
          onSubmit={onSubmit}
          noValidate
          className="reveal rounded-3xl border border-line bg-bg p-6 text-fg shadow-2xl md:p-8"
        >
          <label className="mb-4 block text-sm">
            Name
            <input name="name" value={form.name} onChange={onChange} autoComplete="name" className={field} placeholder="Your name" />
          </label>
          <label className="mb-4 block text-sm">
            Email
            <input type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" className={field} placeholder="you@studio.com" />
          </label>
          <label className="mb-4 block text-sm">
            Project type
            <select name="project" value={form.project} onChange={onChange} className={field}>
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
            <textarea name="message" value={form.message} onChange={onChange} rows={4} className={`${field} resize-none`} placeholder="Tell me about the project…" />
          </label>
          <Button as="button" type="submit" className="w-full">
            Send inquiry
          </Button>
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 min-h-5 text-sm ${status.type === "error" ? "text-accent-text" : "text-muted"}`}
          >
            {status.text}
          </p>
        </form>
      </div>
    </section>
  );
}
