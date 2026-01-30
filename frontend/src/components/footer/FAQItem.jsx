import { useState } from "react";

function FAQItem({ question, answer, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className="border border-slate-800 rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-6 py-4 text-left"
      >
        <span className="font-medium">{question}</span>
        <span
          className={`transition-transform ${
            open ? "rotate-45 text-emerald-400" : "text-slate-500"
          }`}
        >
          +
        </span>
      </button>

      {open && (
        <div className="px-6 pb-6 text-sm text-slate-400 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}
export default FAQItem;