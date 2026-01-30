export default function ProcessTimeline() {
  const steps = [
    { step: "01", title: "Strategy Call", desc: "Align on KPIs & brand voice" },
    { step: "02", title: "Scripting", desc: "Hooks & scripts in 48hrs" },
    { step: "03", title: "Production", desc: "Studio-grade filming" },
    { step: "04", title: "Delivery", desc: "Final assets + usage rights" }
  ];

  return (
    <div className="relative border-l border-white/10 pl-10">
      {steps.map((s) => (
        <div key={s.step} className="mb-12">
          <span className="text-accent font-bold">
            {s.step}
          </span>
          <h4 className="text-xl font-heading mt-1">
            {s.title}
          </h4>
          <p className="text-textSecondary">
            {s.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
