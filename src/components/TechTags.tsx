// Technológia-címkék a Rólam szekció címkéinek stílusával (ugyanaz a színsor, ugyanazok az osztályok).
// Az osztálynevek teljes stringek, hogy a Tailwind a buildkor megtalálja őket.
const TAG_COLOR_CLASSES = [
  "border-primary/30 text-primary",
  "border-accent/30 text-accent",
  "border-cyber-purple/30 text-cyber-purple",
  "border-neon-orange/30 text-neon-orange",
  "border-red-400/30 text-red-400",
  "border-green-400/30 text-green-400",
  "border-pink-400/30 text-pink-400",
];

export function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item, index) => (
        <li
          key={item}
          className={`px-4 py-2 bg-secondary border ${TAG_COLOR_CLASSES[index % TAG_COLOR_CLASSES.length]} text-sm font-medium font-orbitron uppercase`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
