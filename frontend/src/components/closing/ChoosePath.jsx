function ChoosePath() {
  const options = [
    {
      title: "The Starter Pack",
      desc: "I want to test the quality and see initial results.",
    },
    {
      title: "The Ad-Ready Bundle",
      desc: "I have a budget and I’m ready to scale paid social.",
      highlight: true,
    },
    {
      title: "The Monthly Retainer",
      desc: "I want a long-term content partner for growth.",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h3 className="text-lg font-semibold mb-6">
        Choose Your Starting Point
      </h3>

      <div className="space-y-4">
        {options.map((opt, i) => (
          <div
            key={i}
            className={`p-4 rounded-xl border cursor-pointer transition
              ${
                opt.highlight
                  ? "border-emerald-500 bg-emerald-500/5"
                  : "border-slate-800 hover:border-slate-600"
              }`}
          >
            <p className="font-medium">{opt.title}</p>
            <p className="text-sm text-slate-400 mt-1">{opt.desc}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 mt-6">
        Most brands start with the Ad-Ready Bundle before scaling.
      </p>
    </div>
  );
}
export default ChoosePath;