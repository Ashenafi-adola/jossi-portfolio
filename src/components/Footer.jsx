import { designer } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-8 md:flex-row md:items-center md:px-8">
        <p className="font-display text-lg font-semibold">
          AVA<span className="text-ember">.</span>
        </p>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {designer.name}. All rights reserved.
        </p>
        <a href="#home" className="text-sm font-medium hover:text-ember">
          Back to top
        </a>
      </div>
    </footer>
  );
}
