export default function Testimonials() {
  const reviews = [
    {
      quote: "Highest converting creative we ran all year.",
      name: "Ankit Sharma",
      role: "Head of Growth",
      brand: "D2C Skincare Co",
      logo: "/logos/brand1.svg"
    },
    {
      quote: "UGC that actually understands performance metrics.",
      name: "Sarah Lee",
      role: "Paid Media Lead",
      brand: "FinTech App",
      logo: "/logos/brand2.svg"
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-8 mb-28">
      {reviews.map((r, i) => (
        <div
          key={i}
          className="bg-surface rounded-2xl p-6 border border-white/5"
        >
          <p className="text-lg font-medium bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            “{r.quote}”
          </p>

          <div className="flex items-center gap-4 mt-6">
            <img src={r.logo} className="h-8" />
            <div>
              <p className="text-sm">{r.name}</p>
              <p className="text-xs text-textSecondary">
                {r.role}, {r.brand}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
