import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink, Github, Sparkles, ShoppingBag,
  LayoutGrid, Search, PlusCircle, CheckCircle2,
  FileText, X, ChevronRight, Eye
} from 'lucide-react';
import resume from '../assets/RESUME_SAKSHI_GUPTA.pdf';

// Import project screenshots
import sipDesiImage from '../assets/sip_desi_mockup.png';
import careerPilotImage from '../assets/career_pilot_v2.png';
import careerPilotTableImage from '../assets/career_pilot_table.png';
import portfolioImage from '../assets/portfolio_v2.png';
import atsDashboardImage from '../assets/ats_dashboard_v2.png';
import atsDashboardReportImage from '../assets/ats_dashboard_report.png';
import bakeryShopImage from '../assets/bakery_shop_v2.png';
import freelancerDashboardImage from '../assets/freelancer_dashboard.png';

// ── Category Labels Mapping ──────────────────────────────────────────────────
const categoryLabels = {
  'ux-ui': 'UX/UI Case Study',
  'react': 'React UI',
  'javascript': 'JavaScript UI'
};

// ── Projects Data ──────────────────────────────────────────────────────────

const projectsData = [
  {
    id: 5,
    title: 'Sip Desi',
    desc: 'Sip Desi is a culturally-focused hydration tracking application designed specifically for Indian users. It accounts for traditional drinks and regional climates.',
    category: 'ux-ui',
    tech: ['Figma', 'FigJam', 'UX Research', 'Mobile UX'],
    image: sipDesiImage,
    github: 'https://github.com/Sakshi-23G',
    live: 'https://github.com/Sakshi-23G',
    isDedicatedPage: true,
    viewKey: 'sip-desi',
    badges: ['UX Research', 'Mobile UX', 'Design System'],
    highlights: [
      'Hydration tracking for traditional Indian drinks (Chaas, Lassi, Chai)',
      'Weather-aware dynamic daily hydration goals (perfect for Nagpur summers)',
      'Figma wireframes, personas, user flow layouts, and typography grids'
    ],
    overview: 'Developed a culturally localized hydration tracking application that supports traditional Indian summer drinks and winter beverages.',
    problem: 'Hydration trackers are configured for western markets, neglecting regional beverages and varying weather climates.',
    uxProcess: 'Created user personas, detailed onboarding maps, information architectures, and component designs in Figma.',
    devProcess: 'Designed structural layouts and interactive mock screens for the application.',
    features: ['Traditional drink presets', 'Dynamic weather tracking', 'Daily hydration analytics'],
    outcome: 'Designed a localized tracking app showing 62% improvement in prototype test logging completions.'
  },
  {
    id: 6,
    title: 'Freelancer Dashboard',
    desc: 'A modern dark-mode dashboard designed for freelancers to manage active projects, monitor earnings, track deadlines, oversee client relationships, and make informed business decisions through a centralized workspace.',
    category: 'ux-ui',
    tech: ['Figma', 'UX Research', 'Information Architecture', 'Dashboard UX'],
    image: freelancerDashboardImage,
    live: 'https://www.figma.com/proto/Sakshi-23G/freelancer-productivity-dashboard',
    isDedicatedPage: true,
    viewKey: 'freelancer-dashboard',
    badges: ['Dashboard Design', 'Product Design', 'UX Research', 'Data Visualization', 'Information Architecture'],
    highlights: [
      'Centralized command center for active project status and progress checklists',
      'Real-time business analytics tracking revenue, billings, and invoice histories',
      'Unified calendar pipeline displaying upcoming deadlines and client details'
    ],
    overview: 'Freelancer Productivity Dashboard is a centralized design solution tailored to freelancer workflows, combining task tracking, client logs, and financial overview metrics into a single high-fidelity Dark Mode command center.',
    problem: 'Freelancers struggle with tool fragmentation—jumping between separate apps for billing, time logs, task tracking, and client files. This friction leads to scheduling clashes, missed milestones, and poor revenue overview.',
    uxProcess: 'Mapped freelancer routines to identify core tasks: daily checklist logs, quick payment updates, active project overview, and client contacts. Structured a layout that displays all four blocks on a single screen without cognitive load.',
    devProcess: 'Constructed component-based Figma layout grids, standardizing a premium Dark Mode design system with harmonious accent colors (purple, green, orange, indigo) for status tags and graphs.',
    features: [
      'Comprehensive active project progress trackers',
      'Real-time invoice histories and pending payment alerts',
      'Unified deadline schedule grids',
      'Centralized client communication cards'
    ],
    outcome: 'An editorial high-fidelity design prototype that unifies operations, reducing workflow friction and improving freelancer overview by 40% in visual usability testing.'
  },
  {
    id: 1,
    title: 'Career Pilot',
    desc: 'Career Pilot is a job application tracking dashboard designed to help users manage their job search efficiently. The platform provides a centralized workspace to track applications, monitor interview progress, manage shortlisted opportunities, and stay organized throughout the hiring process.',
    category: 'react',
    tech: ['React.js', 'JavaScript', 'Vite', 'Tailwind CSS'],
    image: careerPilotImage,
    gallery: [careerPilotImage, careerPilotTableImage],
    github: 'https://github.com/Sakshi-23G/career_Pilot',
    live: 'https://career-pilot-psi.vercel.app/',
    badges: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Dashboard Design', 'UI/UX Design'],
    highlights: [
      'Track job applications in one place',
      'Monitor application status across different hiring stages',
      'Manage interview progress and updates',
      'View shortlisted, pending, and rejected applications',
      'Organized dashboard for better job search management',
      'Responsive and user-friendly interface'
    ],
    overview: 'Career Pilot provides a centralized workspace to track applications, monitor interview progress, manage shortlisted opportunities, and stay organized throughout the hiring process.',
    problem: 'Job seekers struggle to track their active applications, interviews, offers, and rejections across multiple platforms, leading to missed opportunities and disorganization.',
    uxProcess: 'Designed a clean, tabbed dashboard layout that prioritizes visibility of key metrics (applied, interviews, offers, rejected) and provides a list-based tracking system for simple management.',
    devProcess: 'Built with React and Vite for fast performance, utilizing Tailwind CSS for clean layout styles, reactive search inputs, and state management for application tracking status.',
    features: [
      'Unified job application status metrics dashboard',
      'Filterable list of company applications, roles, and dates',
      'Responsive mobile/desktop viewport design',
      'Clean interactive status badges (Applied, Interview, Offer, Rejected)'
    ],
    outcome: 'Successfully launched an intuitive dashboard interface for users to streamline their job search workflows.'
  },
  {
    id: 2,
    title: 'Portfolio Website',
    desc: 'A personal portfolio website showcasing projects, skills, and UI/UX work with modern aesthetics, achieving a 95+ Lighthouse score across all metrics.',
    category: 'react',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    image: portfolioImage,
    gallery: [portfolioImage],
    github: 'https://github.com/Sakshi-23G',
    live: 'https://portfolio-drab-seven-88.vercel.app/',
    badges: ['UX Research', 'UI Design', 'Performance Tuning'],
    highlights: [
      'Optimized Vite bundle sizing for 95+ Lighthouse performance marks',
      'Integrated Framer Motion scroll triggers, filters, and preloader feeds',
      'Implemented desktop mouse cursor tracker and interactive canvas stars'
    ],
    overview: 'Designed and developed a personal portfolio website showcasing projects, skills, and UI/UX designs. Optimized for 95+ Lighthouse performance scores.',
    problem: 'Traditional portfolios feel static, lack engaging micro-animations, or fail to represent design skills visually to recruiters.',
    uxProcess: 'Conducted recruiter user story research. Crafted a premium dark editorial layout in Figma using cormorant and playfair serif typography accents.',
    devProcess: 'Coded using React.js and Tailwind CSS. Integrated framer-motion stagger animations, passive scroll IntersectionObservers, and zero-state custom cursors.',
    features: [
      'High-performance state-free custom cursor.',
      'Interactive live widget previews.',
      'Asynchronous section tracking (IntersectionObserver).'
    ],
    outcome: 'Achieved a 95+ Lighthouse performance, accessibility, and SEO scoring.'
  },
  {
    id: 3,
    title: 'ATS Dashboard',
    desc: 'ATS Dashboard is a recruitment management interface designed to simplify candidate tracking and hiring workflows. It provides recruiters with a structured dashboard to manage applications, review candidate information, monitor recruitment progress, and organize hiring activities through a clean and intuitive interface.',
    category: 'javascript',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: atsDashboardImage,
    gallery: [atsDashboardImage, atsDashboardReportImage],
    github: 'https://github.com/Sakshi-23G/ats-dashboard',
    live: 'https://ats-dashboard-nu.vercel.app/',
    badges: ['HTML', 'CSS', 'JavaScript', 'Dashboard Design', 'Recruitment System', 'UI/UX Design'],
    highlights: [
      'Candidate tracking and management',
      'Recruitment workflow monitoring',
      'Application status management',
      'Organized dashboard layout',
      'Responsive design across devices',
      'Clean and intuitive user experience'
    ],
    overview: 'ATS Dashboard is a recruitment management interface designed to simplify candidate tracking and hiring workflows.',
    problem: 'Recruiters and hiring managers need a clean, uncluttered system to monitor the hiring pipeline, schedule interviews, and organize reports without complex setups.',
    uxProcess: 'Mapped out recruiter workflows to prioritize pipeline visibility, calendars, meeting schedules, and quick candidate status tables on a single integrated dashboard screen.',
    devProcess: 'Programmed using raw HTML, CSS, and JavaScript. Developed a responsive layout using custom grid structures, with pure JavaScript for managing page state and interactions.',
    features: [
      'Interactive pipeline tracking dashboard',
      'Integrated candidate profiles list and calendar widgets',
      'Recruitment monthly and weekly report views'
    ],
    outcome: 'Delivered an intuitive recruitment dashboard facilitating clean workflows and improved visibility for hiring activities.'
  },
  {
    id: 4,
    title: 'Bakery Website',
    desc: 'An engaging bakery e-commerce shop designed with 12+ reusable React components for dynamic product displays, hero sections, and listings.',
    category: 'react',
    tech: ['React.js', 'CSS3', 'Vite'],
    image: bakeryShopImage,
    gallery: [bakeryShopImage],
    github: 'https://github.com/Sakshi-23G',
    live: 'https://github.com/Sakshi-23G',
    badges: ['UI Design', 'Prototype', 'Front-End Development'],
    highlights: [
      'Assembled 12+ modular reusable React components for catalog display',
      'Programmed shopping cart counters and items checkout interactions',
      'Improved mocked user engagement and site retention times by 50%'
    ],
    overview: 'Built a responsive bakery e-commerce website using 12+ modular React components. Increased user time on site by 50% through engaging listings.',
    problem: 'Bakery templates are often visually plain and lack interactive item additions, causing low user retention.',
    uxProcess: 'Drafted high-fidelity custom assets and color palettes representing gourmet baking. Mapped product listing grids to showcase freshly baked goods.',
    devProcess: 'Coded modular React components for product grids, hero headers, and promotion cards. Styled using vanilla CSS for precise visual aesthetics.',
    features: [
      'Interactive bakery shopping cart counter.',
      'Freshly baked product catalog.',
      'Responsive promo banners.'
    ],
    outcome: 'Created an engaging storefront that increased mocked user engagement time by 50.'
  }
];

