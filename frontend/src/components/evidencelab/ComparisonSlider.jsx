import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

export default function ComparisonSlider() {
  return (
    <div className="mb-28">
      <h3 className="text-2xl font-heading mb-8">
        Static Ads vs UGC Performance
      </h3>

      <div className="rounded-2xl overflow-hidden border border-white/10">
        <ReactCompareSlider
          itemOne={
            <ReactCompareSliderImage
              src="/static-product.jpg"
              alt="Static Ad"
            />
          }
          itemTwo={
            <video
              src="/ugc-video.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          }
        />
      </div>

      {/* Floating CTR proof */}
      <div className="flex justify-between mt-4 text-sm">
        <span className="text-textSecondary">1.2% CTR (Static)</span>
        <span className="text-accent font-semibold">
          4.8% CTR (UGC)
        </span>
      </div>
    </div>
  );
}
