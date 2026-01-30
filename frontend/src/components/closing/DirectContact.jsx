function DirectContact() {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 relative">
      
      {/* Scarcity Badge */}
      <div className="absolute -top-3 right-4 bg-orange-500 text-black text-xs px-3 py-1 rounded-full font-semibold">
        High Demand · 2 Slots Left
      </div>

      <h3 className="text-lg font-semibold mb-4">
        Direct Contact
      </h3>

      <p className="text-sm text-slate-400 mb-6">
        Have a custom project or a quick question?  
        I respond to all brand inquiries within 24 hours.
      </p>

      <ul className="space-y-3 text-sm">
        <li>
          📧 <span className="text-slate-300">hello@yourdomain.com</span>
        </li>
        <li>
          💼 <span className="text-slate-300">LinkedIn Profile</span>
        </li>
        <li>
          📸 <span className="text-slate-300">@yourhandle</span>
        </li>
      </ul>

      <div className="mt-8 text-xs text-slate-500 leading-relaxed">
        Current Status: High Demand.  
        Remaining slots are filled on a first-come, first-served basis
        once the deposit is received.
      </div>
    </div>
  );
}
export default DirectContact;