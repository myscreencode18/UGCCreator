const categories = [
  "All",
  "Organic Social",
  "Paid Ads",
  "ASMR & Aesthetic",
  "Educational/Tutorial",
];

export default function StrategyFilter({ active, setActive }) {
  return (
    <div className="flex justify-center mb-12">
      <div className="flex gap-2 bg-surface p-2 rounded-full border border-white/5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm transition ${
              active === cat
                ? "bg-accent text-bg"
                : "text-textSecondary hover:text-textPrimary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
