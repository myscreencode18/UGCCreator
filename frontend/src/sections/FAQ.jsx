import React from 'react'
import FAQItem from '../components/footer/FAQItem'

const FAQ = () => {
  return (
<section
  id="faq"
  className="bg-slate-950 text-slate-100 py-24 px-6"
>
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[35%_65%] gap-12">

    {/* LEFT — INTRO */}
    <div>
      <h2 className="text-4xl font-heading leading-tight">
        Frequently Asked <span className="text-emerald-400">Questions</span>
      </h2>
      <p className="mt-6 text-slate-400">
        Transparency is the foundation of a great partnership.
        If your question isn’t answered here, feel free to reach out directly.
      </p>
    </div>

    {/* RIGHT — FAQ ACCORDION */}
    <div className="space-y-4">
      <FAQItem
        question="Who owns the rights to the content?"
        defaultOpen
        answer={
          <>
            Upon final payment, you receive the full usage rights specified
            in your package (30 days, 90 days, or Perpetual).
            <br /><br />
            I retain the right to showcase the content in my professional
            portfolio, while the commercial usage rights belong to your brand
            for the duration of the license.
          </>
        }
      />

      <FAQItem
        question="What is your revision policy?"
        answer={
          <>
            Each project includes one round of stylistic revisions
            (text, music, pacing, or specific cuts).
            <br /><br />
            <span className="text-orange-400 font-medium">
              Note:
            </span>{" "}
            Revisions do not include a full re-film unless there was a clear
            error in the agreed-upon brief. This ensures timelines stay tight.
          </>
        }
      />

      <FAQItem
        question="Can I have the RAW footage?"
        answer={
          <>
            Packages include fully edited, ready-to-post videos.
            <br /><br />
            If your team would like unedited RAW files for internal
            repurposing, this can be added to any package for a
            <span className="text-emerald-400 font-medium">
              {" "}20% flat fee
            </span>.
          </>
        }
      />

      <FAQItem
        question="How long does the process take?"
        answer={
          <>
            Standard turnaround is{" "}
            <span className="text-slate-200 font-medium">
              5–7 business days
            </span>{" "}
            from the moment your product arrives at my studio.
            <br /><br />
            Tight launch window? Ask about{" "}
            <span className="text-emerald-400 font-medium">
              Express Delivery
            </span>{" "}
            (48-hour turnaround) for an additional fee.
          </>
        }
      />

      <FAQItem
        question="Do you provide the scripts?"
        answer={
          <>
            I prefer to.
            <br /><br />
            I analyze your past content, audience behavior, and
            industry trends to write high-converting hooks.
            <br /><br />
            If you already have a script that must be followed
            word-for-word, I’m happy to execute your vision.
          </>
        }
      />

      <FAQItem
        question='What about "Whitelisting" or Spark Ads?'
        answer={
          <>
            I’m fully set up for whitelisting and Spark Ads.
            <br /><br />
            Running ads through my creator handle often increases
            authenticity and CTR. Monthly whitelisting rates are
            discussed during the Strategy Sync.
          </>
        }
      />
    </div>
  </div>
</section>

  )
}

export default FAQ