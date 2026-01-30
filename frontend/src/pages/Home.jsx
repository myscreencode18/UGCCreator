import React from 'react'
import Hero from '../sections/Hero'
import StrategyVault from '../sections/StrategyVault'
import EvidenceLab from '../sections/EvidenceLab'
import Services from '../sections/Services'
import Workflow from '../sections/Workflow'
import ProfessionalEdge from '../sections/ProfessionalEdge'
import Closing from '../sections/Closing'
import FAQ from '../sections/FAQ'
import Footer from '../sections/Footer'

const Home = () => {
  return (
    <div>
        <Hero/>
        <StrategyVault/>
        <EvidenceLab/>
        <Services/>
        <Workflow/>
        <ProfessionalEdge/>
      
        <Closing/>
        <FAQ/>
        <Footer/>
    </div>
  )
}

export default Home