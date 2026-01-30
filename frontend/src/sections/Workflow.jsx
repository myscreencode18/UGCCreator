import { Target, Package, Video, Rocket } from "lucide-react";

export default function SmoothSailingWorkflow() {
  const steps = [
    {
      step: "01",
      title: "The Strategy Sync",
      icon: Target,
      microProof: "KPIs + hooks approved",
      desc: (
        <>
          After your deposit clears, we jump on a
          <strong> 20-minute kickoff call</strong>.
          We align on brand voice, audience, and the hooks
          we’ll be testing.
          <br />
          <span className="text-textSecondary text-sm block mt-2">
            You bring the brief. We bring the creative direction.
          </span>
        </>
      ),
    },
    {
      step: "02",
      title: "Product Logistics",
      icon: Package,
      microProof: "Clock starts on arrival",
      desc: (
        <>
          You ship the product to our studio.
          Production begins the moment it arrives.
          <br />
          <span className="text-textSecondary text-sm block mt-2">
            Digital brands? We use screen-share or asset transfer instead.
          </span>
        </>
      ),
    },
    {
      step: "03",
      title: "Content Production",
      icon: Video,
      microProof: "High-retention edit style",
      desc: (
        <>
          We script, film, and edit using proven
          high-retention frameworks.
          <ul className="text-sm text-textSecondary mt-2 space-y-1">
            <li>• A-Roll: Authentic delivery</li>
            <li>• B-Roll: Dynamic product shots</li>
            <li>• Native captions & trending audio</li>
          </ul>
        </>
      ),
    },
    {
      step: "04",
      title: "Review & Deploy",
      icon: Rocket,
      microProof: "Ad-ready formats",
      desc: (
        <>
          Videos are delivered via Drive or Dropbox.
          <br />
          <span className="text-textSecondary text-sm block mt-2">
            One revision round + posting best-practices included.
          </span>
        </>
      ),
    },
  ];

  return (
    <section className="relative py-28 bg-[#020617] text-textPrimary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* 1️⃣ TRUST STRIP */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-textSecondary mb-14">
          <span>⚡ Avg Delivery: 5–7 Days</span>
          <span>🔁 1 Free Revision</span>
          <span>📁 Drive / Dropbox Delivery</span>
          <span>📜 Usage Rights Included</span>
        </div>

        {/* HEADER */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-4xl md:text-5xl font-heading mb-6">
            Smooth Sailing Workflow
          </h2>
          <p className="text-textSecondary text-lg">
            From sign-off to going viral in four simple steps.
            We handle the heavy lifting — you handle the growth.
          </p>
        </div>

        {/* 2️⃣ PROGRESS INDICATOR */}
        <div className="flex justify-between items-center max-w-3xl mx-auto mb-20">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex items-center">
              <div className="flex flex-col items-center w-full">
                <span className="w-3 h-3 rounded-full bg-accent mb-2" />
                <span className="text-xs text-textSecondary">{s.title.split(' ')[0]}</span>
              </div>
              {i !== steps.length - 1 && (
                <div className="h-px flex-1 bg-white/10" />
              )}
            </div>
          ))}
        </div>

        {/* 3️⃣ WORKFLOW CARDS */}
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="group relative bg-surface rounded-2xl p-6 border border-white/5
                           hover:border-white/10 transition-all hover:scale-[1.02]"
              >
                {/* STEP BADGE */}
                <span className="absolute -top-3 -left-3 bg-accent text-bg
                                 text-xs font-bold px-3 py-1 rounded-full">
                  {s.step}
                </span>

                {/* ICON */}
                <Icon className="w-6 h-6 text-accent mb-4" />

                {/* TITLE */}
                <h3 className="text-lg font-heading mb-1">{s.title}</h3>

                {/* MICRO-PROOF */}
                <p className="text-xs text-textSecondary mb-3">
                  {s.microProof}
                </p>

                {/* DESC */}
                <div className="text-sm leading-relaxed">{s.desc}</div>

                {/* HOVER EXTRA LINE */}
                <p className="text-xs text-textSecondary opacity-0 group-hover:opacity-100 mt-3 transition">
                  {i === 2 && "Includes platform-native captions"}
                </p>
              </div>
            );
          })}
        </div>

        {/* 4️⃣ “YOU ONLY DO THIS” MICRO-HIGHLIGHT */}
        <p className="text-center mt-16 text-lg">
          <span className="text-accent font-semibold">
            Your only involvement:
          </span>{" "}
          20-min call + product shipment.
          <br />
          <span className="text-textSecondary">
            We handle everything else.
          </span>
        </p>

        {/* 5️⃣ SOFT CTA */}
        <div className="mt-24 text-center">
          <p className="text-lg">Ready to start?</p>
          <p className="text-textSecondary mt-2">
            <span className="font-semibold text-textPrimary">
              Most brands go from call → content in under 7 days.
            </span>
          </p>
          <a
            href="#request"
            className="inline-flex items-center gap-2 mt-4 text-accent font-semibold"
          >
            Request a Video
            <span>→</span>
          </a>
        </div>

        {/* 6️⃣ FLOATING SIDE NOTE (Desktop Only) */}
        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2">
          <div className="sticky top-40 bg-white/5 backdrop-blur border border-white/10 rounded-xl px-4 py-3 text-xs">
            <p className="font-medium">Not a freelancer.</p>
            <p className="text-textSecondary">A repeatable content system.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
