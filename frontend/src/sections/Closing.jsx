import React from 'react'
import ChoosePath from '../components/closing/ChoosePath'
import OnboardingSteps from '../components/closing/OnboardingSteps'
import DirectContact from '../components/closing/DirectContact'
import SectionHeader from '../components/closing/SectionHeader'
const Closing = () => {
  return (
<section
  id="get-started"
  className="relative bg-gradient-to-b from-slate-950 to-black text-slate-100 py-28 px-6"
>
  <div className="max-w-7xl mx-auto">
    <SectionHeader/>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-16">
      <ChoosePath />
      <OnboardingSteps />
      <DirectContact />
    </div>
  </div>
</section>

  )
}

export default Closing

