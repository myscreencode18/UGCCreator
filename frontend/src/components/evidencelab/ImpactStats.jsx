import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function ImpactStats() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div
      ref={ref}
      className="grid md:grid-cols-3 gap-10 mb-24"
    >
      {[
        { label: "Views Generated", value: 4.2, suffix: "M+" },
        { label: "Avg Engagement", value: 8.4, suffix: "%", note: "2x Industry Avg" },
        { label: "Brands Scaled", value: 50, suffix: "+" }
      ].map((item, i) => (
        <div
          key={i}
          className="bg-surface rounded-2xl p-8 border border-white/5"
        >
          <h3 className="text-4xl font-bold text-accent">
            {inView && (
              <CountUp
                end={item.value}
                duration={2}
                decimals={item.value % 1 !== 0 ? 1 : 0}
              />
            )}
            {item.suffix}
          </h3>

          <p className="text-textSecondary mt-2">
            {item.label}
          </p>

          {item.note && (
            <span className="text-xs text-blue-400 mt-2 block">
              {item.note}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
