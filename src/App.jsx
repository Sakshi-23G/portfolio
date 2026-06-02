import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SipDesiCaseStudy from './components/SipDesiCaseStudy';
import FreelancerDashboardCaseStudy from './components/FreelancerDashboardCaseStudy';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'sip-desi' | 'freelancer-dashboard'

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [loading]);

  useEffect(() => {
    // Scroll to top when changing views
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  return (
    <>
      {/* 1. Global Custom Preloader Screen */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {/* Main Container - Fade in once loading completes */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        
        {/* 2. Custom Mouse Cursor Follower (Desktop Only) */}
        <CustomCursor />

        {/* 3. Interactive Floating Canvas Particles Background */}
        <ParticleBackground />

        {/* 4. Global Navigation Header */}
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />

        {/* 5. Website Body Page Sections */}
        <main className="relative w-full overflow-hidden">
          <AnimatePresence mode="wait">
            {currentView === 'home' ? (
              <motion.div
                key="home-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                {/* Section: Home Landing */}
                <Hero />

                {/* Section: Bio Discovery */}
                <About />

                {/* Section: Skill Sets */}
                <Skills />

                {/* Section: Creations Grid */}
                <Projects setCurrentView={setCurrentView} />

                {/* Section: Specializations */}
                <Services />

                {/* Section: Journey Milestones */}
                <Experience />

                {/* Section: Connection Inputs */}
                <Contact />
              </motion.div>
            ) : currentView === 'sip-desi' ? (
              <motion.div
                key="sip-desi-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                <SipDesiCaseStudy setCurrentView={setCurrentView} />
              </motion.div>
            ) : (
              <motion.div
                key="freelancer-dashboard-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              >
                <FreelancerDashboardCaseStudy setCurrentView={setCurrentView} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* 6. Social Links and Legal Footer */}
        <Footer />
      </div>
    </>
  );
}
