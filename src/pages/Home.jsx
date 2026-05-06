import React from 'react'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ServiceSection from '../components/ServiceSection'
import TherapistsSection from '../components/TherapistsSection'
import TestSection from '../components/TestSection'
import BlogSection from '../components/BlogSection'

const Home = () => {
  return (
    <div className='bg-[#F8F8F9]'>
      <Hero />
      <AboutSection />
      <ServiceSection />
      <TherapistsSection />
      <TestSection />
      <BlogSection />
    </div>
  )
}

export default Home
