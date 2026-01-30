function ToolkitList() {
  const tools = [
    {
      icon: "🎥",
      title: "Visuals",
      desc: "Sony ZV-E1 · 4K cinematic depth that outperforms mobile UGC",
    },
    {
      icon: "🎙️",
      title: "Audio",
      desc: "Rode Wireless PRO for clean dialogue in any environment",
    },
    {
      icon: "💡",
      title: "Lighting",
      desc: "Aputure studio lighting for premium, brand-safe skin tones",
    },
    {
      icon: "🧠",
      title: "Post-Production",
      desc: "Premiere Pro & After Effects for captions, motion & grading",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
      <h3 className="text-lg font-semibold mb-6">
        High-Performance Toolkit
      </h3>

      <ul className="space-y-6">
        {tools.map((tool, i) => (
          <li key={i} className="flex gap-4">
            <span className="text-xl">{tool.icon}</span>
            <div>
              <p className="font-medium">{tool.title}</p>
              <p className="text-sm text-slate-400 leading-relaxed">
                {tool.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ToolkitList;