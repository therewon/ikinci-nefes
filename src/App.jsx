import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Psychologists from './pages/Psychologists'
import Tests from './pages/Tests'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StressTest from './components/StressTest'

const App = () => {
  return (
    <div className='w-full'>
      <Navbar />
      <Routes>
        <Route path='/' index element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/services' element={<Services />}/>
        <Route path='/psychologists' element={<Psychologists />}/>
        <Route path='/tests' element={<Tests />} />
        <Route path='/tests/stress-test' element={<StressTest />} />
        <Route path='/blog' element={<Blog />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
