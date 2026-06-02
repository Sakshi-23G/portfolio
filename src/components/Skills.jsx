import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Atom, Wind, Palette, GitBranch, Terminal, Smartphone, Network, 
  PenTool, Code, CheckSquare, Sparkles, Layers, Search, Layout, 
  Database, ShieldAlert, Award, FileText, Share2, Server, Key, HardDrive
} from 'lucide-react';

const skillsData = [
  // 1. Frontend
  { name: 'React.js', category: 'frontend', percentage: 90, icon: <Atom className="w-5 h-5" /> },
  { name: 'JavaScript', category: 'frontend', percentage: 90, icon: <Terminal className="w-5 h-5" /> },
  { name: 'HTML5', category: 'frontend', percentage: 95, icon: <Code className="w-5 h-5" /> },
  { name: 'CSS3', category: 'frontend', percentage: 92, icon: <Palette className="w-5 h-5" /> },
  { name: 'Tailwind CSS', category: 'frontend', percentage: 95, icon: <Wind className="w-5 h-5" /> },
  { name: 'Bootstrap', category: 'frontend', percentage: 85, icon: <CheckSquare className="w-5 h-5" /> },

  // 2. Backend
  { name: 'Node.js', category: 'backend', percentage: 65, icon: <Server className="w-5 h-5" /> },
  { name: 'Express.js', category: 'backend', percentage: 60, icon: <Terminal className="w-5 h-5" /> },
  { name: 'MongoDB', category: 'backend', percentage: 55, icon: <Database className="w-5 h-5" /> },

  // 3. Design
  { name: 'Figma', category: 'design', percentage: 92, icon: <PenTool className="w-5 h-5" /> },
  { name: 'UI Design', category: 'design', percentage: 88, icon: <Layout className="w-5 h-5" /> },
  { name: 'UX Research', category: 'design', percentage: 85, icon: <Search className="w-5 h-5" /> },
  { name: 'Wireframing', category: 'design', percentage: 90, icon: <Layers className="w-5 h-5" /> },
  { name: 'Prototyping', category: 'design', percentage: 90, icon: <Atom className="w-5 h-5" /> },
];

function SkillCard({ skill }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [currentPercent, setCurrentPercent] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = skill.percentage;
    const step = Math.max(Math.floor(1200 / end), 12);
    const timer = setInterval(() => {
      start += Math.ceil(end / (1200 / step));
      if (start >= end) { setCurrentPercent(end); clearInterval(timer); }
      else setCurrentPercent(start);
    }, step);
    return () => clearInterval(timer);
  }, [isInView, skill.percentage]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31] hover:border-[#D97706]/40 hover:shadow-[0_10px_35px_rgba(217,119,6,0.05)] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.3)] cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 text-[#D97706] group-hover:bg-[#D97706] group-hover:text-[#0B0B0D] transition-all duration-350 shrink-0">
            {skill.icon}
          </div>
          <h3 className="font-semibold text-sm text-[#F8F5F0] tracking-wide font-sans">{skill.name}</h3>
        </div>
        <span className="text-xs font-semibold text-[#B8B8B2] group-hover:text-[#D97706] transition-colors">{currentPercent}%</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-[#D97706] to-[#F4C27A] rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = skillsData.filter(skill =>
    activeCategory === 'all' || skill.category === activeCategory
  );

  return (
    <section id="skills" className="relative py-28 px-6 z-10 bg-[#0B0B0D]">
      {/* Abstract floating soft shape */}
      <div className="absolute bottom-1/4 left-1/4 -translate-x-1/2 w-[400px] h-[400px] bg-[#D97706]/3 rounded-full opacity-10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight font-normal"
          >
            Technical & Design <span className="text-[#D97706] italic font-light">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2.5 mb-12 flex-wrap font-sans">
          {[
            { id: 'all', label: 'All Skills' },
            { id: 'frontend', label: 'Frontend' },
            { id: 'backend', label: 'Backend' },
            { id: 'design', label: 'Design' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer border transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'border-[#D97706] text-[#0B0B0D] bg-[#D97706] shadow-md'
                  : 'border-white/5 text-[#B8B8B2] hover:text-[#F8F5F0] hover:border-[#D97706]/30 bg-[#1A1A1F]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Learning Badge Indicator */}
        {activeCategory === 'backend' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 mb-8 mx-auto w-fit px-4 py-2 bg-[#D97706]/10 border border-[#D97706]/20 rounded-full text-[#D97706] font-semibold text-xs font-sans tracking-wide"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Actively Learning & Expanding Full-Stack Capabilities</span>
          </motion.div>
        )}

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-left">
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
