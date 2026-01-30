function WhyMeVideo() {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-emerald-500/40 transition">
      <div className="relative rounded-xl overflow-hidden aspect-video group">
        <video
          poster="/images/why-me-poster.jpg"
          className="w-full h-full object-cover"
          controls
        />

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
          <span className="px-4 py-2 text-sm font-semibold bg-emerald-500 text-slate-900 rounded-md">
            PLAY · 60s
          </span>
        </div>
      </div>

      <h3 className="mt-6 text-xl font-semibold font-inter">
        I don’t just make videos.
      </h3>

      <p className="mt-2 text-slate-400 text-sm leading-relaxed">
        I build conversion assets using hook-rate analysis, retention-focused
        editing, and platform-native CTAs.
      </p>
    </div>
  );
}
export default WhyMeVideo;