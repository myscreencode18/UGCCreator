import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const videoRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);
  const [altWord, setAltWord] = useState(true);

  // Variable typography switch
  useEffect(() => {
    const interval = setInterval(() => {
      setAltWord((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = soundOn;
    setSoundOn(!soundOn);
  };


useEffect(() => {
  const cursor = document.querySelector(".cursor");
  const videoBox = document.querySelector(".hero-video");

  if (!cursor || !videoBox) return;

  const enter = () => cursor.classList.add("is-video");
  const leave = () => cursor.classList.remove("is-video");

  videoBox.addEventListener("mouseenter", enter);
  videoBox.addEventListener("mouseleave", leave);

  return () => {
    videoBox.removeEventListener("mouseenter", enter);
    videoBox.removeEventListener("mouseleave", leave);
  };
}, []);


  return (
    <>
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-[60%_40%]">
        {/* LEFT: VALUE PROP */}
        <div className="flex flex-col justify-center px-6 md:px-16 bg-bg">
          {/* Status Badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-sm text-textSecondary border border-white/10 px-3 py-1 rounded-full">
              Available for Q1 Brand Partnerships
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-6">
            Stop the Scroll. <br />
            Start the{" "}
            <span
              className={`transition-all duration-500 ${
                altWord
                  ? "font-heading"
                  : "font-[cursive] italic text-accent"
              }`}
            >
              Sale
            </span>
            .
          </h1>

          {/* Sub-headline */}
          <p className="max-w-xl mb-10">
            I produce high-retention UGC for{" "}
            <span className="text-textPrimary font-medium">
              Beauty & Tech
            </span>{" "}
            brands that feels like a recommendation from a friend — but performs
            like a high-budget ad.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 mb-12">
            <a href="#portfolio" className="btn-primary">
              View My Ads
            </a>
            <button className="btn-secondary">
              Get a Custom Quote
            </button>
          </div>

          {/* Trust Ticker */}
          <div className="overflow-hidden border-t border-white/5 pt-4">
            <div className="animate-marquee flex gap-10 opacity-60">
              <img src="/brands/brand1.svg" className="h-6" />
              <img src="/brands/brand2.svg" className="h-6" />
              <img src="/brands/brand3.svg" className="h-6" />
              <img src="/brands/brand4.svg" className="h-6" />
            </div>
          </div>
        </div>

        {/* RIGHT: VIBE REEL */}
        <div className="flex items-center justify-center relative bg-bg">
          <div className="hero-video relative w-[260px] md:w-[300px] aspect-[9/16] rounded-[24px] overflow-hidden border border-white/10">
            {/* Video */}
            <video
              ref={videoRef}
              src="/assets/hero-reel.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Retention Graph Overlay */}
            <svg
              className="absolute bottom-4 left-4 w-24 opacity-80"
              viewBox="0 0 100 40"
            >
              <polyline
                points="0,35 20,20 40,22 60,10 80,12 100,5"
                fill="none"
                stroke="#10B981"
                strokeWidth="3"
              />
            </svg>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="absolute top-4 right-4 bg-black/60 text-xs px-3 py-1 rounded-full"
            >
              {soundOn ? "Sound Off" : "Sound On"}
            </button>

            {/* Cursor Play Hint */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">
              <span className="bg-black/70 px-4 py-2 rounded-full text-sm">
                PLAY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT HOOK */}
      <div className="py-16 text-center">
        <h2 className="text-3xl font-heading text-transparent stroke-text">
          I don’t just make videos; I study your brand’s tone of voice to ensure
          every frame feels authentic.
        </h2>
      </div>
    </>
  );
}
