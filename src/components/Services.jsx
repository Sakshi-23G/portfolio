import { motion } from 'framer-motion';
import { Sparkles, Monitor, Layout, CheckCircle2, Palette, BookOpen } from 'lucide-react';

const services = [
  {
    icon: <Layout className="w-5 h-5 text-[#D97706]" />,
    title: 'UX/UI Design',
    desc: 'Crafting user-centered interfaces, wireframes, and interactive prototypes that bridge user needs with clean aesthetics in Figma.',
    bullets: ['Figma prototyping & wireframes', 'User research & wireframing', 'Responsive visual design'],
  },
  {
    icon: <Monitor className="w-5 h-5 text-[#D97706]" />,
    title: 'Front-End Development',
    desc: 'Building responsive, standards-compliant, and high-performance React web applications with clean code styling.',
    bullets: ['React.js & component state', 'Tailwind CSS clean structures', 'Mobile-first fluid layouts'],
  },
  {
    icon: <Palette className="w-5 h-5 text-[#D97706]" />,
    title: 'Creative Design',
    desc: 'Designing engaging digital materials, social assets, and custom graphics in Canva that elevate branding.',
    bullets: ['Canva digital asset designs', 'Brand identity & style guides', 'Visual layout assets'],
  },
  {
    icon: <BookOpen className="w-5 h-5 text-[#D97706]" />,
    title: 'Full-Stack Expansion',
    desc: 'Currently expanding expertise in backend development and full-stack technologies to deliver more complete digital solutions.',
    bullets: ['Exploring Node.js & Express.js', 'Learning MongoDB & REST APIs', 'Expanding backend integrations'],
    isLearning: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6 z-10 bg-[#0B0B0D]">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D97706]/3 rounded-full opacity-10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> Specializations
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight font-normal"
          >
            What I <span className="text-[#D97706] italic font-light">Offer</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {services.map((service, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              key={service.title}
              className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between min-h-[340px] h-auto shadow-[0_4px_20px_rgba(0,0,0,0.15)] ${
                service.isLearning
                  ? 'bg-gradient-to-br from-[#1A1A1F] to-[#131316]/80 border-[#D97706]/20 hover:border-[#D97706]/60 hover:shadow-[0_12px_45px_rgba(217,119,6,0.05)]'
                  : 'bg-[#1A1A1F] border-[#2A2A31] hover:border-[#D97706]/30 hover:shadow-[0_12px_45px_rgba(217,119,6,0.04)]'
              }`}
            >
              <div>
                {/* Icon */}
                <div className={`p-3 rounded-xl w-fit mb-6 ${
                  service.isLearning ? 'bg-[#D97706]/10 text-[#D97706]' : 'bg-white/5 text-[#D97706]'
                }`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif text-[#F8F5F0] mb-3 font-normal">
                  {service.title}
                  {service.isLearning && (
                    <span className="ml-2 inline-block px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider bg-[#D97706]/10 text-[#D97706] rounded border border-[#D97706]/20 relative -top-[2px] font-sans">
                      Learning
                    </span>
                  )}
                </h3>
                <p className="text-[#B8B8C2] text-sm leading-relaxed mb-6 font-sans">{service.desc}</p>
              </div>

              {/* Checkpoints */}
              <div className="space-y-2.5 border-t border-white/5 pt-5 font-sans">
                {service.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-center gap-2 text-xs text-[#B8B8C2]/90">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
