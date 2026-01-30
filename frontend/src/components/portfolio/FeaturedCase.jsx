export default function FeaturedCase() {
  return (
    <div className="col-span-2 bg-surface rounded-2xl border border-white/5 grid md:grid-cols-2 overflow-hidden">
      {/* Video */}
      <video
        src="/videos/case-study.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Mini Report */}
      <div className="p-8 flex flex-col justify-center">
        <h3 className="mb-2">Brand: GlowSkin</h3>
        <p className="text-accent text-xl font-semibold mb-4">
          3.2x ROAS · 500k Organic Views
        </p>
        <p className="text-textSecondary">
          We targeted the “skincare frustration” pain point using a
          3-second textured-skin visual hook, resulting in a
          40% increase in CTR across paid placements.
        </p>
      </div>
    </div>
  );
}
