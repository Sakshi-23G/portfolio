import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop, { passive: true });
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative z-10 w-full border-t border-[#2A2A31]/40 bg-[#0B0B0D] py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            className="font-heading font-medium text-xl tracking-tight text-[#F8F5F0]"
          >
            Sakshi Gupta
          </a>
          <p className="text-xs text-[#B8B8C2] mt-2.5 max-w-xs font-sans leading-relaxed">
            Crafting responsive, high-performance, and visually gorgeous web experiences with modern tech.
          </p>
        </div>

        {/* Quick navigation */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-[#B8B8C2]/60 font-sans">
          <a href="#home" className="hover:text-[#D97706] transition-colors">Home</a>
          <a href="#about" className="hover:text-[#D97706] transition-colors">About</a>
          <a href="#skills" className="hover:text-[#D97706] transition-colors">Skills</a>
          <a href="#projects" className="hover:text-[#D97706] transition-colors">Projects</a>
          <a href="#services" className="hover:text-[#D97706] transition-colors">Services</a>
          <a href="#experience" className="hover:text-[#D97706] transition-colors">Experience</a>
          <a href="#contact" className="hover:text-[#D97706] transition-colors">Contact</a>
        </div>

        {/* Social media links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Sakshi-23G"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#2A2A31] text-[#B8B8C2]/75 hover:text-[#D97706] hover:border-[#D97706]/40 transition-all duration-350 bg-white/[0.02]"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/sakshi2346"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#2A2A31] text-[#B8B8C2]/75 hover:text-[#D97706] hover:border-[#D97706]/40 transition-all duration-350 bg-white/[0.02]"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://behance.net/sakshigupta239"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#2A2A31] text-[#B8B8C2]/75 hover:text-[#D97706] hover:border-[#D97706]/40 transition-all duration-350 bg-white/[0.02]"
            aria-label="Behance Profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <path d="M9 12a2 2 0 1 0 0-4H5v4h4z"/>
              <path d="M10 16a2 2 0 1 0 0-4H5v4h5z"/>
              <path d="M19 14h-4a2 2 0 1 0 0 4h4v-4z"/>
              <path d="M16 10h2"/>
            </svg>
          </a>
          <a
            href="mailto:sakshig2378@gmail.com"
            className="w-10 h-10 rounded-full flex items-center justify-center border border-[#2A2A31] text-[#B8B8C2]/75 hover:text-[#D97706] hover:border-[#D97706]/40 transition-all duration-350 bg-white/[0.02]"
            aria-label="Email Contact"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Credits & Copyright */}
      <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-[#2A2A31]/30 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 font-sans">
        <p className="text-xs text-[#B8B8C2]/50">
          &copy; {currentYear} Sakshi Gupta. All rights reserved.
        </p>
        <p className="text-xs text-[#B8B8C2]/50 flex items-center gap-1.5 justify-center">
          <span>Designed & Developed by</span>
          <span className="text-[#D97706] font-semibold hover:text-[#F4C27A] transition-colors">Sakshi Gupta</span>
          <span className="text-[#D97706] text-[10px]">♥</span>
        </p>
      </div>

      {/* Floating Scroll To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#D97706] text-[#0B0B0D] cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:bg-[#F4C27A] transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
