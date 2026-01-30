import ComparisonSlider from "../components/evidencelab/ComparisonSlider";
import ImpactStats from "../components/evidencelab/ImpactStats";
import ProcessTimeline from "../components/evidencelab/ProcessTimeline";
import Testimonials from "../components/evidencelab/Testimonials";


export default function EvidenceLab() {
  return (
    <section className="relative py-28 bg-[#020617] text-textPrimary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION INTRO */}
        <div className="max-w-2xl mb-24">
          <h2 className="text-4xl md:text-5xl font-heading mb-6">
            The Evidence Lab
          </h2>
          <p className="text-textSecondary text-lg">
            This isn’t creative guesswork.  
            It’s performance-backed, repeatable growth.
          </p>
        </div>

        {/* 1️⃣ IMPACT STATS */}
        <ImpactStats />

        {/* 2️⃣ ROI COMPARISON */}
        <ComparisonSlider />

        {/* 3️⃣ SOCIAL PROOF */}
        <Testimonials />

        {/* 4️⃣ PROCESS PROOF */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="text-2xl font-heading mb-6">
              A Proven, Repeatable Process
            </h3>
            <p className="text-textSecondary mb-10">
              Built for speed, clarity, and performance —
              without agency bloat or creator chaos.
            </p>
          </div>

          <ProcessTimeline />
        </div>

      </div>
    </section>
  );
}
