function ServiceCard({ title, subtitle, features, featured, priceHint }) {
  return (
    <div
      className={`relative rounded-2xl p-8 border ${
        featured
          ? "border-accent shadow-[0_0_40px_rgba(16,185,129,0.15)] scale-[1.02]"
          : "border-white/10"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-bg text-xs px-4 py-1 rounded-full">
          Most Popular
        </span>
      )}

      <h3 className="text-2xl font-heading mb-1">{title}</h3>
      <p className="text-textSecondary mb-6">{subtitle}</p>

      <ul className="space-y-3 mb-8">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            {f}
          </li>
        ))}
      </ul>

      <button
        className={`w-full ${
          featured ? "btn-primary" : "btn-secondary"
        }`}
      >
        Request This Package
      </button>

      <p className="text-xs text-center text-textSecondary mt-4">
        {priceHint}
      </p>
    </div>
  );
}
export default ServiceCard;