import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Sparkles, FileDown } from 'lucide-react';
import resume from '../assets/RESUME_SAKSHI_GUPTA.pdf';

const highlights = [
  'Front-End Developer',
  'React Developer',
  'UI/UX Designer',
  'MERN Stack Intern',
  'Aspiring Full-Stack Developer',
  'Canva Designer',
];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.1 } 
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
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
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start pt-32 pb-24 px-6 md:px-16 lg:px-24 overflow-hidden z-10 bg-[#0B0B0D]"
    >
      {/* Massive Faint Background Text */}
      <div 
        className="absolute right-[-5%] md:right-[2%] top-[40%] md:top-[45%] -translate-y-1/2 font-heading text-[12vw] leading-[1.05] text-[#1A1A1F]/30 select-none pointer-events-none z-0 tracking-tight text-right uppercase"
      >
        Developer <br />
        <span className="font-secondary italic font-light text-[#D97706]/3 uppercase">&amp; DESIGNER</span>
      </div>

      {/* Subtle amber ambient glow shapes */}
      <div className="absolute top-[15%] left-[20%] w-[450px] h-[450px] bg-[#D97706]/4 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-[#F4C27A]/2 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-5xl w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left"
        >
          {/* Headline Name (Direct entry) */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-normal leading-[1.05] tracking-tight text-[#F8F5F0] mb-5"
          >
            SAKSHI GUPTA
          </motion.h1>

          {/* Subheading: Roles */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.15em] text-[#D97706] mb-8 font-sans"
          >
            <span>Front-End Developer</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]/30" />
            <span>UI/UX Designer</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]/30" />
            <span>Aspiring Full-Stack Developer</span>
          </motion.div>

          {/* Short Professional Tagline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg sm:text-xl md:text-2xl font-serif text-[#F8F5F0] leading-relaxed tracking-wide italic font-light mb-4"
          >
            Crafting intuitive user experiences and scalable web applications.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-xs sm:text-sm text-[#B8B8C2] leading-relaxed tracking-wide mb-10 font-sans"
          >
            Creating seamless digital experiences through thoughtful UX/UI design, modern front-end development, and a continuous journey toward full-stack expertise.
          </motion.p>

          {/* CTA Buttons & Social Icons */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row sm:items-center gap-6 mb-12 w-full"
          >
            <div className="flex items-center gap-3.5 flex-wrap">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="px-6 py-3.5 rounded-full bg-[#D97706] text-[#0B0B0D] font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#F4C27A] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer font-sans"
              >
                View Projects
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
              <a
                href={resume}
                download="Sakshi_Gupta_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-[#2A2A31] hover:border-[#D97706] hover:bg-[#D97706]/5 text-[#F8F5F0] hover:text-[#D97706] font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <FileDown className="w-4 h-4" /> Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="px-6 py-3.5 rounded-full border border-[#D97706]/20 bg-[#D97706]/10 hover:bg-[#D97706]/20 text-[#D97706] hover:border-[#D97706]/40 font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center cursor-pointer font-sans"
              >
                Hire Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://github.com/Sakshi-23G"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/5 text-[#B8B8C2] hover:text-[#D97706] hover:border-[#D97706]/40 hover:bg-white/[0.02] transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/sakshi2346"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/5 text-[#B8B8C2] hover:text-[#D97706] hover:border-[#D97706]/40 hover:bg-white/[0.02] transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://behance.net/sakshigupta239"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/5 text-[#B8B8C2] hover:text-[#D97706] hover:border-[#D97706]/40 hover:bg-white/[0.02] transition-all duration-300"
                aria-label="Behance"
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
                className="p-3 rounded-full border border-white/5 text-[#B8B8C2] hover:text-[#D97706] hover:border-[#D97706]/40 hover:bg-white/[0.02] transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Highlights Badges */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-wrap gap-2.5 max-w-3xl"
          >
            {highlights.map((highlight) => (
              <span 
                key={highlight} 
                className="px-4 py-2 text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-[#D97706] bg-[#131316]/60 border border-[#D97706]/15 rounded-full transition-all duration-300 cursor-default hover:border-[#D97706]/40 hover:bg-[#D97706]/5 font-sans"
              >
                {highlight}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none select-none"
      >
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#B8B8C2]/40 font-semibold mb-2">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ 
              y: ["-100%", "100%"] 
            }}
            transition={{ 
              duration: 2.2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#D97706]"
          />
        </div>
      </motion.div>
    </section>
  );
}
