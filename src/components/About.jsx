import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Code, Cpu, ShieldCheck } from 'lucide-react';

const stats = [
  { id: 1, label: 'Years Experience', value: 1, suffix: '+' },
  { id: 2, label: 'Projects Completed', value: 10, suffix: '+' },
  { id: 3, label: 'Reusable Components Built', value: 20, suffix: '+' },
  { id: 4, label: 'Industry Internships', value: 2, suffix: '' },
];

function StatCounter({ value, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 1500;
    const incrementTime = Math.max(Math.floor(duration / end), 15);
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / incrementTime));
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="p-4 sm:p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31]/40 text-center shadow-lg hover:border-[#D97706]/35 transition-all duration-300 group">
      <h3 className="text-4xl md:text-5xl font-serif text-[#D97706] mb-1 font-normal group-hover:scale-105 transition-transform duration-300">
        {count}{suffix}
      </h3>
      <p className="text-[10px] uppercase tracking-widest text-[#B8B8C2]/60 font-bold font-sans">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 z-10 overflow-hidden bg-[#0B0B0D]">
      {/* Background soft blurred neutral shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D97706]/3 rounded-full opacity-10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight"
          >
            ABOUT <span className="text-[#D97706] italic font-light">ME</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <h3 className="text-3xl sm:text-4xl font-serif text-[#F8F5F0] leading-tight tracking-tight font-normal flex flex-col gap-1">
              <span>Designing experiences.</span>
              <span>Building products.</span>
              <span className="text-[#D97706] italic font-light">Solving problems.</span>
            </h3>
            
            <p className="text-[#B8B8C2] font-sans leading-relaxed tracking-wide text-sm md:text-base">
              Front-End Developer and UI/UX Designer passionate about creating modern, responsive, and user-centered digital experiences.
            </p>
            <p className="text-[#B8B8C2] font-sans leading-relaxed tracking-wide text-sm md:text-base">
              Experienced in React.js, JavaScript, Tailwind CSS, Bootstrap, and Figma with hands-on experience developing scalable interfaces and translating design concepts into production-ready applications.
            </p>
            <p className="text-[#B8B8C2] font-sans leading-relaxed tracking-wide text-sm md:text-base">
              Currently expanding into full-stack development using Node.js, Express.js, and MongoDB.
            </p>
          </motion.div>

          {/* Right — Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-[360px] rounded-3xl overflow-hidden glassmorphism border border-[#2A2A31] shadow-[0_12px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_15px_40px_rgba(217,119,6,0.1)] transition-all duration-300 p-6 flex flex-col justify-between text-center">
              <div className="absolute inset-0 bg-gradient-to-b from-[#D97706]/5 to-transparent pointer-events-none" />
              
              <div className="flex flex-col items-center">
                {/* Elegant Monogram */}
                <div className="w-20 h-20 rounded-full border border-[#D97706]/30 flex items-center justify-center font-heading text-4xl text-[#D97706] mb-5 select-none bg-[#131316] group-hover:border-[#D97706] transition-colors duration-300">
                  SG
                </div>
                
                <h4 className="text-2xl font-serif text-[#F8F5F0] tracking-tight">Sakshi Gupta</h4>
                
                <div className="mt-1.5 space-y-0.5">
                  <p className="text-xs text-[#D97706] uppercase tracking-widest font-bold font-sans">Front-End Developer</p>
                  <p className="text-xs text-[#F4C27A] uppercase tracking-widest font-bold font-sans">UI/UX Designer</p>
                </div>
                
                <div className="w-12 h-[1px] bg-[#2A2A31] my-4" />
                
                <p className="text-xs text-[#B8B8C2] font-sans flex items-center gap-1.5 justify-center mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Nagpur, India
                </p>

                {/* Skills tags */}
                <div className="w-full text-left">
                  <span className="block text-[8px] font-bold uppercase tracking-wider text-[#B8B8C2]/60 mb-2.5 font-sans">Featured Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['React.js', 'JavaScript', 'Tailwind CSS', 'Figma', 'UI/UX Design'].map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-[9px] font-bold text-[#F4C27A] bg-[#D97706]/5 border border-[#D97706]/15 rounded-full font-sans transition-all hover:bg-[#D97706]/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <StatCounter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
