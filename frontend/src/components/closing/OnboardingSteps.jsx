function OnboardingSteps() {
  const steps = [
    {
      step: "01",
      title: "Book Your Strategy Sync",
      desc: "Schedule a 15-minute call to align on goals, hooks, and timelines.",
    },
    {
      step: "02",
      title: "Secure Your Slot",
      desc: "A 50% deposit invoice is sent to lock your production dates.",
    },
    {
      step: "03",
      title: "Ship Your Product",
      desc: "We begin filming the moment your product arrives.",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h3 className="text-lg font-semibold mb-6">
        The 3-Step Onboarding
      </h3>

      <div className="space-y-6">
        {steps.map((s, i) => (
          <div key={i} className="flex gap-4">
            <span className="text-emerald-400 font-mono">
              {s.step}
            </span>
            <div>
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-slate-400 mt-1">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <a
        href="#"
        className="block mt-8 text-center bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-semibold py-3 rounded-lg transition"
      >
        Book 15-Min Strategy Sync
      </a>
    </div>
  );
}
export default OnboardingSteps;