import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Terminal, Atom, Briefcase, Trophy, GraduationCap, Award, Layout } from 'lucide-react';

const milestones = [
  {
    year: 'Dec 2025 - Present',
    title: 'S2P Edutech Pvt. Ltd.',
    subtitle: 'MERN Stack Developer Intern',
    desc: 'Developed and deployed 8+ responsive web applications using React.js and Tailwind CSS, improving UI consistency by 95%. Built 20+ reusable UI components, integrated REST APIs (50+ endpoints), and implemented mobile-first responsive designs across all projects.',
    icon: <Briefcase className="w-5 h-5 text-[#D97706]" />,
  },
  {
    year: 'Mar 2024 - Jun 2024',
    title: 'Brainz1 Techub',
    subtitle: 'Frontend Developer & UI/UX Designer Intern',
    desc: 'Developed 10+ responsive web pages using HTML5, CSS3, JavaScript, and Bootstrap. Converted 25+ Figma wireframes into pixel-perfect React/HTML components with pixel-level precision, and optimized page load times by 35%.',
    icon: <Layout className="w-5 h-5 text-[#D97706]" />,
  },
];

function TimelineCard({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between md:group mb-12 last:mb-0">
      {/* Indicator Line connector */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-8 h-[1px] bg-white/10" />

      {/* Card Wrapper */}
      <div className={`w-full md:w-[45%] flex ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full p-6 md:p-8 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] hover:border-[#D97706]/40 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.3)] relative text-left"
        >
          {/* Node pointer */}
          <div className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#D97706] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
            isEven ? '-right-1.25' : '-left-1.25'
          } hidden md:block`} />

          {/* Date Tag */}
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#0B0B0D] bg-[#D97706] px-3.5 py-1 rounded-full inline-block mb-3 font-sans">
            {item.year}
          </span>
          
          <h3 className="text-xl font-serif text-[#F8F5F0] font-normal">
            {item.title}
          </h3>
          <h4 className="text-xs text-[#D97706] font-bold uppercase tracking-widest mt-1.5 mb-3 font-sans">
            {item.subtitle}
          </h4>
          
          <p className="text-[#B8B8C2] text-xs md:text-sm leading-relaxed font-sans">
            {item.desc}
          </p>
        </motion.div>
      </div>

      {/* Timeline Node Icon (Center) */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 md:top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[#1A1A1F] border border-[#D97706]/30 shadow-md group-hover:scale-105 transition-transform duration-300">
        {item.icon}
      </div>
    </div>
  );
}

export default function Experience() {
  const [activeTab, setActiveTab] = useState('journey'); // 'journey' or 'credentials'

  return (
    <section id="experience" className="relative py-28 px-6 z-10 overflow-hidden bg-[#0B0B0D]">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D97706]/2 rounded-full opacity-10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> Progress
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight font-normal"
          >
            Development <span className="text-[#D97706] italic font-light">Journey</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center gap-4 mb-16 font-sans">
          <button
            onClick={() => setActiveTab('journey')}
            className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'journey'
                ? 'bg-[#D97706] text-[#0B0B0D] border-[#D97706] shadow-md'
                : 'bg-[#131316]/50 text-[#B8B8C2] border-white/5 hover:text-[#F8F5F0] hover:border-[#D97706]/20'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Journey
          </button>
          <button
            onClick={() => setActiveTab('credentials')}
            className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              activeTab === 'credentials'
                ? 'bg-[#D97706] text-[#0B0B0D] border-[#D97706] shadow-md'
                : 'bg-[#131316]/50 text-[#B8B8C2] border-white/5 hover:text-[#F8F5F0] hover:border-[#D97706]/20'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Education & Credentials
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'journey' ? (
            <motion.div
              key="journey"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="relative pl-10 md:pl-0 max-w-5xl mx-auto"
            >
              {/* Central Vertical Track Line */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D97706] via-[#2A2A31] to-[#131316]/10" />

              {/* Timeline Nodes */}
              <div className="flex flex-col group">
                {milestones.map((item, index) => (
                  <TimelineCard key={item.title} item={item} index={index} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="credentials"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto text-left"
            >
              {/* Education Column */}
              <div className="space-y-6">
                <h3 className="text-xl md:text-2xl font-serif text-[#F8F5F0] flex items-center gap-2.5 mb-6 font-normal border-b border-white/5 pb-3">
                  <GraduationCap className="w-5 h-5 text-[#D97706]" /> Education
                </h3>
                
                {/* GH Raisoni MCA */}
                <div className="p-6 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] shadow-md relative overflow-hidden group hover:border-[#D97706]/20 transition-all duration-300">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#0B0B0D] bg-[#D97706] px-3 py-0.5 rounded-full inline-block mb-3 font-sans">
                    MCA (2022 - 2024)
                  </span>
                  <h4 className="text-lg font-serif text-[#F8F5F0] font-normal">Master of Computer Applications</h4>
                  <p className="text-xs text-[#D97706] font-semibold mt-1 font-sans">GH Raisoni University, Nagpur</p>
                  <div className="w-12 h-[1px] bg-white/10 my-3" />
                  <p className="text-xs text-[#B8B8C2] font-sans flex items-center gap-1.5">
                    <span>Academic Record:</span>
                    <span className="text-[#F8F5F0] font-bold">CGPA 8.6 / 10</span>
                  </p>
                </div>

                {/* SSM BCA */}
                <div className="p-6 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] shadow-md relative overflow-hidden group hover:border-[#D97706]/20 transition-all duration-300">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#0B0B0D] bg-[#D97706] px-3 py-0.5 rounded-full inline-block mb-3 font-sans">
                    BCA (2019 - 2022)
                  </span>
                  <h4 className="text-lg font-serif text-[#F8F5F0] font-normal">Bachelor of Computer Applications</h4>
                  <p className="text-xs text-[#D97706] font-semibold mt-1 font-sans">Shri Shankaracharya Mahavidyalaya, Bhilai</p>
                  <div className="w-12 h-[1px] bg-white/10 my-3" />
                  <p className="text-xs text-[#B8B8C2] font-sans flex items-center gap-1.5">
                    <span>Academic Record:</span>
                    <span className="text-[#F8F5F0] font-bold">CGPA 8.28 / 10</span>
                  </p>
                </div>
              </div>

              {/* Certifications Column */}
              <div className="space-y-6">
                <h3 className="text-xl md:text-2xl font-serif text-[#F8F5F0] flex items-center gap-2.5 mb-6 font-normal border-b border-white/5 pb-3">
                  <Award className="w-5 h-5 text-[#D97706]" /> Certifications
                </h3>

                <div className="p-6 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] shadow-md space-y-4">
                  {[
                    { name: 'MERN Stack Developer', issuer: 'S2P Edutech' },
                    { name: 'Data Analytics Certification', issuer: 'Unschool' },
                    { name: 'Basics of Data Science', issuer: 'Unschool' },
                    { name: 'Java and Python Programming', issuer: 'Unschool' }
                  ].map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#131316]/60 border border-white/5 hover:border-[#D97706]/20 hover:bg-[#131316] transition-all duration-300">
                      <div className="p-2 rounded-xl bg-[#D97706]/5 text-[#D97706] shrink-0 mt-0.5">
                        <Award className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <h4 className="text-sm font-semibold text-[#F8F5F0] font-sans leading-tight">{cert.name}</h4>
                        <p className="text-[10px] text-[#B8B8C2] mt-1 font-sans uppercase tracking-wider">{cert.issuer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
