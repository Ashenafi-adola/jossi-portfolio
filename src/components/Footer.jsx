import { FaBehance, FaDribbble, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { designer } from "../data/content";

const socials = [
  [FaInstagram, designer.socials.instagram, "Instagram"],
  [FaBehance, designer.socials.behance, "Behance"],
  [FaDribbble, designer.socials.dribbble, "Dribbble"],
  [FaLinkedinIn, designer.socials.linkedin, "LinkedIn"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-8 md:flex-row md:items-center md:px-8">
        <p className="font-display text-lg font-semibold">
          {designer.nickname}
          <span className="text-accent-text">.</span>
        </p>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {designer.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <div className="flex gap-4 text-muted">
            {socials.map(([Icon, href, label]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="transition hover:text-accent-text">
                <Icon />
              </a>
            ))}
          </div>
          <a href="#home" className="text-sm font-medium hover:text-accent-text">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
