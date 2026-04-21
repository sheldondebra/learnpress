import React from 'react'
import Hero from '../components/Hero'
import ClientsLogos from '../components/ClientsLogos'
import Features from '../components/Features'
import InnerSection from '../components/InnerSection'
import Testimonials from '../components/Testimonials'
import GetStarted from '../components/GetStarted'

const Home = () => {
  return (
    <div>
      <Hero/>
      <ClientsLogos/>
      <Features/>
      <InnerSection/>
      <Testimonials/>
      <GetStarted/>
    </div>
  )
}

export default Home
