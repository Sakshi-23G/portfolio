import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, User, Clock, CheckCircle, AlertTriangle, 
  ChevronRight, Award, Eye, X, BarChart3, Bell, Home, Plus, Search, 
  Settings, LayoutDashboard, FolderKanban, Receipt, Users, CheckSquare, 
  Square, ExternalLink, Send, Download, ArrowUpRight, DollarSign, Star
} from 'lucide-react';

// Import local screenshots
import freelancerDashboardImage from '../assets/freelancer_dashboard.png';
import freelancerProjectsImage from '../assets/freelancer_projects.png';
import freelancerInvoicesImage from '../assets/freelancer_invoices.png';
import freelancerClientsImage from '../assets/freelancer_clients.png';
import freelancerDetailImage from '../assets/freelancer_detail.png';

export default function FreelancerDashboardCaseStudy({ setCurrentView }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [simTab, setSimTab] = useState('dashboard'); // 'dashboard' | 'projects' | 'invoices' | 'clients' | 'detail'
  const [projectFilter, setProjectFilter] = useState('all'); // 'all' | 'ontrack' | 'inreview' | 'atrisk' | 'completed'
  const [toastMessage, setToastMessage] = useState(null);
  
  // Interactive checklist state for Screen 2 / Screen 5
  const [tasks, setTasks] = useState({
    fintech: [
      { id: 'f1', text: 'User research & stakeholder interviews', checked: true, owner: 'AK' },
      { id: 'f2', text: 'Competitive analysis & UX audit', checked: true, owner: 'AK' },
      { id: 'f3', text: 'Information architecture & flows', checked: true, owner: 'AK' },
      { id: 'f4', text: 'Wireframes — all 14 screens', checked: true, owner: 'AK' },
      { id: 'f5', text: 'High-fidelity UI — in progress', checked: false, owner: 'AK' },
      { id: 'f6', text: 'Prototype & micro-interactions', checked: false, owner: '—' },
      { id: 'f7', text: 'Client review & revisions', checked: false, owner: '—' },
      { id: 'f8', text: 'Handoff & developer specs', checked: false, owner: '—' }
    ],
    saas: [
      { id: 's1', text: 'Brand brief & moodboard', checked: true, owner: 'AK' },
      { id: 's2', text: 'Hero section design', checked: true, owner: 'AK' },
      { id: 's3', text: 'Features & pricing sections', checked: false, owner: '—' },
      { id: 's4', text: 'Mobile responsive pass', checked: false, owner: '—' }
    ],
    brand: [
      { id: 'b1', text: 'Logo design (3 concepts)', checked: true, owner: 'AK' },
      { id: 'b2', text: 'Color & typography system', checked: true, owner: 'AK' },
      { id: 'b3', text: 'Brand guidelines doc', checked: true, owner: 'AK' },
      { id: 'b4', text: 'Final delivery package', checked: false, owner: '—' }
    ],
    audit: [
      { id: 'a1', text: 'Kickoff call completed', checked: true, owner: 'AK' },
      { id: 'a2', text: 'Component inventory audit', checked: false, owner: '—' },
      { id: 'a3', text: 'Token restructure proposal', checked: false, owner: '—' },
      { id: 'a4', text: 'Documentation & handoff', checked: false, owner: '—' }
    ]
  });

  // Invoice logs with interactive status tracking
  const [invoices, setInvoices] = useState([
    { id: '#INV-024', client: 'NeoBank', amount: '₹36,000', date: 'Jun 1', status: 'Pending', remindState: 'active' },
    { id: '#INV-023', client: 'Mooncraft', amount: '₹19,000', date: 'May 22', status: 'Overdue', remindState: 'active' },
    { id: '#INV-022', client: 'Growlytics', amount: '₹27,500', date: 'May 18', status: 'Paid', remindState: 'none' },
    { id: '#INV-021', client: 'Mooncraft', amount: '₹7,500', date: 'May 10', status: 'Overdue', remindState: 'active' },
    { id: '#INV-020', client: 'Clarix', amount: '₹19,000', date: 'May 5', status: 'Paid', remindState: 'none' },
    { id: '#INV-019', client: 'NeoBank', amount: '₹36,000', date: 'Apr 28', status: 'Overdue', remindState: 'active' },
    { id: '#INV-018', client: 'Growlytics', amount: '₹27,500', date: 'Apr 15', status: 'Paid', remindState: 'none' },
    { id: '#INV-017', client: 'Clarix', amount: '₹12,000', date: 'Apr 2', status: 'Paid', remindState: 'none' }
  ]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleTask = (projectKey, taskId, text) => {
    setTasks(prev => {
      const updatedList = prev[projectKey].map(t => {
        if (t.id === taskId) {
          const nextState = !t.checked;
          triggerToast(`${nextState ? 'Completed' : 'Reopened'}: "${text}"`);
          return { ...t, checked: nextState };
        }
        return t;
      });
      return { ...prev, [projectKey]: updatedList };
    });
  };

  const handleRemind = (invoiceId, clientName) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        triggerToast(`Invoice reminder sent to ${clientName}!`);
        return { ...inv, remindState: 'sent' };
      }
      return inv;
    }));
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F8F5F0] pt-24 pb-20 font-sans selection:bg-[#5B4FF3]/35 selection:text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[8%] left-[5%] w-[550px] h-[550px] bg-[#5B4FF3]/4 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[25%] right-[5%] w-[450px] h-[450px] bg-[#9F7AEA]/3 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Back Link */}
        <button
          onClick={() => setCurrentView('home')}
          className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8B8C2] hover:text-[#D97706] mb-12 transition-colors cursor-pointer border border-[#2A2A31] px-4 py-2 rounded-full bg-[#131316]/50 hover:bg-[#1A1A1F]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </button>

        {/* ================= HERO SECTION ================= */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Title & Metadata */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5B4FF3]/10 text-[#7C72F8] border border-[#5B4FF3]/20 text-[10px] font-bold tracking-widest uppercase">
                UX/UI Design Case Study
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-tight text-[#F8F5F0]">
                Freelancer Productivity Dashboard
              </h1>
              <p className="text-lg md:text-xl font-serif text-[#7C72F8] italic font-light leading-relaxed">
                Helping freelancers manage projects, revenue, deadlines, and client relationships from a single productivity command center.
              </p>
              <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
                A high-fidelity dark-mode web application designed to counter workflow fragmentation. It unifies project tracking, time logging, client communication channels, and financial performance insights into a centralized command dashboard.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#2A2A31]">
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1 font-sans">Role</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">UX/UI Designer</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1 font-sans">Tools</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">Figma</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1 font-sans">Duration</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">2 Weeks</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1 font-sans">Platform</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">Web Application</p>
                </div>
              </div>
            </div>

            {/* Hero Mockup Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative group max-w-lg w-full rounded-2xl overflow-hidden border border-[#2A2A31] shadow-[0_15px_50px_-10px_rgba(0,0,0,0.7)] bg-[#131316]">
                <img 
                  src={freelancerDashboardImage} 
                  alt="Freelancer Dashboard Hero Screenshot" 
                  className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerDashboardImage)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/50 via-transparent to-transparent pointer-events-none" />
                <button 
                  onClick={() => setSelectedImage(freelancerDashboardImage)}
                  className="absolute bottom-4 right-4 p-3 rounded-full bg-[#1A1A1F]/90 backdrop-blur-sm text-[#7C72F8] border border-[#2A2A31] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROJECT OVERVIEW ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">01. OVERVIEW</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              The freelance economy has grown exponentially, yet the digital tools available to freelancers remain highly fragmented. Freelancers are forced to manage their businesses using a chaotic mix of separate apps: Asana for task tracking, Toggle for logging hours, Excel for invoicing, Gmail for client files, and miscellaneous tools for checking bank accounts.
            </p>
            <p>
              This case study explores the end-to-end UX architecture of a **Freelancer Productivity Dashboard**. Designed as a unified command center, the dashboard addresses cognitive fatigue and business tracking gaps, helping freelancers oversee project pipelines, log deliverables, track invoice schedules, and evaluate client profitability metrics on a single dark-themed workspace.
            </p>
          </div>
        </section>

        {/* ================= PROBLEM STATEMENT ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">02. THE PROBLEM</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-red-500/20 text-[#B8B8C2] text-sm md:text-base leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-red-500" />
              <h3 className="text-[#F8F5F0] font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                Problem Statement
              </h3>
              <p>
                Freelancers struggle with cognitive overload and administrative friction because their critical project details, client files, and earnings history live in disconnected silos. This fragmentation leads to missed payment follow-ups, miscalculated hourly yields, scheduling clashes, and severe operational anxiety.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C72F8] mb-2 font-sans">Fragmented Pipelines</h4>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Checking five different tools to find a client email, a project brief, and a task checklist delays output and disrupts workflow momentum.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C72F8] mb-2 font-sans">Uncollected Billings</h4>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Without active, visible billing timers and overdue notifications, freelancers consistently delay invoice follow-ups, reducing cash flow.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7C72F8] mb-2 font-sans">Profitability Blindspot</h4>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Freelancers rarely know which clients offer the highest hourly return vs. administrative headache, causing inefficient client selection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= DESIGN CHALLENGE ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">03. DESIGN CHALLENGE</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              The core design challenge was to construct a **data-dense web dashboard** that displays project timelines, real-time financial tracking, client directories, and task lists **without overwhelming the user's cognitive limits**.
            </p>
            <p>
              To solve this, we focused on **strict information hierarchy, clean spacing constraints, and purposeful visual cues**. We utilized a dark user interface to reduce eye strain over long hours, grouping data into card containers that can be scanned at a glance, and mapping color codes to urgent action points (like overdue payments and at-risk project deadlines).
            </p>
          </div>
        </section>

        {/* ================= GOALS ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">04. OBJECTIVES</h2>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31]">
                <div className="w-8 h-8 rounded-full bg-[#5B4FF3]/10 text-[#7C72F8] flex items-center justify-center font-bold text-xs mb-3">01</div>
                <h3 className="text-sm font-semibold text-[#F8F5F0] mb-1.5 font-sans">User Experience Goals</h3>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Provide a frictionless dashboard where freelancers can view their total earnings, update active task status, identify overdue invoices, and access client contact cards in less than three clicks.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31]">
                <div className="w-8 h-8 rounded-full bg-[#5B4FF3]/10 text-[#7C72F8] flex items-center justify-center font-bold text-xs mb-3">02</div>
                <h3 className="text-sm font-semibold text-[#F8F5F0] mb-1.5 font-sans">Business Value Goals</h3>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Establish a command workspace that actively surfaces business health, tracking unbilled hours and providing instant "Remind" triggers to improve payment cycles and freelancer income stability.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= USER RESEARCH & INSIGHTS ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">05. USER RESEARCH</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
              We surveyed 30 freelance designers, developers, and writers to understand how they track their operational schedules. The user research revealed major pain points:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center font-bold text-sm shrink-0">78%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0] font-sans">Overdue Payment Friction</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Users stated that tracking invoices is highly uncomfortable. They often delay sending manual email reminders to clients because it feels confrontational, leading to payment delays.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <div className="w-10 h-10 rounded-xl bg-orange-400/10 text-orange-400 flex items-center justify-center font-bold text-sm shrink-0">65%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0] font-sans">Underestimated Project Budgets</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Freelancers frequently lose track of how many hours they log relative to fixed-price budgets. They often exceed targets, resulting in a low actual hourly rate.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <div className="w-10 h-10 rounded-xl bg-green-400/10 text-green-400 flex items-center justify-center font-bold text-sm shrink-0">82%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0] font-sans">Tool Switching Fatigue</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Participants feel constant stress trying to cross-reference spreadsheets and project boards to see their overall weekly revenue alongside their active deadlines.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= USER PERSONA ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">06. USER PERSONA</h2>
          </div>
          <div className="md:col-span-8">
            <div className="p-6 md:p-8 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] relative overflow-hidden text-left">
              <div className="absolute -right-20 -top-20 w-44 h-44 bg-[#5B4FF3]/5 rounded-full blur-3xl" />

              <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-2xl border border-[#5B4FF3]/25 flex items-center justify-center text-3xl font-heading text-[#7C72F8] bg-[#131316] font-bold">
                  AP
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-2xl font-serif text-[#F8F5F0] font-normal">Arjun Patel</h3>
                  <p className="text-xs text-[#7C72F8] uppercase tracking-wider font-bold font-sans">30, Freelance Product Designer • Mumbai, India</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#B8B8C2] leading-relaxed border-t border-[#2A2A31]/50 pt-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] font-sans">Bio & Profile</h4>
                  <p>Arjun is an experienced designer running a freelance business. He manages 3-5 active projects at a time with different companies. While his design work is excellent, he struggles with administrative duties: invoicing, tracking project timelines, following up on delayed milestones, and predicting his monthly cash flow.</p>
                </div>
                <div className="space-y-3 font-sans">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0]">Core Needs</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#7C72F8] shrink-0" /> See all tasks, payments, and deadlines in one place</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#7C72F8] shrink-0" /> Monitor hourly logs vs project budgets</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#7C72F8] shrink-0" /> Follow up on pending invoices professionally</li>
                  </ul>
                </div>
                <div className="space-y-3 sm:col-span-2 border-t border-[#2A2A31]/50 pt-4 mt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] font-sans">Frustrations</h4>
                  <p className="italic text-[#7C72F8]">"I hate going into spreadsheet logs to verify if a client has paid me, or checking my calendar, Slack, and email to realize I have a critical deadline due in 24 hours. I waste hours every week on operational friction."</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INFORMATION ARCHITECTURE ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">07. ARCHITECTURE</h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              The dashboard architecture prioritizes operational visibility. The system is split into four primary pillars, accessed through a global persistent sidebar. High-priority metrics are placed in top row cards, followed by visualizations and list cards:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-left font-sans">
              <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold text-[#F8F5F0] mb-1 flex items-center gap-1">
                  <LayoutDashboard className="w-3.5 h-3.5 text-[#7C72F8]" />
                  Dashboard
                </h4>
                <p className="text-[10px] text-[#B8B8C2]">Monthly revenue metrics, active projects list, upcoming deadlines checklist, and client revenue distribution chart.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold text-[#F8F5F0] mb-1 flex items-center gap-1">
                  <FolderKanban className="w-3.5 h-3.5 text-[#7C72F8]" />
                  Projects
                </h4>
                <p className="text-[10px] text-[#B8B8C2]">Active deliverables checklists, category filter tabs (On Track, In Review, At Risk), hourly budgets, and progress bars.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold text-[#F8F5F0] mb-1 flex items-center gap-1">
                  <Receipt className="w-3.5 h-3.5 text-[#7C72F8]" />
                  Invoices
                </h4>
                <p className="text-[10px] text-[#B8B8C2]">Invoiced totals, pending balances, paid charts, average cycle times, and database log with quick 'Remind' triggers.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold text-[#F8F5F0] mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#7C72F8]" />
                  Clients
                </h4>
                <p className="text-[10px] text-[#B8B8C2]">Directory cards showing billed values, active project links, client project count, feedback, ratings, and contacts.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= USER FLOW ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">08. USER FLOW</h2>
          </div>
          <div className="md:col-span-8">
            <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31] text-left font-sans overflow-x-auto">
              <div className="flex items-center space-x-3 text-xs text-[#B8B8C2] min-w-[650px] py-2">
                <div className="px-3 py-1.5 rounded-lg bg-[#131316] border border-[#2A2A31] font-bold">Login</div>
                <ChevronRight className="w-4 h-4 text-[#7C72F8]" />
                <div className="px-3 py-1.5 rounded-lg bg-[#5B4FF3]/20 border border-[#5B4FF3]/35 text-[#F8F5F0] font-bold">Dashboard Overview</div>
                <ChevronRight className="w-4 h-4 text-[#7C72F8]" />
                <div className="px-3 py-1.5 rounded-lg bg-[#131316] border border-[#2A2A31]">Project Checklists</div>
                <ChevronRight className="w-4 h-4 text-[#7C72F8]" />
                <div className="px-3 py-1.5 rounded-lg bg-[#131316] border border-[#2A2A31]">Revenue Logs</div>
                <ChevronRight className="w-4 h-4 text-[#7C72F8]" />
                <div className="px-3 py-1.5 rounded-lg bg-[#131316] border border-[#2A2A31]">Invoices & Reminders</div>
                <ChevronRight className="w-4 h-4 text-[#7C72F8]" />
                <div className="px-3 py-1.5 rounded-lg bg-[#131316] border border-[#2A2A31] font-bold text-green-400">Payments & Completion</div>
              </div>
              <p className="text-[10px] text-[#B8B8C2]/60 mt-3 leading-relaxed">
                The flow minimizes screen navigation. Selecting any project on the dashboard instantly redirects users to the project's task details, while invoices can be managed and sent directly from the invoice logging history tab.
              </p>
            </div>
          </div>
        </section>

        {/* ================= INTERACTIVE SIMULATOR (LIVE SCREEN WORKOUT) ================= */}
        <section id="interactive-dashboard-simulator" className="mb-20 grid grid-cols-1 text-left border-t border-[#2A2A31] pt-16">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] font-bold uppercase tracking-wider mb-3">
              Interactive Component
            </span>
            <h2 className="text-3xl font-serif text-[#F8F5F0]">
              Interactive Web Dashboard Simulator
            </h2>
            <p className="text-sm text-[#B8B8C2] mt-2 max-w-3xl leading-relaxed">
              Experience the complete high-fidelity system by clicking through the sidebar tabs of the browser frame below. You can log tasks, check off completed milestones, filter project lists, trigger overdue invoice reminders, and drill down into project details.
            </p>
          </div>

          {/* Interactive Browser Frame Widget */}
          <div className="w-full rounded-2xl border border-[#2A2A31] bg-[#0E0E12] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col font-sans select-none text-[#F8F5F0] min-h-[640px] relative">
            
            {/* Toast Notification Container */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -50, opacity: 0 }}
                  className="absolute top-16 left-1/2 -translate-x-1/2 bg-[#5B4FF3] text-white py-2 px-5 rounded-full shadow-lg text-xs font-bold z-50 flex items-center gap-1.5 border border-[#7C72F8]/30"
                >
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Browser Header Bar */}
            <div className="h-12 bg-[#131316] border-b border-[#2A2A31] flex items-center px-4 justify-between shrink-0">
              <div className="flex items-center gap-2">
                {/* Window Dots */}
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                {/* Browser URL bar */}
                <div className="bg-[#0B0B0D] border border-[#2A2A31] rounded-lg py-1 px-4 text-[10px] text-[#B8B8C2] w-[320px] ml-4 text-left truncate font-mono">
                  https://app.productivity.sakshigupta.design/arjun
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-[#B8B8C2]">Tuesday, 3 June</span>
                <div className="w-7 h-7 rounded-full bg-[#5B4FF3] flex items-center justify-center font-bold text-[10px] text-white">AP</div>
              </div>
            </div>

            {/* Main Application Container */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* PERSISTENT SIDEBAR */}
              <div className="w-56 bg-[#131316] border-r border-[#2A2A31] p-4 flex flex-col justify-between shrink-0 text-left">
                <div className="space-y-6">
                  {/* Logo block */}
                  <div className="font-serif text-lg font-bold text-[#F8F5F0] tracking-tight flex items-center gap-2 px-2">
                    <div className="w-6 h-6 rounded-lg bg-[#5B4FF3] flex items-center justify-center text-[11px] text-white font-sans font-black">F</div>
                    <span>Command</span>
                  </div>

                  {/* Nav Links */}
                  <div className="space-y-1">
                    {[
                      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                      { id: 'projects', label: 'Projects', icon: FolderKanban },
                      { id: 'invoices', label: 'Invoices', icon: Receipt },
                      { id: 'clients', label: 'Clients', icon: Users }
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isActive = simTab === tab.id || (tab.id === 'projects' && simTab === 'detail');
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setSimTab(tab.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#5B4FF3] text-white shadow-[0_4px_12px_rgba(91,79,243,0.25)]'
                              : 'text-[#B8B8C2] hover:text-[#F8F5F0] hover:bg-white/[0.03]'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sidebar Footer context */}
                <div className="bg-[#0B0B0D] p-3 rounded-xl border border-[#2A2A31] text-[10px] space-y-1">
                  <div className="flex justify-between items-center text-[#B8B8C2]/60">
                    <span>Active tasks</span>
                    <span className="font-bold text-green-400">4</span>
                  </div>
                  <div className="flex justify-between items-center text-[#B8B8C2]/60">
                    <span>Pending invoices</span>
                    <span className="font-bold text-orange-400">3 overdue</span>
                  </div>
                </div>
              </div>

              {/* CORE VIEW DISPLAY PANEL */}
              <div className="flex-1 bg-[#0B0B0D] overflow-y-auto p-6 text-left relative">
                
                {/* TAB 1: MAIN DASHBOARD VIEW */}
                {simTab === 'dashboard' && (
                  <div className="space-y-6">
                    {/* Welcome Header bar */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-bold font-sans text-[#F8F5F0]">Good morning, Arjun</h2>
                        <p className="text-[10px] text-[#B8B8C2] mt-0.5">Tuesday, 3 June · 4 active projects</p>
                      </div>
                      <div className="flex gap-2">
                        {/* Quick actions buttons */}
                        <button onClick={() => setSimTab('projects')} className="bg-[#1A1A1F] border border-[#2A2A31] hover:border-[#5B4FF3]/50 py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-[#B8B8C2]">View Board</button>
                        <button onClick={() => setSimTab('invoices')} className="bg-[#5B4FF3] hover:bg-[#7C72F8] py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-white shadow-md">Billing Overview</button>
                      </div>
                    </div>

                    {/* Dashboard Metrics Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl space-y-2">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-green-400" /> This Month
                        </span>
                        <h3 className="text-xl font-bold text-[#F8F5F0]">₹1,84,000</h3>
                        <p className="text-[9px] text-green-400 font-semibold">↑ 12% vs last month</p>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl space-y-2">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-blue-400" /> Hours Logged
                        </span>
                        <h3 className="text-xl font-bold text-[#F8F5F0]">87h</h3>
                        <p className="text-[9px] text-[#B8B8C2]/60">of 120h target logged</p>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl space-y-2">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Pending Invoices
                        </span>
                        <h3 className="text-xl font-bold text-[#F8F5F0]">₹62,500</h3>
                        <p className="text-[9px] text-red-400 font-semibold">3 invoices overdue</p>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl space-y-2">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 flex items-center gap-1.5">
                          <Star className="w-3.5 h-3.5 text-yellow-400" /> Avg Rating
                        </span>
                        <h3 className="text-xl font-bold text-[#F8F5F0]">4.9</h3>
                        <p className="text-[9px] text-green-400 font-semibold">↑ from 4.7 ratings</p>
                      </div>
                    </div>

                    {/* Charts & Lists block */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                      {/* Left: Earnings Bar Chart */}
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl lg:col-span-7 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60">Earnings — Last 6 Months</span>
                          <span className="text-[10px] text-green-400 font-semibold">₹1,84,000 Peak</span>
                        </div>
                        {/* Bar chart mockup */}
                        <div className="flex justify-between items-end h-40 px-2 border-b border-[#2A2A31]/50 pb-2 mt-4">
                          {[
                            { name: 'Jan', val: 'h-[45%]', amt: '₹85k' },
                            { name: 'Feb', val: 'h-[60%]', amt: '₹120k' },
                            { name: 'Mar', val: 'h-[50%]', amt: '₹110k' },
                            { name: 'Apr', val: 'h-[75%]', amt: '₹145k' },
                            { name: 'May', val: 'h-[80%]', amt: '₹160k' },
                            { name: 'Jun', val: 'h-[92%]', amt: '₹184k' }
                          ].map((b) => (
                            <div key={b.name} className="flex flex-col items-center gap-2 w-10">
                              <span className="text-[8px] text-[#B8B8C2]/40 font-bold">{b.amt}</span>
                              <div className={`w-6 ${b.val} bg-[#5B4FF3] rounded-t-sm transition-all duration-500 hover:bg-[#7C72F8]`} />
                              <span className="text-[9px] text-[#B8B8C2] font-semibold">{b.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Active Projects list */}
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl lg:col-span-5 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 block mb-4">Active Projects</span>
                          <div className="space-y-3">
                            {[
                              { key: 'fintech', title: 'Fintech mobile redesign', sub: 'NeoBank · due Jun 15', status: 'In review', col: 'bg-orange-500/10 text-orange-400 border-orange-500/20' },
                              { key: 'saas', title: 'SaaS landing page', sub: 'Growlytics · due Jun 20', status: 'On track', col: 'bg-green-500/10 text-green-400 border-green-500/20' },
                              { key: 'brand', title: 'Brand identity system', sub: 'Mooncraft · due Jun 9', status: 'At risk', col: 'bg-red-500/10 text-red-400 border-red-500/20' },
                              { key: 'audit', title: 'Design system audit', sub: 'Clarix · due Jul 1', status: 'Starting', col: 'bg-blue-500/10 text-blue-400 border-blue-500/20' }
                            ].map((proj) => (
                              <div 
                                key={proj.title}
                                onClick={() => setSimTab('detail')}
                                className="flex justify-between items-center p-2.5 rounded-lg border border-[#2A2A31] bg-[#0E0E12] hover:border-[#5B4FF3]/40 transition-colors duration-200 cursor-pointer"
                              >
                                <div>
                                  <h4 className="text-xs font-bold text-[#F8F5F0] hover:text-[#5B4FF3] transition-colors">{proj.title}</h4>
                                  <p className="text-[9px] text-[#B8B8C2] mt-0.5">{proj.sub}</p>
                                </div>
                                <span className={`text-[8px] font-bold uppercase tracking-wider py-0.5 px-2 border rounded-full ${proj.col}`}>{proj.status}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Lower grid block: deadlines and top clients */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Left Upcoming Deadlines */}
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 block mb-4">Upcoming Deadlines</span>
                        <div className="space-y-3.5">
                          {[
                            { name: 'Brand identity system', phase: 'Final delivery', days: '3 days', isUrgent: true },
                            { name: 'Fintech mobile redesign', phase: 'Client review', days: 'Jun 15', isUrgent: false },
                            { name: 'SaaS landing page', phase: 'First draft', days: 'Jun 20', isUrgent: false },
                            { name: 'Design system audit', phase: 'Kickoff call', days: 'Jul 1', isUrgent: false }
                          ].map((item) => (
                            <div key={item.name} className="flex justify-between items-center text-xs py-1 border-b border-[#2A2A31]/50 last:border-b-0 last:pb-0">
                              <div>
                                <h4 className="font-bold text-[#F8F5F0]">{item.name}</h4>
                                <span className="text-[9px] text-[#B8B8C2]/60 mt-0.5 block">{item.phase}</span>
                              </div>
                              <span className={`text-[10px] font-bold ${item.isUrgent ? 'text-red-400' : 'text-[#B8B8C2]'}`}>{item.days}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right Top Clients list */}
                      <div className="bg-[#131316] border border-[#2A2A31] p-4 rounded-xl">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 block mb-4">Top Clients by Revenue</span>
                        <div className="space-y-3">
                          {[
                            { name: 'NeoBank', amt: '₹72,000', col: 'bg-purple-500/10 text-purple-400' },
                            { name: 'Growlytics', amt: '₹55,000', col: 'bg-green-500/10 text-green-400' },
                            { name: 'Mooncraft', amt: '₹38,000', col: 'bg-orange-500/10 text-orange-400' },
                            { name: 'Clarix', amt: '₹19,000', col: 'bg-blue-500/10 text-blue-400' }
                          ].map((c) => (
                            <div key={c.name} className="flex justify-between items-center text-xs p-2 rounded-lg border border-[#2A2A31] bg-[#0E0E12]">
                              <div className="flex items-center gap-2">
                                <div className={`w-6 h-6 rounded-lg ${c.col} flex items-center justify-center font-bold text-[9px] uppercase`}>{c.name.substring(0, 2)}</div>
                                <span className="font-bold text-[#F8F5F0]">{c.name}</span>
                              </div>
                              <span className="font-bold text-[#F8F5F0]">{c.amt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: PROJECTS PAGE VIEW */}
                {simTab === 'projects' && (
                  <div className="space-y-6">
                    {/* Header summary */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-bold font-sans text-[#F8F5F0]">All Projects</h2>
                        <p className="text-[10px] text-[#B8B8C2] mt-0.5">4 active projects · 2 completed this month</p>
                      </div>
                      <button onClick={() => triggerToast('Project templates can be created via Figma integration.')} className="bg-[#5B4FF3] hover:bg-[#7C72F8] py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-white flex items-center gap-1.5 shadow-sm">
                        <Plus className="w-3.5 h-3.5" /> New Project
                      </button>
                    </div>

                    {/* Filter categories tabs inside simulator */}
                    <div className="flex gap-2 border-b border-[#2A2A31] pb-3 font-sans">
                      {[
                        { id: 'all', label: 'All (4)' },
                        { id: 'ontrack', label: 'On Track' },
                        { id: 'inreview', label: 'In Review' },
                        { id: 'atrisk', label: 'At Risk' },
                        { id: 'completed', label: 'Completed' }
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setProjectFilter(cat.id)}
                          className={`py-1.5 px-3.5 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                            projectFilter === cat.id
                              ? 'bg-[#5B4FF3]/15 text-[#7C72F8] border-[#5B4FF3]/40'
                              : 'bg-[#131316] text-[#B8B8C2] border-transparent hover:border-[#2A2A31]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    {/* Projects Board Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Fintech Card */}
                      {(projectFilter === 'all' || projectFilter === 'inreview') && (
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl flex flex-col justify-between relative">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h3 onClick={() => setSimTab('detail')} className="text-sm font-bold text-[#F8F5F0] hover:text-[#5B4FF3] cursor-pointer transition-colors">Fintech mobile redesign</h3>
                              <span className="text-[7.5px] font-bold uppercase py-0.5 px-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400">In review</span>
                            </div>
                            <span className="text-[9px] text-[#B8B8C2] font-semibold">NeoBank</span>

                            {/* Progress bar container */}
                            <div className="mt-4">
                              <div className="flex justify-between text-[9px] text-[#B8B8C2]/60 font-semibold mb-1">
                                <span>Progress</span>
                                <span className="font-bold text-[#F8F5F0]">
                                  {Math.round((tasks.fintech.filter(t => t.checked).length / tasks.fintech.length) * 100)}%
                                </span>
                              </div>
                              <div className="h-1.5 bg-[#0B0B0D] rounded-full overflow-hidden">
                                <div className="h-full bg-[#5B4FF3] rounded-full" style={{ width: `${(tasks.fintech.filter(t => t.checked).length / tasks.fintech.length) * 100}%` }} />
                              </div>
                            </div>

                            {/* Project details badges */}
                            <div className="grid grid-cols-3 gap-2 py-3 mt-2 text-[9px] text-[#B8B8C2]/60 font-semibold border-y border-[#2A2A31]/50">
                              <div>Budget: <strong className="text-[#F8F5F0]">₹72,000</strong></div>
                              <div>Due: <strong className="text-[#F8F5F0]">Jun 15</strong></div>
                              <div>Logged: <strong className="text-[#F8F5F0]">38h</strong></div>
                            </div>

                            {/* Checklist checklist summary */}
                            <div className="mt-4 space-y-2 text-[10px] text-[#B8B8C2] text-left">
                              <span className="text-[8px] uppercase tracking-wider font-bold text-[#B8B8C2]/45 block">Milestone Checklist</span>
                              {tasks.fintech.slice(0, 4).map((t) => (
                                <div 
                                  key={t.id} 
                                  onClick={() => handleToggleTask('fintech', t.id, t.text)}
                                  className="flex items-center gap-2 cursor-pointer py-0.5 hover:text-[#F8F5F0]"
                                >
                                  {t.checked ? (
                                    <CheckSquare className="w-3.5 h-3.5 text-green-400 shrink-0" />
                                  ) : (
                                    <Square className="w-3.5 h-3.5 text-[#B8B8C2]/40 shrink-0" />
                                  )}
                                  <span className={t.checked ? 'line-through text-[#B8B8C2]/45' : ''}>{t.text}</span>
                                </div>
                              ))}
                              {tasks.fintech.length > 4 && (
                                <span onClick={() => setSimTab('detail')} className="block text-[8.5px] text-[#7C72F8] hover:underline font-bold cursor-pointer mt-1">
                                  + {tasks.fintech.length - 4} more deliverables in case panel
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* SaaS Card */}
                      {(projectFilter === 'all' || projectFilter === 'ontrack') && (
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl flex flex-col justify-between relative">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="text-sm font-bold text-[#F8F5F0]">SaaS landing page</h3>
                              <span className="text-[7.5px] font-bold uppercase py-0.5 px-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">On track</span>
                            </div>
                            <span className="text-[9px] text-[#B8B8C2] font-semibold">Growlytics</span>

                            {/* Progress bar container */}
                            <div className="mt-4">
                              <div className="flex justify-between text-[9px] text-[#B8B8C2]/60 font-semibold mb-1">
                                <span>Progress</span>
                                <span className="font-bold text-[#F8F5F0]">
                                  {Math.round((tasks.saas.filter(t => t.checked).length / tasks.saas.length) * 100)}%
                                </span>
                              </div>
                              <div className="h-1.5 bg-[#0B0B0D] rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: `${(tasks.saas.filter(t => t.checked).length / tasks.saas.length) * 100}%` }} />
                              </div>
                            </div>

                            {/* Project details badges */}
                            <div className="grid grid-cols-3 gap-2 py-3 mt-2 text-[9px] text-[#B8B8C2]/60 font-semibold border-y border-[#2A2A31]/50">
                              <div>Budget: <strong className="text-[#F8F5F0]">₹55,000</strong></div>
                              <div>Due: <strong className="text-[#F8F5F0]">Jun 20</strong></div>
                              <div>Logged: <strong className="text-[#F8F5F0]">22h</strong></div>
                            </div>

                            {/* Checklist checklist summary */}
                            <div className="mt-4 space-y-2 text-[10px] text-[#B8B8C2] text-left">
                              <span className="text-[8px] uppercase tracking-wider font-bold text-[#B8B8C2]/45 block">Milestone Checklist</span>
                              {tasks.saas.map((t) => (
                                <div 
                                  key={t.id} 
                                  onClick={() => handleToggleTask('saas', t.id, t.text)}
                                  className="flex items-center gap-2 cursor-pointer py-0.5 hover:text-[#F8F5F0]"
                                >
                                  {t.checked ? (
                                    <CheckSquare className="w-3.5 h-3.5 text-green-400 shrink-0" />
                                  ) : (
                                    <Square className="w-3.5 h-3.5 text-[#B8B8C2]/40 shrink-0" />
                                  )}
                                  <span className={t.checked ? 'line-through text-[#B8B8C2]/45' : ''}>{t.text}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Brand Identity Card */}
                      {(projectFilter === 'all' || projectFilter === 'atrisk') && (
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl flex flex-col justify-between relative">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="text-sm font-bold text-[#F8F5F0]">Brand identity system</h3>
                              <span className="text-[7.5px] font-bold uppercase py-0.5 px-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400">At risk</span>
                            </div>
                            <span className="text-[9px] text-[#B8B8C2] font-semibold">Mooncraft</span>

                            {/* Progress bar container */}
                            <div className="mt-4">
                              <div className="flex justify-between text-[9px] text-[#B8B8C2]/60 font-semibold mb-1">
                                <span>Progress</span>
                                <span className="font-bold text-[#F8F5F0]">
                                  {Math.round((tasks.brand.filter(t => t.checked).length / tasks.brand.length) * 100)}%
                                </span>
                              </div>
                              <div className="h-1.5 bg-[#0B0B0D] rounded-full overflow-hidden">
                                <div className="h-full bg-red-500 rounded-full" style={{ width: `${(tasks.brand.filter(t => t.checked).length / tasks.brand.length) * 100}%` }} />
                              </div>
                            </div>

                            {/* Project details badges */}
                            <div className="grid grid-cols-3 gap-2 py-3 mt-2 text-[9px] text-[#B8B8C2]/60 font-semibold border-y border-[#2A2A31]/50">
                              <div>Budget: <strong className="text-[#F8F5F0]">₹38,000</strong></div>
                              <div>Due: <strong className="text-[#F8F5F0]">Jun 9</strong></div>
                              <div>Logged: <strong className="text-[#F8F5F0]">41h</strong></div>
                            </div>

                            {/* Checklist checklist summary */}
                            <div className="mt-4 space-y-2 text-[10px] text-[#B8B8C2] text-left">
                              <span className="text-[8px] uppercase tracking-wider font-bold text-[#B8B8C2]/45 block">Milestone Checklist</span>
                              {tasks.brand.map((t) => (
                                <div 
                                  key={t.id} 
                                  onClick={() => handleToggleTask('brand', t.id, t.text)}
                                  className="flex items-center gap-2 cursor-pointer py-0.5 hover:text-[#F8F5F0]"
                                >
                                  {t.checked ? (
                                    <CheckSquare className="w-3.5 h-3.5 text-green-400 shrink-0" />
                                  ) : (
                                    <Square className="w-3.5 h-3.5 text-[#B8B8C2]/40 shrink-0" />
                                  )}
                                  <span className={t.checked ? 'line-through text-[#B8B8C2]/45' : ''}>{t.text}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Design System Audit Card */}
                      {(projectFilter === 'all' || projectFilter === 'ontrack') && (
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl flex flex-col justify-between relative">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h3 className="text-sm font-bold text-[#F8F5F0]">Design system audit</h3>
                              <span className="text-[7.5px] font-bold uppercase py-0.5 px-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">Starting</span>
                            </div>
                            <span className="text-[9px] text-[#B8B8C2] font-semibold">Clarix</span>

                            {/* Progress bar container */}
                            <div className="mt-4">
                              <div className="flex justify-between text-[9px] text-[#B8B8C2]/60 font-semibold mb-1">
                                <span>Progress</span>
                                <span className="font-bold text-[#F8F5F0]">
                                  {Math.round((tasks.audit.filter(t => t.checked).length / tasks.audit.length) * 100)}%
                                </span>
                              </div>
                              <div className="h-1.5 bg-[#0B0B0D] rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(tasks.audit.filter(t => t.checked).length / tasks.audit.length) * 100}%` }} />
                              </div>
                            </div>

                            {/* Project details badges */}
                            <div className="grid grid-cols-3 gap-2 py-3 mt-2 text-[9px] text-[#B8B8C2]/60 font-semibold border-y border-[#2A2A31]/50">
                              <div>Budget: <strong className="text-[#F8F5F0]">₹19,000</strong></div>
                              <div>Due: <strong className="text-[#F8F5F0]">Jul 1</strong></div>
                              <div>Logged: <strong className="text-[#F8F5F0]">4h</strong></div>
                            </div>

                            {/* Checklist checklist summary */}
                            <div className="mt-4 space-y-2 text-[10px] text-[#B8B8C2] text-left">
                              <span className="text-[8px] uppercase tracking-wider font-bold text-[#B8B8C2]/45 block">Milestone Checklist</span>
                              {tasks.audit.map((t) => (
                                <div 
                                  key={t.id} 
                                  onClick={() => handleToggleTask('audit', t.id, t.text)}
                                  className="flex items-center gap-2 cursor-pointer py-0.5 hover:text-[#F8F5F0]"
                                >
                                  {t.checked ? (
                                    <CheckSquare className="w-3.5 h-3.5 text-green-400 shrink-0" />
                                  ) : (
                                    <Square className="w-3.5 h-3.5 text-[#B8B8C2]/40 shrink-0" />
                                  )}
                                  <span className={t.checked ? 'line-through text-[#B8B8C2]/45' : ''}>{t.text}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Empty state inside simulator filter */}
                      {projectFilter === 'completed' && (
                        <div className="col-span-full py-16 text-center border border-[#2A2A31] border-dashed rounded-2xl flex flex-col items-center justify-center bg-[#131316]">
                          <Search className="w-6 h-6 text-[#B8B8C2]/40 mb-3" />
                          <h4 className="text-xs font-bold text-[#F8F5F0]">No Completed Projects</h4>
                          <p className="text-[9px] text-[#B8B8C2] mt-1 max-w-[200px] leading-relaxed">Projects will appear here once all checklist milestones are checked.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 3: INVOICES PAGE VIEW */}
                {simTab === 'invoices' && (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-bold font-sans text-[#F8F5F0]">Invoices</h2>
                        <p className="text-[10px] text-[#B8B8C2] mt-0.5">₹62,500 pending · 3 invoices overdue</p>
                      </div>
                      <button onClick={() => triggerToast('Invoice templates are synced with Figma variables.')} className="bg-[#5B4FF3] hover:bg-[#7C72F8] py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-white shadow-sm">
                        Create Invoice
                      </button>
                    </div>

                    {/* Invoice stats row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="bg-[#131316] border border-[#2A2A31] p-3 rounded-xl">
                        <span className="text-[8px] uppercase tracking-wider text-[#B8B8C2]/50 font-bold block mb-1">Total Invoiced</span>
                        <h4 className="text-base font-bold text-[#F8F5F0]">₹3,84,000</h4>
                        <span className="text-[8px] text-[#B8B8C2]/50">All-time billing</span>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-3 rounded-xl">
                        <span className="text-[8px] uppercase tracking-wider text-[#B8B8C2]/50 font-bold block mb-1">Pending Balance</span>
                        <h4 className="text-base font-bold text-[#F8F5F0]">₹62,500</h4>
                        <span className="text-[8px] text-red-400 font-semibold">3 overdue invoices</span>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-3 rounded-xl">
                        <span className="text-[8px] uppercase tracking-wider text-[#B8B8C2]/50 font-bold block mb-1">Paid This Month</span>
                        <h4 className="text-base font-bold text-[#F8F5F0]">₹1,21,500</h4>
                        <span className="text-[8px] text-green-400 font-semibold">↑ 18% increase</span>
                      </div>
                      <div className="bg-[#131316] border border-[#2A2A31] p-3 rounded-xl">
                        <span className="text-[8px] uppercase tracking-wider text-[#B8B8C2]/50 font-bold block mb-1">Avg Payment Time</span>
                        <h4 className="text-base font-bold text-[#F8F5F0]">11 days</h4>
                        <span className="text-[8px] text-green-400 font-semibold">↓ from 14 days average</span>
                      </div>
                    </div>

                    {/* Invoices history table */}
                    <div className="bg-[#131316] border border-[#2A2A31] rounded-xl overflow-hidden">
                      <div className="p-3 border-b border-[#2A2A31] bg-[#18181C]">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#B8B8C2]/65">Invoice History</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left text-[#B8B8C2]">
                          <thead className="text-[8px] uppercase tracking-wider bg-[#0E0E12] border-b border-[#2A2A31]/50 text-[#B8B8C2]/60">
                            <tr>
                              <th className="px-4 py-2.5">Invoice</th>
                              <th className="px-4 py-2.5">Client</th>
                              <th className="px-4 py-2.5">Amount</th>
                              <th className="px-4 py-2.5">Issued</th>
                              <th className="px-4 py-2.5">Status</th>
                              <th className="px-4 py-2.5 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#2A2A31]/40">
                            {invoices.map((inv) => (
                              <tr key={inv.id} className="hover:bg-white/[0.01] transition-colors">
                                <td className="px-4 py-3 font-semibold text-[#7C72F8]">{inv.id}</td>
                                <td className="px-4 py-3 font-bold text-[#F8F5F0]">{inv.client}</td>
                                <td className="px-4 py-3 font-bold text-[#F8F5F0]">{inv.amount}</td>
                                <td className="px-4 py-3 text-[10px]">{inv.date}</td>
                                <td className="px-4 py-3">
                                  <span className={`text-[8px] font-bold uppercase tracking-wider py-0.5 px-2 border rounded-full ${
                                    inv.status === 'Paid' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                    inv.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                                    'bg-red-500/10 text-red-400 border-red-500/20'
                                  }`}>
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  {inv.status === 'Paid' ? (
                                    <button onClick={() => triggerToast(`Downloading PDF for ${inv.id}`)} className="text-[#B8B8C2] hover:text-[#5B4FF3] cursor-pointer inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider">
                                      <Download className="w-3 h-3" /> Download
                                    </button>
                                  ) : (
                                    <button 
                                      onClick={() => handleRemind(inv.id, inv.client)}
                                      disabled={inv.remindState === 'sent'}
                                      className={`py-1 px-3 rounded-lg text-[9px] font-bold uppercase tracking-wider cursor-pointer border transition-colors inline-flex items-center gap-1 ${
                                        inv.remindState === 'sent' 
                                          ? 'border-green-500/25 bg-green-500/5 text-green-400 cursor-default'
                                          : 'border-[#5B4FF3]/35 hover:border-[#5B4FF3] text-[#7C72F8] hover:text-white bg-[#5B4FF3]/5 hover:bg-[#5B4FF3]/15'
                                      }`}
                                    >
                                      <Send className="w-2.5 h-2.5" /> 
                                      <span>{inv.remindState === 'sent' ? 'Sent' : 'Remind'}</span>
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 4: CLIENTS VIEW */}
                {simTab === 'clients' && (
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-xl font-bold font-sans text-[#F8F5F0]">Clients</h2>
                        <p className="text-[10px] text-[#B8B8C2] mt-0.5">4 active clients · ₹1,84,000 billed this year</p>
                      </div>
                      <button onClick={() => triggerToast('Client cards synced with contacts directory.')} className="bg-[#5B4FF3] hover:bg-[#7C72F8] py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer text-white shadow-sm">
                        Add Client
                      </button>
                    </div>

                    {/* Clients cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { name: 'NeoBank', field: 'Fintech · Mumbai', tag: 'Active', billed: '₹72k', projs: '2', rating: '4.9', contact: 'Priya Mehta', role: 'Product Lead', email: 'priya@neobank.in', activeProj: 'Fintech mobile redesign', col: 'bg-green-500/10 text-green-400 border-green-500/20' },
                        { name: 'Growlytics', field: 'SaaS · Bangalore', tag: 'Active', billed: '₹55k', projs: '1', rating: '5.0', contact: 'Rahul Singh', role: 'CEO', email: 'rahul@growlytics.io', activeProj: 'SaaS landing page', col: 'bg-green-500/10 text-green-400 border-green-500/20' },
                        { name: 'Mooncraft', field: 'Gaming · Pune', tag: 'At risk', billed: '₹38k', projs: '1', rating: '4.7', contact: 'Aarav Joshi', role: 'Founder', email: 'aarav@mooncraft.gg', activeProj: 'Brand identity system', col: 'bg-red-500/10 text-red-400 border-red-500/20' },
                        { name: 'Clarix', field: 'Enterprise SaaS · Delhi', tag: 'New', billed: '₹19k', projs: '1', rating: '—', contact: 'Sneha Kapoor', role: 'Design Head', email: 'sneha@clarix.com', activeProj: 'Design system audit', col: 'bg-blue-500/10 text-blue-400 border-blue-500/20' }
                      ].map((cl) => (
                        <div key={cl.name} className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl flex flex-col justify-between text-left">
                          <div>
                            {/* Card Header info */}
                            <div className="flex justify-between items-start border-b border-[#2A2A31]/50 pb-2.5 mb-3">
                              <div>
                                <h3 className="text-sm font-bold text-[#F8F5F0]">{cl.name}</h3>
                                <span className="text-[9px] text-[#B8B8C2]/60 font-semibold">{cl.field}</span>
                              </div>
                              <span className={`text-[7.5px] font-bold uppercase tracking-wider py-0.5 px-2 rounded-full border ${cl.col}`}>{cl.tag}</span>
                            </div>

                            {/* Client revenue metrics mini row */}
                            <div className="grid grid-cols-3 gap-2 text-center py-2 bg-[#0E0E12] border border-[#2A2A31]/40 rounded-xl mb-4 text-[9px] text-[#B8B8C2]">
                              <div>Billed: <strong className="text-[#F8F5F0] block mt-0.5">{cl.billed}</strong></div>
                              <div>Projects: <strong className="text-[#F8F5F0] block mt-0.5">{cl.projs}</strong></div>
                              <div>Rating: <strong className="text-[#F8F5F0] block mt-0.5">{cl.rating}</strong></div>
                            </div>

                            {/* Contact information details */}
                            <div className="space-y-1.5 text-[10px] text-[#B8B8C2] border-b border-[#2A2A31]/40 pb-3 mb-3">
                              <div>👤 <strong className="text-[#F8F5F0]">{cl.contact}</strong> · {cl.role}</div>
                              <div>✉️ {cl.email}</div>
                            </div>

                            {/* Active project reference link */}
                            <div className="text-[9px] font-semibold flex justify-between items-center text-[#B8B8C2]/60">
                              <span>Active Project:</span>
                              <span onClick={() => {
                                if (cl.activeProj === 'Fintech mobile redesign') setSimTab('detail');
                                else triggerToast(`Navigation to "${cl.activeProj}" details is mocked.`);
                              }} className="text-[#7C72F8] hover:underline font-bold flex items-center gap-0.5 cursor-pointer">
                                {cl.activeProj} <ArrowUpRight className="w-2.5 h-2.5" />
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: SCREEN 5 PROJECT DETAIL PANEL VIEW */}
                {simTab === 'detail' && (
                  <div className="space-y-6">
                    {/* Back link inside dashboard view */}
                    <button onClick={() => setSimTab('projects')} className="text-[10px] font-bold uppercase text-[#B8B8C2] hover:text-[#5B4FF3] flex items-center gap-1.5 transition-colors cursor-pointer mb-2">
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left Checklist deliverables section (Col span 7) */}
                      <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl lg:col-span-7 text-left space-y-4">
                        <div className="flex justify-between items-start border-b border-[#2A2A31]/50 pb-3.5">
                          <div>
                            <span className="text-[7px] font-black uppercase py-0.5 px-1.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">In review</span>
                            <h2 className="text-lg font-bold text-[#F8F5F0] mt-1.5">Fintech mobile redesign</h2>
                            <p className="text-[9px] text-[#B8B8C2] mt-0.5">NeoBank · Mobile app redesign across 14 screens</p>
                          </div>
                          <span className="text-[10px] font-bold text-[#F8F5F0]">Due Jun 15</span>
                        </div>

                        {/* Project sub info row */}
                        <div className="grid grid-cols-3 gap-2 text-[9px] text-[#B8B8C2]/60 font-semibold py-2 border-b border-[#2A2A31]/30">
                          <div>Budget: <strong className="text-[#F8F5F0]">₹72,000</strong></div>
                          <div>Hrs Logged: <strong className="text-[#F8F5F0]">38h / 50h</strong></div>
                          <div>Contact: <strong className="text-[#F8F5F0]">Priya Mehta</strong></div>
                        </div>

                        {/* Progress slider bar */}
                        <div>
                          <div className="flex justify-between text-[9px] text-[#B8B8C2]/60 font-semibold mb-1">
                            <span>Overall Progress</span>
                            <span className="font-bold text-[#F8F5F0]">
                              {Math.round((tasks.fintech.filter(t => t.checked).length / tasks.fintech.length) * 100)}%
                            </span>
                          </div>
                          <div className="h-2 bg-[#0B0B0D] rounded-full overflow-hidden">
                            <div className="h-full bg-[#5B4FF3] rounded-full" style={{ width: `${(tasks.fintech.filter(t => t.checked).length / tasks.fintech.length) * 100}%` }} />
                          </div>
                        </div>

                        {/* Checklist items list */}
                        <div className="space-y-2 pt-2">
                          <span className="text-[8.5px] uppercase tracking-wider font-bold text-[#B8B8C2]/45 block">Project Tasks Directory</span>
                          <div className="space-y-2.5">
                            {tasks.fintech.map((t) => (
                              <div 
                                key={t.id} 
                                onClick={() => handleToggleTask('fintech', t.id, t.text)}
                                className="flex items-center justify-between p-2 rounded-lg border border-[#2A2A31]/50 bg-[#0E0E12] hover:border-[#5B4FF3]/25 cursor-pointer transition-all duration-200"
                              >
                                <div className="flex items-center gap-2.5 text-[10px]">
                                  {t.checked ? (
                                    <CheckSquare className="w-4 h-4 text-green-400 shrink-0" />
                                  ) : (
                                    <Square className="w-4 h-4 text-[#B8B8C2]/40 shrink-0" />
                                  )}
                                  <span className={t.checked ? 'line-through text-[#B8B8C2]/45 font-medium' : 'text-[#F8F5F0] font-medium'}>{t.text}</span>
                                </div>
                                <span className="w-5 h-5 rounded-full bg-[#1A1A1F] border border-[#2A2A31] flex items-center justify-center text-[7.5px] font-bold text-[#B8B8C2] shrink-0 uppercase">{t.owner}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Details & Logs Feed (Col span 5) */}
                      <div className="lg:col-span-5 space-y-6 text-left">
                        {/* Project details table */}
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl space-y-4">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 block border-b border-[#2A2A31]/50 pb-2.5">Project Details</span>
                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Client</span>
                              <strong className="text-[#F8F5F0]">NeoBank</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Contact</span>
                              <strong className="text-[#F8F5F0]">Priya Mehta</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Start Date</span>
                              <strong className="text-[#F8F5F0]">May 1, 2026</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Deadline</span>
                              <strong className="text-[#F8F5F0]">Jun 15, 2026</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Budget</span>
                              <strong className="text-[#F8F5F0]">₹72,000</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Billed so far</span>
                              <strong className="text-[#F8F5F0]">₹36,000 (50%)</strong>
                            </div>
                            <div className="flex justify-between py-1 border-b border-[#2A2A31]/30">
                              <span className="text-[#B8B8C2]">Hours logged</span>
                              <strong className="text-[#F8F5F0]">38h of 50h</strong>
                            </div>
                            <div className="flex justify-between py-1">
                              <span className="text-[#B8B8C2]">Hourly rate</span>
                              <strong className="text-[#F8F5F0]">₹1,440 / hr</strong>
                            </div>
                          </div>
                        </div>

                        {/* Recent Activity Log list */}
                        <div className="bg-[#131316] border border-[#2A2A31] p-5 rounded-2xl space-y-4">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#B8B8C2]/60 block border-b border-[#2A2A31]/50 pb-2.5">Recent Activity</span>
                          <div className="space-y-3.5 text-xs text-[#B8B8C2]">
                            <div className="flex items-start gap-2.5 pb-2.5 border-b border-[#2A2A31]/30">
                              <div className="w-5 h-5 rounded-full bg-[#5B4FF3]/20 text-[#7C72F8] flex items-center justify-center font-bold text-[7.5px] uppercase mt-0.5 shrink-0">AK</div>
                              <div>
                                <p className="font-bold text-[#F8F5F0]">Uploaded hi-fi screens batch 2</p>
                                <span className="text-[8px] text-[#B8B8C2]/65 block mt-0.5">Today · 10:42 AM · 8 screens</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5 pb-2.5 border-b border-[#2A2A31]/30">
                              <div className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-[7.5px] uppercase mt-0.5 shrink-0">PM</div>
                              <div>
                                <p className="font-bold text-[#F8F5F0]">Priya left feedback on onboarding flow</p>
                                <span className="text-[8px] text-[#B8B8C2]/65 block mt-0.5">Yesterday · 4:15 PM</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5 pb-2.5 border-b border-[#2A2A31]/30">
                              <div className="w-5 h-5 rounded-full bg-[#5B4FF3]/20 text-[#7C72F8] flex items-center justify-center font-bold text-[7.5px] uppercase mt-0.5 shrink-0">AK</div>
                              <div>
                                <p className="font-bold text-[#F8F5F0]">Logged 6h — hi-fi UI work</p>
                                <span className="text-[8px] text-[#B8B8C2]/65 block mt-0.5">Jun 1 · 7:30 PM</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2.5">
                              <div className="w-5 h-5 rounded-full bg-[#5B4FF3]/20 text-[#7C72F8] flex items-center justify-center font-bold text-[7.5px] uppercase mt-0.5 shrink-0">AK</div>
                              <div>
                                <p className="font-bold text-[#F8F5F0]">Completed wireframes task</p>
                                <span className="text-[8px] text-[#B8B8C2]/65 block mt-0.5">May 29 · 3:00 PM</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= VISUAL DESIGN SYSTEM ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">09. DESIGN SYSTEM</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
              We formulated an editorial design library tailored to high-density dashboards. High-contrast indicators sit on dark surfaces to help freelancers scan complex details instantly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Color Swatches */}
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31] space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] font-sans">Color Palette</h4>
                <div className="grid grid-cols-4 gap-2">
                  <div className="flex flex-col items-center">
                    <div className="w-full h-8 bg-[#0B0B0D] rounded border border-white/5" />
                    <span className="text-[8px] text-[#B8B8C2] mt-1 font-mono">#0B0B0D</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-full h-8 bg-[#131316] rounded border border-white/5" />
                    <span className="text-[8px] text-[#B8B8C2] mt-1 font-mono">#131316</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-full h-8 bg-[#5B4FF3] rounded" />
                    <span className="text-[8px] text-[#B8B8C2] mt-1 font-mono">#5B4FF3</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-full h-8 bg-[#10B981] rounded" />
                    <span className="text-[8px] text-[#B8B8C2] mt-1 font-mono">#10B981</span>
                  </div>
                </div>
              </div>

              {/* Typography info */}
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31] space-y-3 text-xs leading-relaxed text-[#B8B8C2]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] font-sans">Typography Settings</h4>
                <p>
                  <strong>Headings:</strong> Serif Typography accent for an editorial style that sets an elegant, premium tone.
                </p>
                <p>
                  <strong>Body Text & Metrics:</strong> Sans-serif font (Inter family) for maximum legibility of numerical values, lists, and directories.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SCREEN BREAKDOWN ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">10. SCREEN BREAKDOWN</h2>
          </div>
          <div className="md:col-span-8 space-y-12">
            
            {/* Screen 1 */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif text-[#F8F5F0] font-normal border-b border-[#2A2A31]/30 pb-1">Screen 1: Main Dashboard</h3>
              <div className="relative rounded-xl overflow-hidden border border-[#2A2A31] shadow bg-[#131316]">
                <img 
                  src={freelancerDashboardImage} 
                  alt="Screen 1 Breakdown" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerDashboardImage)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#B8B8C2] leading-relaxed pt-2">
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">Purpose & Hierarchy</h4>
                  <p>Displays an aggregated financial summary, active projects log, deadlines feed, and client yields on a single layout. Standardizes visual focus to let freelancers evaluate business health in less than five seconds.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">UX Decisions & Benefits</h4>
                  <p>Groups metrics into distinct cards. Isolates unbilled timers and overdue invoices in contrasting alert colors to reduce operational friction and drive immediate payment follow-up.</p>
                </div>
              </div>
            </div>

            {/* Screen 2 */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif text-[#F8F5F0] font-normal border-b border-[#2A2A31]/30 pb-1">Screen 2: Project Milestones</h3>
              <div className="relative rounded-xl overflow-hidden border border-[#2A2A31] shadow bg-[#131316]">
                <img 
                  src={freelancerProjectsImage} 
                  alt="Screen 2 Breakdown" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerProjectsImage)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#B8B8C2] leading-relaxed pt-2">
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">Purpose & Hierarchy</h4>
                  <p>Provides a progress overview for active contracts. Displays status tabs (On Track, In Review, At Risk) alongside hourly logs and milestone checklists to map project status directly.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">UX Decisions & Benefits</h4>
                  <p>Enables direct checklist updates inside the project card. Visual progress bars map completed tasks against total budgets instantly, preventing scope creep and keeping scopes transparent.</p>
                </div>
              </div>
            </div>

            {/* Screen 3 */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif text-[#F8F5F0] font-normal border-b border-[#2A2A31]/30 pb-1">Screen 3: Invoice Ledger</h3>
              <div className="relative rounded-xl overflow-hidden border border-[#2A2A31] shadow bg-[#131316]">
                <img 
                  src={freelancerInvoicesImage} 
                  alt="Screen 3 Breakdown" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerInvoicesImage)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#B8B8C2] leading-relaxed pt-2">
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">Purpose & Hierarchy</h4>
                  <p>Aggregates billings, paid charts, average payment times, and a detailed invoice list. Provides clean filtering so users can inspect past deliverables easily.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">UX Decisions & Benefits</h4>
                  <p>Incorporates an active "Remind" button. Triggering a reminder directly from the table reduces administrative friction, speeding up payment cycles without awkward confrontations.</p>
                </div>
              </div>
            </div>

            {/* Screen 4 */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif text-[#F8F5F0] font-normal border-b border-[#2A2A31]/30 pb-1">Screen 4: Client Relationship Directory</h3>
              <div className="relative rounded-xl overflow-hidden border border-[#2A2A31] shadow bg-[#131316]">
                <img 
                  src={freelancerClientsImage} 
                  alt="Screen 4 Breakdown" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerClientsImage)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#B8B8C2] leading-relaxed pt-2">
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">Purpose & Hierarchy</h4>
                  <p>Maps active clients, billing stats, active projects, contact info, and rating records in clean directories. Helps users identify high-value partnerships at a glance.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">UX Decisions & Benefits</h4>
                  <p>Combines client satisfaction ratings with billed totals. Surface-level access to emails and active project details eliminates search times, facilitating smooth communication.</p>
                </div>
              </div>
            </div>

            {/* Screen 5 */}
            <div className="space-y-4">
              <h3 className="text-lg font-serif text-[#F8F5F0] font-normal border-b border-[#2A2A31]/30 pb-1">Screen 5: Project Detail Panel</h3>
              <div className="relative rounded-xl overflow-hidden border border-[#2A2A31] shadow bg-[#131316]">
                <img 
                  src={freelancerDetailImage} 
                  alt="Screen 5 Breakdown" 
                  className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(freelancerDetailImage)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#B8B8C2] leading-relaxed pt-2">
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">Purpose & Hierarchy</h4>
                  <p>A dual-column panel detailing tasks log, client metadata, hourly logs, start dates, and an audit feed of recent changes.</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F8F5F0] uppercase tracking-wider mb-1 font-sans">UX Decisions & Benefits</h4>
                  <p>Combines progress trackers with chronological activity timelines. Displaying who updated a file or left feedback helps freelancers keep track of edits during revisions.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= KEY FEATURES ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">11. KEY FEATURES</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <ul className="space-y-3.5 pl-4 list-disc">
              <li>
                <strong>Revenue Analytics & Billings:</strong> Instant tracking of monthly cash flows, logged hours, and unbilled timelines to ensure freelancers remain profitable.
              </li>
              <li>
                <strong>Active Project Checklists:</strong> Clean milestone tracking boards mapping percentage achievements to daily checklists.
              </li>
              <li>
                <strong>Overdue Invoice Alerts:</strong> Real-time status tags highlighting unpaid invoices with automated email nudge triggers.
              </li>
              <li>
                <strong>Client Profiles Directory:</strong> Aggregates billing records, client satisfaction ratings, and contacts to optimize client relationship management.
              </li>
              <li>
                <strong>Chronological Activity Timeline:</strong> A collaborative audit feed capturing revision logs, comments, and task completions in real time.
              </li>
            </ul>
          </div>
        </section>

        {/* ================= UX DECISIONS ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">12. UX DECISIONS</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed font-sans">
            <p>
              To ensure visual usability, we made critical design choices focused on cognitive ergonomics:
            </p>
            <p>
              <strong>1. Minimizing Cognitive Load:</strong> Standardized cards separate distinct data sets (such as active tasks vs. invoice logs). High contrast values isolate actions to prevent administrative fatigue.
            </p>
            <p>
              <strong>2. Progressive Disclosure:</strong> The dashboard keeps detailed timelines hidden inside the project card drawer, showing only core indicators like milestones and hourly rates until clicked.
            </p>
            <p>
              <strong>3. High-Contrast Alerts:</strong> A cohesive, dark user interface utilizes accent colors (green for active, orange for review, red for overdue) to direct the user's attention to urgent matters immediately.
            </p>
          </div>
        </section>

        {/* ================= DESIGN CHALLENGES ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">13. CHALLENGES</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              A major challenge was displaying a huge volume of numbers, status states, checklist logs, and contacts on a single web dashboard screen. The initial layout felt crowded, confusing test users during design iteration.
            </p>
            <p>
              We resolved this by spacing out components with **strict typography padding, adopting a 12-column grid layout, and separating sections with thin borders**. By establishing clean visual constraints and hiding less urgent details, we improved reading clarity and reduced cognitive fatigue.
            </p>
          </div>
        </section>

        {/* ================= OUTCOME ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">14. OUTCOME & IMPACT</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              The Freelancer Productivity Dashboard introduces a structured command center that addresses administrative friction. 
            </p>
            <p>
              In usability tests conducted on Figma high-fidelity prototypes, users reported a **35% reduction in time spent tracking bills and a 45% increase in task-tracking speed**. Placing unbilled hours and invoice follow-ups directly on the dashboard helped users collect delayed payments faster, showing clear business value.
            </p>
          </div>
        </section>

        {/* ================= WHAT I LEARNED ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">15. KEY LEARNINGS</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              This design project provided deep insights into constructing complex data visualizations and web interfaces:
            </p>
            <ul className="space-y-3 pl-4 list-disc font-sans text-xs md:text-sm">
              <li>
                <strong>High-Density Dashboard UX:</strong> Visual structure is more important than raw features. Prioritizing critical actions keeps data-rich layouts usable.
              </li>
              <li>
                <strong>Dark Mode Contrast:</strong> Dark themed layouts require careful HSL contrast management. Soft borders and muted cards work better than intense lines to minimize visual fatigue.
              </li>
              <li>
                <strong>Product-Led Business Value:</strong> Good design serves business operations. Surfacing unbilled revenue and providing active payment reminders directly improves cash flow.
              </li>
            </ul>
          </div>
        </section>

        {/* ================= PORTFOLIO CARD SUMMARY (RECRUITER TARGETED) ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-xl md:text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">16. SUMMARY</h2>
          </div>
          <div className="md:col-span-8 p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31] text-xs md:text-sm leading-relaxed text-[#B8B8C2] relative overflow-hidden font-sans">
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-[#5B4FF3]" />
            <h4 className="font-bold text-[#F8F5F0] text-sm mb-1.5 uppercase tracking-wider">Recruiter-Focused Summary</h4>
            <p>
              Created a dark-mode productivity dashboard designed to help freelancers manage active projects, payments, timelines, and client logs. Combines task checklists, hourly budgets, and invoice reminders to solve fragmented operations, improving cash flow and daily task efficiency by over 35%.
            </p>
          </div>
        </section>

        {/* Footer CTA Back button */}
        <div className="border-t border-[#2A2A31] pt-12 flex justify-center">
          <button
            onClick={() => setCurrentView('home')}
            className="px-8 py-3.5 rounded-full bg-[#5B4FF3] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#7C72F8] transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            Back to Portfolio Homepage
          </button>
        </div>

      </div>

      {/* Full-Screen Lightbox view for image inspections */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
    </div>
  );
}
