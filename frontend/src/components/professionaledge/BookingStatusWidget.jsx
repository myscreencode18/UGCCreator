function BookingStatusWidget() {
  return (
    <div className="relative bg-slate-900 rounded-2xl p-6 border border-slate-800">
      
      {/* Pulsing status */}
      <div className="flex items-center gap-3 mb-6">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <span className="text-sm font-medium text-emerald-400">
          Currently Accepting New Projects
        </span>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between text-slate-400">
          <span>Updated</span>
          <span>Jan 2026</span>
        </div>

        <div className="flex justify-between text-slate-200 font-semibold">
          <span>Available Slots</span>
          <span className="text-orange-400">2 Left</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Next Onboarding</span>
          <span>Mon, Jan 22</span>
        </div>
      </div>

      <button className="mt-8 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-semibold py-3 rounded-lg transition">
        Book Strategy Sync
      </button>

      <p className="mt-3 text-xs text-slate-500 text-center">
        Secure your place in the production queue
      </p>
    </div>
  );
}
export default BookingStatusWidget;