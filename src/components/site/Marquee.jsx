export default function Marquee({ items }) {
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-forest/10 bg-sun-pale/70 py-3.5">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-6 pr-6">
            <span className="mono whitespace-nowrap text-forest/85">{item}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-leaf/50" />
          </span>
        ))}
      </div>
    </div>
  );
}