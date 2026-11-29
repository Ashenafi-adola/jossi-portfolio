const items = [
  "Logo Design",
  "Brand Systems",
  "Poster Art",
  "Packaging",
  "Social Graphics",
  "UI / UX",
  "Art Direction",
  "Typography",
];

export default function Marquee() {
  const loop = [...items, ...items];

  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-panel py-4 text-on-panel"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 font-display text-xl font-semibold">
            {item}
            <span className="text-accent">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
