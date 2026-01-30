import { useState } from "react";
import { motion } from "framer-motion";

export default function ProfessionalEdge() {
  const [currentDate] = useState(new Date().toLocaleDateString());
  const [availableSlots] = useState(2);
  const [nextWindow] = useState(
    new Date(Date.now() + (7 - new Date().getDay()) * 24 * 60 * 60 * 1000)
      .toLocaleDateString()
  );

  const toolkitItems = [
    {
      title: "Visuals",
      desc: "Captured on Sony ZV-E1 / 4K Resolution for crisp, cinematic depth that outshines standard mobile footage."
    },
    {
      title: "Audio",
      desc: "Rode Wireless PRO setups ensure crystal-clear dialogue, even in noisy outdoor environments."
    },
    {
      title: "Lighting",
      desc: "Aputure Studio Lighting with softbox diffusion to create a professional, high-end skin tone aesthetic."
    },
    {
      title: "Post-Production",
      desc: "Edited in Adobe Premiere Pro & After Effects for custom motion graphics, native-style captions, and precision color grading."
    },
  ];

  return (
    <section className="relative py-28 bg-[#0A0C17] text-textPrimary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-heading mb-4">
            The Professional Edge
          </h2>
          <p className="text-textSecondary text-lg">
            High-performance content backed by professional-grade strategy and technology.
          </p>
        </div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* LEFT COLUMN — WHY ME VIDEO */}
   <motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  {/* WHY ME ABOUT TEXT */}
  <div className="mb-6">
     {/* VIDEO EMBED */}
  <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden">
    <iframe
      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
      title="Why Me Spotlight"
      className="w-full h-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
    <p className="text-textSecondary text-lg leading-relaxed">
      Hi, I’m <strong>[Name]</strong>. I don’t just make videos; I build conversion assets.
      In this 60-second clip, I’ll show you exactly how I analyze your brand’s hook-rate
      and why my editing style keeps viewers watching until the final CTA.
    </p>
    <p className="text-textSecondary text-sm mt-2">
      This allows clients to hear your voice, see your personality, and witness your
      camera presence before ever hopping on a discovery call. It’s the ultimate "vibe check."
    </p>
  </div>

 
</motion.div>


          {/* RIGHT COLUMN — Booking + Toolkit */}
          <div className="flex flex-col gap-8">

            {/* REAL-TIME BOOKING STATUS */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-surface rounded-2xl p-8 border border-white/10"
            >
              <h3 className="text-2xl font-heading mb-4">🟢 Real-Time Booking Status</h3>
              <p className="text-textSecondary mb-4">
                To maintain premium quality and fast turnaround times, I only take on a limited number of new partners each month.
              </p>
              <ul className="text-sm text-textSecondary space-y-2 mb-4">
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                ><strong>Status:</strong> Currently Accepting New Projects</motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                ><strong>Updated:</strong> {currentDate}</motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                ><strong>Available Slots for This Month:</strong> {availableSlots} Left</motion.li>
                <motion.li
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                ><strong>Next Onboarding Window:</strong> Starting {nextWindow}</motion.li>
              </ul>
              <a
                href="#request"
                className="inline-block mt-4 px-6 py-3 bg-accent text-bg font-semibold rounded-full hover:brightness-110 transition"
              >
                Secure Your Spot → Book Strategy Sync
              </a>
            </motion.div>

            {/* HIGH-PERFORMANCE TOOLKIT */}
          <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  <h3 className="text-2xl font-heading mb-6">🛠️ High-Performance Toolkit</h3>

  <div className="grid md:grid-cols-2 gap-6">
    {toolkitItems.map((item, i) => {
      const Icon = item.icon; // make sure each item has an 'icon' component
      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="flex items-start bg-[#12131D] p-4 rounded-xl border border-white/5"
        >
          {/* ICON */}
          {Icon && <Icon className="w-6 h-6 text-accent mr-4 flex-shrink-0" />}

          {/* TEXT */}
          <div>
            <h4 className="font-semibold mb-2">{item.title}</h4>
            <p className="text-sm text-textSecondary">{item.desc}</p>
          </div>
        </motion.div>
      );
    })}
  </div>
</motion.div>


          </div>
        </div>


     

      </div>
    </section>
  );
}
