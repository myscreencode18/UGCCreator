import React from 'react'

const Footer = () => {
  return (
<footer className="bg-black border-t border-white/5 text-slate-400 px-6 py-20">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

    {/* BRAND */}
    <div>
      <h3 className="text-xl font-heading text-slate-100">
        YourBrandName
      </h3>
      <p className="mt-4 text-sm leading-relaxed">
        High-retention UGC engineered for performance-driven brands.
        Built for paid social, optimized for conversion.
      </p>

      <p className="mt-6 text-xs text-slate-600">
        © {new Date().getFullYear()} YourBrandName.  
        All rights reserved.
      </p>
    </div>

    {/* NAVIGATION */}
    <div>
      <h4 className="text-sm font-semibold text-slate-200 mb-4">
        Explore
      </h4>
      <ul className="space-y-3 text-sm">
        <li><a href="#portfolio" className="hover:text-emerald-400 transition">Portfolio</a></li>
        <li><a href="#services" className="hover:text-emerald-400 transition">Services</a></li>
        <li><a href="#process" className="hover:text-emerald-400 transition">Workflow</a></li>
        <li><a href="#faq" className="hover:text-emerald-400 transition">FAQ</a></li>
        <li><a href="#get-started" className="hover:text-emerald-400 transition">Get Started</a></li>
      </ul>
    </div>

    {/* CONTACT */}
    <div>
      <h4 className="text-sm font-semibold text-slate-200 mb-4">
        Contact
      </h4>
      <ul className="space-y-3 text-sm">
        <li>
          📧 <a href="mailto:hello@yourdomain.com" className="hover:text-emerald-400">
            hello@yourdomain.com
          </a>
        </li>
        <li>
          💼 <a href="#" className="hover:text-emerald-400">
            LinkedIn
          </a>
        </li>
        <li>
          📸 <a href="#" className="hover:text-emerald-400">
            Instagram Portfolio
          </a>
        </li>
      </ul>
    </div>

    {/* STATUS */}
    <div>
      <h4 className="text-sm font-semibold text-slate-200 mb-4">
        Current Status
      </h4>

      <div className="flex items-center gap-2 text-sm">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
        </span>
        Accepting New Projects
      </div>

      <p className="mt-4 text-sm">
        Limited onboarding capacity to maintain quality.
      </p>

      <a
        href="#get-started"
        className="inline-block mt-6 text-sm font-semibold text-emerald-400 hover:underline"
      >
        Book Strategy Sync →
      </a>
    </div>
  </div>
</footer>

  )
}

export default Footer