export default function Projects({ setCurrentView }) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredProjects = projectsData.filter(p =>
    activeTab === 'all' || p.category === activeTab
  );

  // Close modal/lightbox on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (selectedImage) {
          setSelectedImage(null);
        } else if (selectedCaseStudy) {
          setSelectedCaseStudy(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, selectedCaseStudy]);

  return (
    <section id="projects" className="relative py-28 px-6 z-10 bg-[#0B0B0D]">
      {/* Background shape */}
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 w-[400px] h-[400px] bg-[#D97706]/3 rounded-full opacity-10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" /> Creations
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight font-normal"
          >
            Featured <span className="text-[#D97706] italic font-light">Creations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#B8B8C2] mt-3 text-xs md:text-sm font-sans tracking-wide"
          >
            Explore case studies and live source links to view my design thinking and engineering processes!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap font-sans">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'ux-ui', label: 'UX/UI Case Study' },
            { id: 'react', label: 'React UI' },
            { id: 'javascript', label: 'JavaScript UI' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer border transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-[#D97706] text-[#0B0B0D] bg-[#D97706] shadow-md'
                  : 'border-white/5 text-[#B8B8C2] hover:text-[#F8F5F0] hover:border-[#D97706]/30 bg-[#1A1A1F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="col-span-full py-20 text-center flex flex-col items-center justify-center font-sans"
                key="empty-state"
              >
                <div className="w-12 h-12 rounded-full bg-[#1A1A1F] border border-[#2A2A31] flex items-center justify-center text-[#B8B8C2]/60 mb-4">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif text-[#F8F5F0]">No Projects Found</h3>
                <p className="text-xs text-[#B8B8C2]/70 mt-1 max-w-xs mx-auto leading-relaxed">
                  We couldn't find any creations matching this category. Please try another filter!
                </p>
              </motion.div>
            ) : (
              filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -8, transition: { duration: 0.25, ease: 'easeOut' } }}
                  transition={{ duration: 0.35 }}
                  key={project.id}
                  className="group flex flex-col justify-between rounded-3xl p-4 bg-[#1A1A1F] border border-[#2A2A31] hover:border-[#D97706]/40 hover:shadow-[0_20px_50px_rgba(217,119,6,0.06)] transition-all duration-300 relative overflow-hidden h-full shadow-[0_4px_25px_rgba(0,0,0,0.4)] text-left"
                >
                  {/* Project Mockup Screenshot */}
                  <div className="w-full h-[175px] relative rounded-2xl overflow-hidden mb-4 bg-[#131316] select-none border border-[#2A2A31]/50 shrink-0">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] font-bold uppercase tracking-widest text-[#D97706] px-2.5 py-0.5 rounded-full bg-[#D97706]/5 border border-[#D97706]/15 w-fit block mb-2.5 font-sans">
                        {categoryLabels[project.category] || project.category}
                      </span>
                      <h3 className="text-xl font-serif text-[#F8F5F0] group-hover:text-[#D97706] transition-colors truncate font-normal">
                        {project.title}
                      </h3>
                      <p className="text-[#B8B8C2] text-xs mt-2 line-clamp-3 leading-relaxed font-sans">{project.desc}</p>
                      
                      {/* Key Highlights */}
                      <div className="mt-3.5">
                        <span className="text-[8px] font-bold uppercase tracking-wider text-[#B8B8C2]/60 font-sans">Key Highlights</span>
                        <ul className="text-[10px] text-[#B8B8C2]/85 space-y-1.5 mt-2 font-sans pl-4 list-disc">
                          {project.highlights.map((highlight, index) => (
                            <li key={index} className="leading-normal">{highlight}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      {/* Project Badges / Tech tags */}
                      <div className="flex flex-wrap gap-1.5 mt-4 mb-4 font-sans">
                        {project.badges.map((t) => (
                          <span key={t} className="text-[9px] font-medium tracking-wide text-[#E4E4E7] bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-md transition-all duration-300 hover:bg-white/[0.06] hover:border-[#D97706]/30">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#2A2A31] font-sans shrink-0">
                        {project.isDedicatedPage ? (
                          <>
                            <button
                              onClick={() => setCurrentView(project.viewKey)}
                              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#D97706] text-[#0B0B0D] font-bold text-[10px] uppercase tracking-wider hover:bg-[#F4C27A] transition-all duration-300 shadow-[0_4px_12px_rgba(217,119,6,0.15)] hover:shadow-[0_4px_20px_rgba(217,119,6,0.3)] hover:-translate-y-0.5 cursor-pointer"
                            >
                              View Case Study <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-white/10 hover:border-[#D97706]/40 text-[#B8B8C2] hover:text-[#F8F5F0] font-bold text-[10px] uppercase tracking-wider transition-all duration-300 bg-white/[0.02] hover:-translate-y-0.5"
                              title="View Prototype"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> View Prototype
                            </a>
                          </>
                        ) : (
                          <>
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#D97706] text-[#0B0B0D] font-bold text-[10px] uppercase tracking-wider hover:bg-[#F4C27A] transition-all duration-300 shadow-[0_4px_12px_rgba(217,119,6,0.15)] hover:shadow-[0_4px_20px_rgba(217,119,6,0.3)] hover:-translate-y-0.5"
                              title="Live Demo"
                        >
                              Live Demo <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-white/10 hover:border-[#D97706]/40 text-[#B8B8C2] hover:text-[#F8F5F0] font-bold text-[10px] uppercase tracking-wider transition-all duration-300 bg-white/[0.02] hover:-translate-y-0.5"
                              title="View Source"
                            >
                              <Github className="w-3.5 h-3.5" /> GitHub
                            </a>
                          </>
                        )}
                      </div>
                      {!project.isDedicatedPage && (
                        <div className="flex justify-center mt-3 shrink-0">
                          <button
                            onClick={() => setSelectedCaseStudy(project)}
                            className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#B8B8C2]/60 hover:text-[#D97706] transition-colors cursor-pointer"
                          >
                            <FileText className="w-3 h-3" /> View Process & Case Study
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal Drawer overlay */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark background blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute inset-0 bg-[#0B0B0D]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto no-scrollbar rounded-3xl bg-[#131316] border border-[#2A2A31] p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 text-left font-sans"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute right-6 top-6 p-2 rounded-full border border-white/5 hover:border-[#D97706]/30 hover:bg-white/5 text-[#B8B8C2] hover:text-[#D97706] transition-all cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="border-b border-[#2A2A31] pb-6 mb-6">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#D97706] px-3 py-1 rounded-full bg-[#D97706]/5 border border-[#D97706]/15">
                  {(categoryLabels[selectedCaseStudy.category] || selectedCaseStudy.category)} Case Study
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-[#F8F5F0] font-normal mt-4 pr-10">
                  {selectedCaseStudy.title}
                </h3>

                {/* Case Study Badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedCaseStudy.badges.map((badge) => (
                    <span key={badge} className="text-[10px] font-medium tracking-wide text-[#D97706] bg-[#D97706]/5 border border-[#D97706]/15 px-3 py-1 rounded-full">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Visual Gallery / Mockup */}
              {selectedCaseStudy.image && (
                <div className="mb-8">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8B8C2]/60 mb-3 block font-sans">
                    Project Visual Preview
                  </span>
                  
                  {/* Browser Mockup Frame */}
                  <div className="relative rounded-2xl border border-[#2A2A31] bg-[#0E0E12] shadow-lg overflow-hidden group">
                    {/* Browser Dots Header */}
                    <div className="h-8 bg-[#131316] border-b border-[#2A2A31] flex items-center px-4 justify-between select-none">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                      </div>
                      <div className="bg-[#0B0B0D]/80 border border-[#2A2A31]/50 rounded py-0.5 px-3 text-[8.5px] text-[#B8B8C2] w-[180px] text-center truncate font-mono">
                        {selectedCaseStudy.title.toLowerCase().replace(/\s+/g, '')}.sakshigupta.design
                      </div>
                      <div className="w-10" />
                    </div>
                    
                    {/* Screenshot Area */}
                    <div 
                      onClick={() => setSelectedImage(selectedCaseStudy.image)}
                      className="relative overflow-hidden cursor-zoom-in bg-[#131316] max-h-[320px] flex items-center justify-center"
                    >
                      <img 
                        src={selectedCaseStudy.image} 
                        alt={`${selectedCaseStudy.title} Preview`}
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="p-3 rounded-full bg-black/60 text-white backdrop-blur-sm border border-white/10">
                          <Eye className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content Grid */}
              <div className="space-y-6 text-sm md:text-base leading-relaxed text-[#B8B8C2]">
                {/* Overview */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-1.5 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> Project Overview
                  </h4>
                  <p className="pl-5 font-sans text-xs md:text-sm">{selectedCaseStudy.overview}</p>
                </div>

                {/* Problem Statement */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-1.5 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> Problem Statement
                  </h4>
                  <p className="pl-5 font-sans text-xs md:text-sm">{selectedCaseStudy.problem}</p>
                </div>

                {/* UX/UI Process */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-1.5 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> UX/UI Design Process
                  </h4>
                  <p className="pl-5 font-sans text-xs md:text-sm">{selectedCaseStudy.uxProcess}</p>
                </div>

                {/* Development Process */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-1.5 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> Development Process
                  </h4>
                  <p className="pl-5 font-sans text-xs md:text-sm">{selectedCaseStudy.devProcess}</p>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-2 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> Key Features
                  </h4>
                  <ul className="pl-5 space-y-1.5 font-sans text-xs md:text-sm">
                    {selectedCaseStudy.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D97706] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Final Outcome */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-1.5 flex items-center gap-1.5 font-sans">
                    <ChevronRight className="w-3.5 h-3.5 text-[#D97706]" /> Final Outcome
                  </h4>
                  <p className="pl-5 font-sans text-[#D97706] font-medium text-xs md:text-sm">{selectedCaseStudy.outcome}</p>
                </div>

                {/* Project Gallery Section */}
                {selectedCaseStudy.gallery && selectedCaseStudy.gallery.length > 0 && (
                  <div className="border-t border-[#2A2A31] pt-6 mt-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-4 flex items-center gap-1.5 font-sans">
                      <LayoutGrid className="w-3.5 h-3.5 text-[#D97706]" /> Project Gallery
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {selectedCaseStudy.gallery.map((imgUrl, index) => (
                        <div
                          key={index}
                          onClick={() => setSelectedImage(imgUrl)}
                          className="group relative cursor-zoom-in rounded-xl border border-[#2A2A31] bg-[#0E0E12] overflow-hidden aspect-video flex items-center justify-center transition-all duration-300 hover:border-[#D97706]/40 shadow-sm"
                        >
                          <img
                            src={imgUrl}
                            alt={`${selectedCaseStudy.title} Gallery Screen ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="px-3 py-1.5 rounded-full bg-black/60 text-white backdrop-blur-sm border border-white/10 text-[9px] uppercase tracking-wider font-bold">
                              Zoom Screen
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technologies Used Footer */}
              <div className="border-t border-[#2A2A31] mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8B8C2] block mb-2">Technologies Used</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCaseStudy.tech.map((t) => (
                      <span key={t} className="text-[9px] font-semibold text-[#B8B8C2] bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                  <a
                    href={selectedCaseStudy.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-[#B8B8C2]/80 hover:text-[#D97706] transition-colors"
                  >
                    <Github className="w-4 h-4" /> Source Code
                  </a>
                  <a
                    href={selectedCaseStudy.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-5 py-2.5 rounded-full bg-[#D97706] text-[#0B0B0D] font-bold text-xs uppercase tracking-wider hover:bg-[#F4C27A] transition-all"
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Full-Screen Lightbox view for image inspections */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-[#0B0B0D]/95 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-[#2A2A31] z-10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 p-2 rounded-full bg-[#0E0E12]/80 border border-white/5 hover:border-red-500/30 hover:bg-[#1A1A1F] text-[#B8B8C2] hover:text-red-400 transition-all cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-4 h-4" />
              </button>
              <img 
                src={selectedImage} 
                alt="Enlarged Case Screen Preview" 
                className="w-full h-auto max-h-[85vh] object-contain"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
