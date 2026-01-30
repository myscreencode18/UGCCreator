import { motion, AnimatePresence } from "framer-motion";

export default function CaseStudyModal({ study, onClose }) {
  if (!study) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ ease: "easeOut", duration: 0.3 }}
          className="max-w-5xl mx-auto mt-20 bg-bg rounded-3xl p-8 grid md:grid-cols-2 gap-8"
        >
          {/* LEFT — VIDEO */}
          <video
            src={study.video}
            autoPlay
            loop
            muted
            playsInline
            className="rounded-2xl w-full"
          />

          {/* RIGHT — MINI REPORT */}
          <div>
            <h3 className="text-2xl font-heading mb-2">
              {study.brand}
            </h3>

            <div className="flex gap-6 text-sm mb-6 opacity-80">
              <span>ROAS: {study.roas}x</span>
              <span>Retention: {study.retention}%</span>
              <span>CTR: {study.ctr}%</span>
            </div>

            <p className="mb-6 text-textSecondary">
              {study.insight}
            </p>

            <button
              onClick={() => study.onRequest(study)}
              className="btn-primary"
            >
              Request a Video Like This
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
