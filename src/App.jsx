import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import TopNav from './components/TopNav'
import Hero from './components/Hero'
import Web3Hero from './components/Web3Hero'
import FeatureStrip from './components/FeatureStrip'
import Ticker from './components/Ticker'
import WhoWeAre from './components/WhoWeAre'
import WhyChooseUs from './components/WhyChooseUs'
import OurBranches from './components/OurBranches'
import Products from './components/Products'
import Gallery from './components/Collection'
import Brands from './components/Brands'
import Reviews from './components/Reviews'
import Feedback from './components/Feedback'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingElements from './components/FloatingElements'
import SpaceBackground from './components/SpaceBackground'
import LandingAnimation from './components/LandingAnimation'
import About from './components/About'

function App() {
  const [showIntro, setShowIntro] = useState(false);
  const [activePage, setActivePage] = useState('home');

  useEffect(() => {
    // I am changing the key here so the animation plays again for the user to review
    // Once they see it, it will save this new key and prevent it from playing on future reloads
    const hasSeenAnimation = localStorage.getItem('hasSeenAnimation_v4');
    if (!hasSeenAnimation) {
      setShowIntro(true);
      localStorage.setItem('hasSeenAnimation_v4', 'true');
    }
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-white font-['General_Sans',sans-serif] relative">
      <AnimatePresence>
        {showIntro && (
          <LandingAnimation onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <SpaceBackground />
      
      <AnimatePresence>
        {!showIntro && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <TopNav activePage={activePage} setActivePage={setActivePage} />
          </motion.div>
        )}
      </AnimatePresence>

      {activePage === 'home' && (
        <main className="relative z-10 pt-[80px]">
          <Web3Hero />
          <FeatureStrip />
          <Ticker />
          <WhoWeAre />
          <WhyChooseUs />
          <OurBranches />
          <Products />
          <Brands />
          <Contact />
        </main>
      )}

      {activePage === 'gallery' && (
        <main className="relative z-10 pt-[80px]">
          <Gallery />
        </main>
      )}

      {activePage === 'about' && (
        <main className="relative z-10 pt-[80px]">
          <About />
        </main>
      )}

      {activePage === 'testimonials' && (
        <main className="relative z-10 pt-[80px] min-h-screen">
          <Reviews />
          <Feedback />
        </main>
      )}
      
      <Footer setActivePage={setActivePage} />
      <FloatingElements />
    </div>
  )
}

export default App
