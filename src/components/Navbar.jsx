import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import resume from '../assets/RESUME_SAKSHI_GUPTA.pdf';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ currentView, setCurrentView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (currentView === 'home') {
      const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      };

      const observerCallback = (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      };

      const observer = new IntersectionObserver(observerCallback, observerOptions);
      const sections = ['home', 'about', 'skills', 'projects', 'services', 'experience', 'contact'];
      
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });

      return () => {
        window.removeEventListener('scroll', handleScroll);
        observer.disconnect();
      };
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [currentView]);

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.substring(1);
    
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - 80;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          setActiveSection(targetId);
        }
      }, 550);
    } else {
      const el = document.getElementById(targetId);
      if (el) {
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - 80;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        setActiveSection(targetId);
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0D]/85 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-[#2A2A31]/50'
            : 'bg-transparent py-6'
        }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2A2A31] via-[#D97706] to-[#F8F5F0] origin-left"
          style={{ scaleX }}
        />

        {/* Desktop Container Grid (Perfect Center Alignment) */}
        <div className="max-w-7xl mx-auto px-6 hidden md:grid grid-cols-12 items-center w-full">
          {/* Logo: Columns 1-3 */}
          <div className="col-span-3 flex justify-start">
            <a
              href="#home"
              onClick={(e) => handleClick(e, '#home')}
              className="font-heading font-medium text-lg lg:text-xl tracking-tight text-[#F8F5F0] hover:text-[#D97706] transition-colors duration-300 select-none"
            >
              Sakshi Gupta
            </a>
          </div>

          {/* Centered links: Columns 4-9 */}
          <div className="col-span-6 flex justify-center space-x-2.5 lg:space-x-3.5 xl:space-x-4">
            {navLinks.map((link) => {
              const targetSection = link.href.substring(1);
              const isActive = activeSection === targetSection;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`relative text-[9px] lg:text-[10px] xl:text-xs font-bold tracking-[0.18em] transition-all duration-300 uppercase py-1 ${
                    isActive 
                      ? 'text-[#D97706]' 
                      : 'text-[#B8B8C2] hover:text-[#F8F5F0]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D97706]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action CTAs: Columns 10-12 */}
          <div className="col-span-3 flex justify-end items-center gap-3">
            <a
              href={resume}
              download="Sakshi_Gupta_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#D97706] border border-[#D97706]/35 rounded-full hover:bg-[#D97706]/10 hover:border-[#D97706] transition-all duration-300"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => handleClick(e, '#contact')}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#0B0B0D] bg-[#D97706] border border-[#D97706] rounded-full hover:bg-[#F4C27A] hover:border-[#F4C27A] transition-all duration-300"
            >
              Hire me
            </a>
          </div>
        </div>

        {/* Mobile Header Container */}
        <div className="max-w-7xl mx-auto px-6 flex md:hidden items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleClick(e, '#home')}
            className="font-heading font-medium text-lg tracking-tight text-[#F8F5F0]"
          >
            Sakshi Gupta
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#F8F5F0] hover:opacity-80 p-1.5 rounded-full border border-white/10 bg-transparent cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[70px] z-30 p-5 rounded-2xl bg-[#131316]/95 backdrop-blur-xl border border-[#2A2A31]/50 shadow-[0_15px_40px_rgba(0,0,0,0.6)] md:hidden"
          >
            <div className="flex flex-col space-y-3.5">
              {navLinks.map((link, index) => {
                const targetSection = link.href.substring(1);
                const isActive = activeSection === targetSection;
                return (
                  <motion.a
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className={`block px-4 py-2 rounded-xl font-bold text-xs tracking-wider transition-all uppercase ${
                      isActive
                        ? 'bg-[#D97706] text-[#0B0B0D]'
                        : 'text-[#B8B8C2] hover:text-[#F8F5F0] hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
              <motion.a
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.03 }}
                href={resume}
                download="Sakshi_Gupta_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center block px-4 py-2.5 rounded-full border border-[#D97706]/35 text-[#D97706] hover:bg-[#D97706]/10 font-bold text-xs tracking-wider uppercase transition-all"
              >
                Download Resume
              </motion.a>
              <motion.a
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.03 }}
                href="#contact"
                onClick={(e) => handleClick(e, '#contact')}
                className="w-full text-center block px-4 py-2.5 rounded-full bg-[#D97706] text-[#0B0B0D] font-bold text-xs tracking-wider uppercase transition-opacity hover:opacity-90"
              >
                Hire me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
