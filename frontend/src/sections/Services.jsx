import PackageDetail from "../components/service/PackageDetail";
import ServiceCard from "../components/service/ServiceCard";

export default function Services() {
  return (
    <section className="py-28 bg-bg text-textPrimary">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-heading mb-4">
            The Menu of Services
          </h2>
          <p className="text-textSecondary max-w-2xl mx-auto">
            Tailored content solutions designed to meet your brand where it is
            today — and where it’s going tomorrow.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          
          {/* STARTER PACK */}
          <ServiceCard
            title="Starter Pack"
            subtitle="Testing the waters"
            priceHint="Proof of Concept"
            features={[
              "1 High-Quality Video",
              "Standard Edit",
              "30 Days Usage Rights",
              "3–5 Business Days Turnaround"
            ]}
          />

          {/* AD READY BUNDLE — FEATURED */}
          <ServiceCard
            featured
            title="Ad-Ready Bundle"
            subtitle="Performance Marketing"
            priceHint="Most Popular"
            features={[
              "3 Core Videos",
              "2 Hook Variations per Video (6 Total)",
              "90 Days Usage Rights",
              "5–7 Business Days Turnaround"
            ]}
          />

          {/* MONTHLY RETAINER */}
          <ServiceCard
            title="Monthly Retainer"
            subtitle="Long-term Brand Growth"
            priceHint="Scale Consistently"
            features={[
              "4–8 Videos per Month",
              "Full Customization",
              "Ongoing Usage Rights",
              "Priority Scheduling"
            ]}
          />
        </div>

        {/* Detailed Breakdown */}
        <div className="grid md:grid-cols-3 gap-12 text-textSecondary">
          
          <PackageDetail
            title="📦 The Starter Pack"
            text="A low-friction entry point to evaluate content quality and audience resonance. Ideal for organic testing and quick wins."
          />

          <PackageDetail
            title="🚀 The Ad-Ready Bundle"
            highlight
            text="Built for Media Buyers. Multiple hooks allow rapid A/B testing to identify the lowest CPA creative before scaling."
          />

          <PackageDetail
            title="💎 The Monthly Retainer"
            text="For brands seeking consistent storytelling. Includes recurring content batches and monthly strategy alignment."
          />
        </div>

        {/* Pro Tip */}
        <div className="mt-16 text-center">
          <p className="text-sm text-textSecondary italic">
            Pro Tip: Most clients start with the{" "}
            <span className="text-accent font-medium">
              Ad-Ready Bundle
            </span>{" "}
            to find their winning creative before scaling into a Monthly Retainer.
          </p>
        </div>
      </div>
    </section>
  );
}
