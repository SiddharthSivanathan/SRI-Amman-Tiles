import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TopNav from './components/TopNav'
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
import WhatsAppFloat from './components/WhatsAppFloat'
import About from './components/About'
import { useLenis } from './hooks/useLenis'

const pageVariants = {
  initial: { opacity: 0, y: 40, rotateX: 8, scale: 0.97 },
  animate: {
    opacity: 1, y: 0, rotateX: 0, scale: 1,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0, y: -20, scale: 0.97,
    transition: { duration: 0.35 },
  },
}

function App() {
  const [activePage, setActivePage] = useState('home')

  // Boot Lenis smooth scroll
  useLenis()

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <TopNav activePage={activePage} setActivePage={setActivePage} />

      <AnimatePresence mode="wait">
        {activePage === 'home' && (
          <motion.main
            key="home"
            {...pageVariants}
            style={{ transformPerspective: 1200 }}
            className="pt-[72px]"
          >
            <Web3Hero setActivePage={setActivePage} />
            <FeatureStrip />
            <Ticker />
            <WhoWeAre />
            <WhyChooseUs />
            <OurBranches />
            <Products />
            <Brands />
            <Contact />
          </motion.main>
        )}

        {activePage === 'gallery' && (
          <motion.main key="gallery" {...pageVariants} style={{ transformPerspective: 1200 }} className="pt-[72px]">
            <Gallery />
          </motion.main>
        )}

        {activePage === 'about' && (
          <motion.main key="about" {...pageVariants} style={{ transformPerspective: 1200 }} className="pt-[72px]">
            <About />
          </motion.main>
        )}

        {activePage === 'testimonials' && (
          <motion.main key="testimonials" {...pageVariants} style={{ transformPerspective: 1200 }} className="pt-[72px] min-h-screen">
            <Reviews />
            <Feedback />
          </motion.main>
        )}
      </AnimatePresence>

      <Footer setActivePage={setActivePage} />
      <FloatingElements />
      <WhatsAppFloat />
    </div>
  )
}

export default App
