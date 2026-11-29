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
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-cream">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 font-display text-xl font-semibold">
            {item}
            <span className="text-ember">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
