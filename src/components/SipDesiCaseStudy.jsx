import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, User, Clock, CheckCircle, AlertTriangle, 
  Droplet, Sun, CloudRain, Snowflake, ChevronRight, Award, Copy,
  Check, Eye, X, BarChart3, Bell, Compass, Home, Plus, Search, Settings, Trash2, Edit2
} from 'lucide-react';
import sipDesiMockup from '../assets/sip_desi_mockup.png';

export default function SipDesiCaseStudy({ setCurrentView }) {
  const [copiedColor, setCopiedColor] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  
  // ================= SIMULATOR STATE SETUP =================
  const [simScreen, setSimScreen] = useState('home'); // 'onboarding' | 'home' | 'log' | 'history' | 'today_log' | 'reminder'
  const [userName, setUserName] = useState('Sakshi');
  const [userCity, setUserCity] = useState('Pune');
  const [isOnboarded, setIsOnboarded] = useState(true);

  // Base goal in ml (default is 2000 ml = 2.0L as in mockup)
  const [dailyGoalMl, setDailyGoalMl] = useState(2000); 

  // Today's drink logs list. Sums up to 1800 ml (1.8L) by default to match "1.8L drunk, 69%" when adjusted.
  const [todayLogs, setTodayLogs] = useState([
    { id: 1, name: 'Chaas', volume: 180, time: '1:15 PM', emoji: '🥛', counted: 'counted' },
    { id: 2, name: 'Nimbu Pani', volume: 100, time: '1:15 PM', emoji: '🍋', counted: 'counted' },
    { id: 3, name: 'Water', volume: 250, time: '1:15 PM', emoji: '💧', counted: 'counted' },
    { id: 4, name: 'Chai', volume: 60, time: '9:00 AM', emoji: '☕', counted: 'partial', subtext: 'Caffeine reduces hydration value' },
    { id: 5, name: 'Water', volume: 1000, time: '7:15 AM', emoji: '💧', counted: 'counted' },
    { id: 6, name: 'Coconut Water', volume: 210, time: '12:10 PM', emoji: '🥥', counted: 'counted' }
  ]);

  // Earlier logs (for today's log scroll view)
  const [earlierLogs, setEarlierLogs] = useState([
    { id: 7, name: 'Coconut Water', volume: 240, time: 'Yesterday 3PM', emoji: '🥥' },
    { id: 8, name: 'Jaljeera', volume: 220, time: 'Yesterday 1PM', emoji: '🌿' }
  ]);

  // Reminders Settings
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [reminderTimes, setReminderTimes] = useState([
    { label: 'Morning', time: '8:00 AM', icon: '☀️' },
    { label: 'Afternoon', time: '1:00 PM', icon: '🌤️' },
    { label: 'Evening', time: '7:00 PM', icon: '🌙' }
  ]);
  const [reminderStyle, setReminderStyle] = useState('smart'); // 'smart' | 'simple'

  // Log a Drink Catalog View State
  const [selectedCatalogDrink, setSelectedCatalogDrink] = useState('Chaas');
  const [selectedVolumeOption, setSelectedVolumeOption] = useState(200); // 150 | 200 | 500
  const [searchQuery, setSearchQuery] = useState('');
  const [simToast, setSimToast] = useState(null);

  // Drink catalog items
  const catalogBeverages = [
    { name: 'Chaas', defaultVol: 180, emoji: '🥛', desc: 'Cooling buttermilk' },
    { name: 'Nimbu Pani', defaultVol: 200, emoji: '🍋', desc: 'Tangy lemonade' },
    { name: 'Coconut Water', defaultVol: 220, emoji: '🥥', desc: 'Fresh electrolytes' },
    { name: 'Chai', defaultVol: 60, emoji: '☕', desc: 'Spiced hot tea' },
    { name: 'Water', defaultVol: 250, emoji: '💧', desc: 'Pure hydration' },
    { name: 'Lassi', defaultVol: 160, emoji: '🥛', desc: 'Creamy yogurt blend' },
    { name: 'Jaljeera', defaultVol: 220, emoji: '🌿', desc: 'Tangy cumin coolant' },
    { name: 'Green Tea', defaultVol: 150, emoji: '🍵', desc: 'Antioxidant infusion' },
    { name: 'Aam Panna', defaultVol: 180, emoji: '🥭', desc: 'Raw mango nectar' }
  ];

  // Weather aware dynamic goal adjustment
  // Pune dry summer adds 600ml automatically (e.g. 2000ml base + 600ml = 2600ml total goal).
  // This makes 1.8L drunk exactly equal to 69% progress, matching the user's home screen mockup!
  const weatherAdjustment = (userCity.toLowerCase() === 'nagpur' || userCity.toLowerCase() === 'pune') ? 600 : 0;
  const computedGoal = dailyGoalMl + weatherAdjustment;
  const totalIntake = todayLogs.reduce((sum, item) => sum + item.volume, 0);
  const computedProgressPercent = Math.min(Math.round((totalIntake / computedGoal) * 100), 100);

  const showToast = (message) => {
    setSimToast(message);
    setTimeout(() => setSimToast(null), 3000);
  };

  const handleQuickLog = (name, volume, emoji) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const isCaffeine = name.toLowerCase() === 'chai' || name.toLowerCase() === 'coffee';
    const newLog = {
      id: Date.now(),
      name,
      volume,
      time: timeStr,
      emoji,
      counted: isCaffeine ? 'partial' : 'counted',
      subtext: isCaffeine ? 'Caffeine reduces hydration value' : undefined
    };
    setTodayLogs(prev => [newLog, ...prev]);
    showToast(`Logged ${volume}ml of ${name}! ${emoji}`);
  };

  const handleDeleteLog = (id, name, volume) => {
    setTodayLogs(prev => prev.filter(item => item.id !== id));
    showToast(`Removed ${volume}ml log of ${name}`);
  };

  const handleAddCatalogDrink = () => {
    const matched = catalogBeverages.find(b => b.name === selectedCatalogDrink);
    if (!matched) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const isCaffeine = matched.name.toLowerCase() === 'chai' || matched.name.toLowerCase() === 'coffee';
    const newLog = {
      id: Date.now(),
      name: matched.name,
      volume: selectedVolumeOption,
      time: timeStr,
      emoji: matched.emoji,
      counted: isCaffeine ? 'partial' : 'counted',
      subtext: isCaffeine ? 'Caffeine reduces hydration value' : undefined
    };
    setTodayLogs(prev => [newLog, ...prev]);
    showToast(`Logged ${selectedVolumeOption}ml of ${matched.name}! ${matched.emoji}`);
    setSimScreen('home'); // Return to Home screen to see update
  };

  const resetTracker = () => {
    setTodayLogs([]);
    setDailyGoalMl(2000);
    showToast("Simulator tracker reset!");
  };

  const copyToClipboard = (text, name) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(name);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F8F5F0] pt-24 pb-20 font-sans selection:bg-[#D97706]/35 selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-[#D97706]/3 rounded-full blur-[130px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-[#F4C27A]/2 rounded-full blur-[120px] pointer-events-none -z-10" />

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
            {/* Project Title & Metadata */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20 text-[10px] font-bold tracking-widest uppercase">
                UX/UI Design Case Study
              </span>
              <h1 className="text-5xl sm:text-6xl font-heading font-normal leading-tight text-[#F8F5F0]">
                SIP DESI
              </h1>
              <p className="text-xl md:text-2xl font-serif text-[#F4C27A] italic font-light">
                "Stay hydrated the desi way."
              </p>
              <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
                Sip Desi is a culturally-focused hydration tracking application designed specifically for Indian users. Traditional hydration apps only track pure water intake and fail to reflect local drinking habits, leaving popular local beverages unaccounted for in daily hydration targets.
              </p>

              {/* Project Stats Banner */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2A2A31]">
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1">Role</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">UX/UI Designer</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1">Tools</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">Figma, FigJam</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-[#B8B8C2]/60 font-bold mb-1">Duration</h4>
                  <p className="text-sm font-semibold text-[#F8F5F0]">2 Weeks</p>
                </div>
              </div>
            </div>

            {/* Hero Mockup Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative group max-w-md w-full rounded-3xl overflow-hidden border border-[#2A2A31] shadow-[0_15px_50px_-10px_rgba(0,0,0,0.6)]">
                <img 
                  src={sipDesiMockup} 
                  alt="Sip Desi App Mockup Preview" 
                  className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
                  onClick={() => setSelectedImage(sipDesiMockup)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/50 via-transparent to-transparent pointer-events-none" />
                <button 
                  onClick={() => setSelectedImage(sipDesiMockup)}
                  className="absolute bottom-4 right-4 p-3 rounded-full bg-[#1A1A1F]/80 backdrop-blur-md text-[#F4C27A] border border-[#2A2A31] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OVERVIEW ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">01. OVERVIEW</h2>
          </div>
          <div className="md:col-span-8 space-y-4 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            <p>
              In India, hydration is not just about drinking water. From hot tea in the morning to refreshing glasses of Chaas, Nimbu Pani, and Jaljeera throughout the hot afternoons, traditional beverages form a massive part of a person's daily fluid intake. 
            </p>
            <p>
              However, mainstream hydration tracking applications ignore these drinks or classify them poorly, frustrating local users. <strong>Sip Desi</strong> addresses this gap by offering a personalized, weather-sensitive tracking app configured for regional lifestyles, beverage hydration indices, and seasonal weather patterns.
            </p>
          </div>
        </section>

        {/* ================= PROBLEM STATEMENT ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">02. THE PROBLEM</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-red-500/20 text-[#B8B8C2] text-sm md:text-base leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-red-500" />
              <h3 className="text-[#F8F5F0] font-semibold mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                Problem Statement
              </h3>
              <p>
                Most hydration apps track only pure water and ignore traditional beverages, which fails to reflect local habits. Furthermore, these apps set static hydration goals regardless of whether a user is experiencing Nagpur's extreme 45°C dry summer heat or a rainy monsoon day, resulting in inaccurate tracking and poor user retention.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4C27A] mb-2">Unrecognized Intake</h4>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Users consume 3-4 glasses of traditional coolers (Chaas, Lassi, Coconut water) daily, yet apps count this as "zero" hydration or warn them about sugar without logging fluid absorption.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#131316] border border-[#2A2A31]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F4C27A] mb-2">Static Targets</h4>
                <p className="text-xs text-[#B8B8C2] leading-relaxed">
                  Indian climates fluctuate heavily. Nagpur experiences temperatures above 45°C in summer. A fixed 2-liter goal is either dangerously low in summer or bloating in monsoon/winter.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RESEARCH INSIGHTS ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">03. RESEARCH</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
              We conducted remote user surveys and interviews with 24 active smartphone users in India (aged 18-35) to understand hydration patterns. Key takeaways:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#1A1A1F] border border-[#2A2A31]">
                <div className="w-8 h-8 rounded-full bg-[#D97706]/10 text-[#D97706] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">85%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0]">Traditional Drink Preference</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Participants reported drinking buttermilk, lemonade, or coconut water instead of pure cold water during hot summer afternoons.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#1A1A1F] border border-[#2A2A31]">
                <div className="w-8 h-8 rounded-full bg-[#D97706]/10 text-[#D97706] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">92%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0]">App Abandonment</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Users abandon current trackers because typing custom beverage specs is cumbersome, or notifications feel robotic and spammy.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#1A1A1F] border border-[#2A2A31]">
                <div className="w-8 h-8 rounded-full bg-[#D97706]/10 text-[#D97706] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">70%</div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F8F5F0]">Weather Correlation</h4>
                  <p className="text-xs text-[#B8B8C2] mt-1">Hydration needs double on dry, hot days compared to high-humidity monsoon days. Users actively want their goals to reflect the local day's temperature.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= USER PERSONA ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">04. USER PERSONA</h2>
          </div>
          <div className="md:col-span-8">
            <div className="p-6 md:p-8 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] relative overflow-hidden">
              {/* Gold gradient accent blob */}
              <div className="absolute -right-16 -top-16 w-36 h-36 bg-[#D97706]/10 rounded-full blur-2xl" />

              <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                <div className="w-20 h-20 rounded-full border border-[#D97706]/35 flex items-center justify-center text-3xl font-heading text-[#D97706] bg-[#131316]">
                  AS
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-2xl font-serif text-[#F8F5F0] font-normal">Aditya Sharma</h3>
                  <p className="text-xs text-[#F4C27A] uppercase tracking-wider font-semibold">28, IT Consultant • Nagpur, India</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#B8B8C2] leading-relaxed border-t border-[#2A2A31]/50 pt-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0]">Bio & Behavior</h4>
                  <p>Aditya works long shifts at a local software office. The office is air-conditioned, but commute and local Nagpur heat are extreme. He frequently forgets to drink water but regularly drinks 2 cups of Chai and a glass of refreshing cold buttermilk (Chaas) in the afternoon.</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0]">Core Goals</h4>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" /> Track all liquid intake easily</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" /> Receive context-aware hydration goals</li>
                    <li className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" /> Keep warnings clean and motivating</li>
                  </ul>
                </div>
                <div className="space-y-3 sm:col-span-2 border-t border-[#2A2A31]/50 pt-4 mt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0]">Pain Points</h4>
                  <p className="italic">"When I log a large glass of Lassi, my current app warns me about calorie overages but does not count the fluid towards my hydration target. On summer days when it is 44 degrees outside, the app still tells me my goal is 2 liters, which makes no sense."</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INTERACTIVE WORKOUT (CORE LIVE WIDGETS) ================= */}
        <section id="interactive-simulator-section" className="mb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 text-left border-t border-[#2A2A31] pt-16">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">05. INTERACTIVE DEMO</h2>
              <p className="text-xs text-[#B8B8C2] mt-3 leading-relaxed">
                Click through the bottom tabs of the simulated mobile phone to experience all key screens from the <strong>Sip Desi</strong> app mockup. You can log beverages, clear logs, adjust details, and explore the complete responsive layout.
              </p>

              {/* Quick Jump Panel for Recruiters */}
              <div className="mt-8 space-y-3">
                <span className="block text-[10px] uppercase tracking-wider text-[#F4C27A] font-bold">
                  Quick View Selector:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'onboarding', label: '1. Onboarding' },
                    { id: 'home', label: '2. Home Dashboard' },
                    { id: 'log', label: '3. Log Preset' },
                    { id: 'history', label: '4. Progress Week' },
                    { id: 'today_log', label: '5. Detailed Logs' },
                    { id: 'reminder', label: '6. Nudge Settings' }
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        if (s.id === 'onboarding') setIsOnboarded(false);
                        else setIsOnboarded(true);
                        setSimScreen(s.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl border text-[10px] font-semibold transition-all cursor-pointer ${
                        (s.id === 'onboarding' && !isOnboarded) || (s.id === simScreen && isOnboarded)
                          ? 'border-[#B93E13] bg-[#B93E13]/10 text-[#F8F5F0]'
                          : 'border-white/5 bg-[#131316] text-[#B8B8C2] hover:border-white/10'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-[#2A2A31]/50 space-y-2">
              <div className="flex justify-between items-center text-xs text-[#B8B8C2]">
                <span>Status: <strong className="text-green-400">Live Simulation</strong></span>
                <button
                  onClick={resetTracker}
                  className="text-[10px] text-[#B8B8C2] hover:text-red-400 underline cursor-pointer"
                >
                  Clear Logs
                </button>
              </div>
              <p className="text-[10px] text-[#B8B8C2]/50 italic">
                *The base goal is 2.0L. When Nagpur is selected as the city, the weather-aware algorithm automatically increases the target by 600ml due to 39°C weather.
              </p>
            </div>
          </div>
          
          {/* Simulated Mobile Phone */}
          <div className="lg:col-span-7 flex justify-center items-center">
            <div className="relative w-full max-w-[305px] h-[590px] bg-[#FCF6F0] rounded-[44px] border-[10px] border-[#2A2A31] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col font-sans select-none text-[#4A3525]">
              
              {/* Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-[#2A2A31] rounded-b-2xl z-30" />

              {/* Status Bar */}
              <div className="h-6 bg-[#FCF6F0] flex justify-between items-center px-6 text-[8px] font-bold text-[#A38E7E] pt-1 z-20">
                <span>1:12 PM</span>
                <div className="flex items-center gap-1.5">
                  <span>Nagpur 39°C ☀️</span>
                  <span className="text-[7px]">📶 🔋 85%</span>
                </div>
              </div>

              {/* Floating Toast Notification inside the phone */}
              <AnimatePresence>
                {simToast && (
                  <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -50, opacity: 0 }}
                    className="absolute top-8 left-3 right-3 bg-[#B93E13] text-white p-2.5 rounded-xl shadow-lg text-[9px] font-bold text-center z-40 flex items-center justify-center gap-1 border border-white/10"
                  >
                    <span>✓</span>
                    <span>{simToast}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Screen Content Area */}
              <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col px-4 pt-2 pb-4">
                
                {/* 1. ONBOARDING SCREEN */}
                {(!isOnboarded || simScreen === 'onboarding') && (
                  <div className="flex-1 flex flex-col justify-between items-center py-6 text-center">
                    {/* Progress dots */}
                    <div className="flex gap-1.5 mt-2">
                      <span className="w-2.5 h-1.5 rounded-full bg-[#B93E13]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EADDCF]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EADDCF]" />
                    </div>

                    {/* Onboarding Visual Card */}
                    <div className="my-4">
                      <div className="w-32 h-32 rounded-full bg-[#F5E8DC] mx-auto flex items-center justify-center shadow-inner relative">
                        {/* Leaf & Lemon SVG matching the high-fidelity mockup */}
                        <svg className="w-24 h-24 drop-shadow-md" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Lemon shadow/glow */}
                          <ellipse cx="50" cy="58" rx="22" ry="15" fill="#B93E13" opacity="0.12" />
                          
                          {/* Lemon main body */}
                          <path 
                            d="M32 54 C32 40, 48 30, 66 38 C75 42, 78 52, 70 66 C62 76, 45 74, 35 68 C31 64, 32 58, 32 54 Z" 
                            fill="url(#lemonGradient)" 
                            stroke="#D69E2E" 
                            strokeWidth="1.2"
                          />
                          
                          {/* Lemon tip left */}
                          <path d="M32 54 Q30 54, 31 56 Q33 55, 32 54 Z" fill="#D69E2E" />
                          
                          {/* Lemon tip right */}
                          <path d="M70 66 Q71 67, 72 65 Q70 64, 70 66 Z" fill="#D69E2E" />

                          {/* Leaf stem */}
                          <path d="M47 36 Q49 26, 44 20" stroke="#4A3525" strokeWidth="2.2" strokeLinecap="round" />

                          {/* Leaf body */}
                          <path 
                            d="M44 20 C29 20, 32 32, 48 33 Q56 25, 44 20 Z" 
                            fill="url(#leafGradient)" 
                            stroke="#22543D" 
                            strokeWidth="0.8"
                          />
                          
                          {/* Leaf vein */}
                          <path d="M44 20 Q40 26, 48 33" stroke="#1C3D27" strokeWidth="0.6" />

                          <defs>
                            {/* Lemon Gradient */}
                            <linearGradient id="lemonGradient" x1="32" y1="38" x2="70" y2="68" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#FFE066" />
                              <stop offset="50%" stopColor="#F5D033" />
                              <stop offset="100%" stopColor="#D69E2E" />
                            </linearGradient>
                            {/* Leaf Gradient */}
                            <linearGradient id="leafGradient" x1="35" y1="20" x2="48" y2="33" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#48BB78" />
                              <stop offset="60%" stopColor="#2F855A" />
                              <stop offset="100%" stopColor="#1C5235" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>

                    {/* Copy Details */}
                    <div>
                      <h3 className="text-base font-bold text-[#4A3525] leading-tight">
                        Made for how India drinks
                      </h3>
                      <p className="text-[10px] text-[#A38E7E] mt-1">
                        Track chaas, nimbu pani & more
                      </p>
                    </div>

                    {/* Form Fields */}
                    <div className="w-full space-y-2 mt-4 px-2">
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="your name"
                        className="w-full bg-white border border-[#EADDCF] focus:border-[#B93E13] focus:ring-0 rounded-full py-1.5 text-center text-xs text-[#4A3525] outline-none font-medium placeholder:text-[#A38E7E]/50"
                      />
                      <input
                        type="text"
                        value={userCity}
                        onChange={(e) => setUserCity(e.target.value)}
                        placeholder="your city"
                        className="w-full bg-white border border-[#EADDCF] focus:border-[#B93E13] focus:ring-0 rounded-full py-1.5 text-center text-xs text-[#4A3525] outline-none font-medium placeholder:text-[#A38E7E]/50"
                      />
                    </div>

                    {/* CTA button */}
                    <div className="w-full px-2 mt-4">
                      <button
                        onClick={() => {
                          if (userName.trim() && userCity.trim()) {
                            setIsOnboarded(true);
                            setSimScreen('home');
                            showToast(`Welcome ${userName} from ${userCity}!`);
                          } else {
                            showToast("Please enter name and city");
                          }
                        }}
                        className="w-full py-2 bg-[#B93E13] hover:bg-[#9A300E] text-white text-xs font-bold rounded-full shadow-md transition-all cursor-pointer"
                      >
                        Let's go 🍋
                      </button>
                      <span className="block text-[8px] text-[#A38E7E] mt-2 font-medium">
                        City used for weather goals
                      </span>
                    </div>
                  </div>
                )}

                {/* ONBOARDED APPS - MAIN CORE VIEWS */}
                {isOnboarded && simScreen === 'home' && (
                  <div className="flex-1 flex flex-col space-y-3">
                    {/* Welcome Header */}
                    <div className="text-left flex justify-between items-start mt-1">
                      <div>
                        <h3 className="text-sm font-bold text-[#4A3525] tracking-tight">
                          Good Morning , {userName} ☀️
                        </h3>
                        <p className="text-[8px] text-[#A38E7E] font-semibold mt-0.5">
                          {userCity} - 39°C today 🌡️
                        </p>
                      </div>
                    </div>

                    {/* Progress Dial Dial */}
                    <div className="bg-white p-3 rounded-2xl border border-[#EADDCF]/40 shadow-sm flex flex-col items-center relative overflow-hidden">
                      
                      {/* SVG circle */}
                      <div className="relative w-28 h-28 flex items-center justify-center mt-1">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="56"
                            cy="56"
                            r="46"
                            className="stroke-[#F5E8DC]"
                            strokeWidth="6"
                            fill="transparent"
                          />
                          <motion.circle
                            cx="56"
                            cy="56"
                            r="46"
                            className="stroke-[#B93E13]"
                            strokeWidth="6"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 46}
                            strokeDashoffset={2 * Math.PI * 46 * (1 - computedProgressPercent / 100)}
                            strokeLinecap="round"
                            transition={{ duration: 0.5 }}
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-lg font-bold text-[#4A3525] tracking-tighter leading-none">
                            {(totalIntake / 1000).toFixed(1)}L
                          </span>
                          <span className="text-[7px] text-[#A38E7E] font-bold uppercase mt-1">
                            {(computedGoal / 1000).toFixed(1)}L goal
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Log Row */}
                    <div className="space-y-1.5">
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => handleQuickLog('Chaas', 180, '🥛')}
                          className="bg-[#FCF6F0]/25 hover:bg-[#F5E8DC]/45 border border-[#EADDCF]/60 p-2 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span className="text-base">🥛</span>
                          <span className="text-[8px] font-bold text-[#B93E13]">Chaas</span>
                        </button>
                        <button
                          onClick={() => handleQuickLog('Nimbu Pani', 100, '🍋')}
                          className="bg-[#FCF6F0]/25 hover:bg-[#F5E8DC]/45 border border-[#EADDCF]/60 p-2 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span className="text-base">🍋</span>
                          <span className="text-[8px] font-bold text-[#B93E13]">Nimbu Pani</span>
                        </button>
                        <button
                          onClick={() => handleQuickLog('Water', 250, '💧')}
                          className="bg-[#FCF6F0]/25 hover:bg-[#F5E8DC]/45 border border-[#EADDCF]/60 p-2 rounded-xl flex flex-col items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <span className="text-base">💧</span>
                          <span className="text-[8px] font-bold text-[#B93E13]">Water</span>
                        </button>
                      </div>
                    </div>

                    {/* Pune Nudge Tip */}
                    <div className="bg-[#F5E8DC] p-2 rounded-xl border border-[#EADDCF]/50 flex items-center gap-2">
                      <span className="text-xs">🌡️</span>
                      <p className="text-[8px] text-[#4A3525] font-bold leading-normal">
                        It's hot today — drink an extra 400ml 🌡️
                      </p>
                    </div>

                    {/* Today's Log Card list */}
                    <div className="bg-white p-2.5 rounded-xl border border-[#EADDCF]/40 flex-1 min-h-[100px] flex flex-col">
                      <div className="flex justify-between items-center border-b border-[#FCF6F0] pb-1.5 mb-1.5">
                        <span className="text-[9px] font-bold text-[#4A3525]">Today's Log</span>
                        <button
                          onClick={() => setSimScreen('today_log')}
                          className="text-[8px] text-[#B93E13] font-bold uppercase cursor-pointer"
                        >
                          View All
                        </button>
                      </div>
                      <div className="space-y-1 overflow-y-auto max-h-[85px] no-scrollbar">
                        {todayLogs.slice(0, 3).map((item) => (
                          <div key={item.id} className="flex justify-between items-center text-[9px] py-1 border-b border-[#FCF6F0] last:border-b-0">
                            <div className="flex items-center gap-1.5">
                              <span>{item.emoji}</span>
                              <span className="font-bold">{item.name}</span>
                              <span className="text-[7px] text-[#A38E7E]">{item.time}</span>
                            </div>
                            <span className="font-bold text-[#B93E13]">{item.volume}ml</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. LOG A DRINK CATALOG */}
                {isOnboarded && simScreen === 'log' && (
                  <div className="flex-1 flex flex-col space-y-2.5">
                    <div>
                      <h3 className="text-xs font-bold text-[#4A3525]">Log a Drink</h3>
                      <p className="text-[8px] text-[#A38E7E] font-medium">What did you drink?</p>
                    </div>

                    {/* Search Field */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search drinks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-[#EADDCF] rounded-full py-1 pl-7 pr-3 text-[9px] text-[#4A3525] outline-none"
                      />
                      <Search className="w-3 h-3 text-[#A38E7E] absolute left-2.5 top-1/2 -translate-y-1/2" />
                    </div>

                    {/* Chips categories */}
                    <div className="flex gap-1 overflow-x-auto no-scrollbar">
                      <span className="px-2 py-0.5 rounded-full bg-[#B93E13] text-white text-[7px] font-bold shrink-0">All</span>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#A38E7E] text-[7px] font-bold shrink-0 border border-[#EADDCF]">Traditional</span>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#A38E7E] text-[7px] font-bold shrink-0 border border-[#EADDCF]">Healthy</span>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#A38E7E] text-[7px] font-bold shrink-0 border border-[#EADDCF]">Hot drinks</span>
                    </div>

                    {/* 3x3 Grid of drinks */}
                    <div className="grid grid-cols-3 gap-1.5 py-1">
                      {catalogBeverages
                        .filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((bev) => (
                          <button
                            key={bev.name}
                            onClick={() => {
                              setSelectedCatalogDrink(bev.name);
                              setSelectedVolumeOption(bev.defaultVol);
                            }}
                            className={`p-1.5 rounded-xl border text-center transition-all flex flex-col justify-between h-[64px] cursor-pointer ${
                              selectedCatalogDrink === bev.name
                                ? 'border-[#B93E13] bg-[#F5E8DC]'
                                : 'border-[#EADDCF]/40 bg-white hover:border-[#EADDCF]'
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center w-full space-y-1 py-1">
                              <span className="text-xl leading-none">{bev.emoji}</span>
                              <h4 className="text-[8px] font-bold text-[#B93E13] leading-none">{bev.name}</h4>
                              <span className="text-[7px] text-[#A38E7E] font-bold">{bev.defaultVol}ml</span>
                            </div>
                          </button>
                        ))}
                    </div>

                    {/* Volume Selector */}
                    <div className="space-y-1">
                      <div className="grid grid-cols-3 gap-1.5">
                        {[150, 200, 500].map((v) => (
                          <button
                            key={v}
                            onClick={() => setSelectedVolumeOption(v)}
                            className={`py-1 rounded-lg border text-[8px] font-bold cursor-pointer transition-colors ${
                              selectedVolumeOption === v
                                ? 'bg-[#B93E13] text-white border-[#B93E13]'
                                : 'bg-[#FCF6F0] text-[#4A3525] border-[#EADDCF]/75'
                            }`}
                          >
                            {v}ml
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Add to log button */}
                    <button
                      onClick={handleAddCatalogDrink}
                      className="w-full py-2 bg-[#B93E13] hover:bg-[#9A300E] text-white text-[10px] font-bold rounded-xl mt-1.5 transition-colors cursor-pointer shadow-sm"
                    >
                      Add to log ✓
                    </button>
                  </div>
                )}

                {/* 4. WEEKLY PROGRESS */}
                {isOnboarded && simScreen === 'history' && (
                  <div className="flex-1 flex flex-col space-y-3">
                    <div>
                      <h3 className="text-xs font-bold text-[#4A3525]">Your Progress</h3>
                      <p className="text-[8px] text-[#A38E7E] font-medium">This week</p>
                    </div>

                    {/* Orange stats header card */}
                    <div className="bg-[#B93E13] text-white p-3 rounded-2xl shadow-sm text-left flex justify-between items-center">
                      <div>
                        <h4 className="text-lg font-black leading-none">5 of 7 days</h4>
                        <p className="text-[7px] opacity-80 font-bold mt-1 uppercase tracking-wider">goal reached this week</p>
                      </div>
                      <span className="text-[8px] font-bold">🔥 3 day streak</span>
                    </div>

                    {/* Bar Chart Container */}
                    <div className="bg-white p-2.5 rounded-2xl border border-[#EADDCF]/40 flex flex-col relative">
                      {/* 2.6L goal dashed indicator */}
                      <div className="absolute top-[12px] left-2 right-2 border-t border-dashed border-[#EADDCF] flex justify-end">
                        <span className="text-[6px] text-[#A38E7E] font-bold bg-white px-1 -mt-1.5">2.6L goal</span>
                      </div>
                      
                      <div className="flex justify-between items-end h-[70px] px-2 py-1 mt-2">
                        {[
                          { day: 'M', height: 'h-[75%]', color: 'bg-[#B93E13]' },
                          { day: 'T', height: 'h-[55%]', color: 'bg-[#B93E13]' },
                          { day: 'W', height: 'h-[40%]', color: 'bg-[#F4C27A]' },
                          { day: 'T', height: 'h-[85%]', color: 'bg-[#B93E13]' },
                          { day: 'F', height: 'h-[25%]', color: 'bg-[#EADDCF]' },
                          { day: 'S', height: `h-[${computedProgressPercent}%]`, color: 'bg-[#B93E13]' },
                          { day: 'S', height: 'h-[70%]', color: 'bg-[#B93E13]' }
                        ].map((bar, idx) => (
                          <div key={idx} className="flex flex-col items-center gap-1.5 w-4 h-full justify-end">
                            <div className={`w-3 rounded-t-lg transition-all duration-500 ${bar.height} ${bar.color}`} />
                            <span className="text-[7px] font-bold text-[#A38E7E]">{bar.day}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Insight badge */}
                    <div className="bg-[#F5E8DC] p-2 rounded-xl text-center border border-[#EADDCF]/50">
                      <p className="text-[8px] font-bold text-[#4A3525]">
                        Best hydration via <span className="text-[#B93E13] font-bold">chaas 🥛</span>
                      </p>
                    </div>

                    {/* Stats details */}
                    <div className="grid grid-cols-2 gap-2 text-left font-sans text-[8px]">
                      <div className="bg-white p-2.5 rounded-xl border border-[#EADDCF]/40">
                        <span className="text-[#A38E7E] block leading-none font-bold mb-1">🏆 Best day</span>
                        <strong className="text-[#4A3525]">Thursday • 3.1L</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-[#EADDCF]/40">
                        <span className="text-[#A38E7E] block leading-none font-bold mb-1">📉 Needs work</span>
                        <strong className="text-[#4A3525]">Friday • 0.8L</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. TODAY'S LOG LIST DETAIL */}
                {isOnboarded && simScreen === 'today_log' && (
                  <div className="flex-1 flex flex-col space-y-2.5">
                    {/* Header with back */}
                    <div className="flex justify-between items-center border-b border-[#EADDCF]/35 pb-1">
                      <div>
                        <h3 className="text-xs font-bold text-[#4A3525]">Today’s Log</h3>
                        <p className="text-[7px] text-[#A38E7E] font-semibold">Saturday, 28 March</p>
                      </div>
                      <button
                        onClick={() => setSimScreen('home')}
                        className="p-1 rounded-full hover:bg-[#F5E8DC] text-[#B93E13] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Goal Card details */}
                    <div className="bg-[#B93E13] text-white p-3 rounded-2xl flex justify-between items-center text-left">
                      <div>
                        <h4 className="text-sm font-bold">{(totalIntake / 1000).toFixed(1)}L drunk</h4>
                        <p className="text-[7px] opacity-85 mt-0.5">
                          {(Math.max(0, computedGoal - totalIntake) / 1000).toFixed(1)}L remaining
                        </p>
                      </div>
                      <span className="text-lg font-black">{computedProgressPercent}%</span>
                    </div>

                    {/* Log list */}
                    <div className="space-y-1.5 flex-1 max-h-[170px] overflow-y-auto no-scrollbar pr-1">
                      <span className="block text-[8px] font-bold text-[#A38E7E] uppercase tracking-wider">Drinks logged today</span>
                      {todayLogs.map((item) => (
                        <div key={item.id} className="bg-white p-2 rounded-xl border border-[#EADDCF]/30 flex justify-between items-center text-[9px] shadow-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">{item.emoji}</span>
                            <div>
                              <p className="font-bold text-[#4A3525] leading-tight">{item.name}</p>
                              <p className="text-[7px] text-[#A38E7E]">{item.time} • <span className={`${item.counted === 'partial' ? 'text-amber-800' : 'text-green-800'} font-bold`}>{item.counted === 'partial' ? 'partial' : 'counted'} ✓</span></p>
                              {item.subtext && <p className="text-[6.5px] text-[#B93E13] font-bold italic -mt-0.5">{item.subtext}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[#4A3525]">{item.volume}ml</span>
                            <button
                              onClick={() => handleDeleteLog(item.id, item.name, item.volume)}
                              className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Earlier this week */}
                      <span className="block text-[8px] font-bold text-[#A38E7E] uppercase tracking-wider pt-2">Earlier this week</span>
                      {earlierLogs.map((item) => (
                        <div key={item.id} className="bg-white/60 p-2 rounded-xl border border-[#EADDCF]/35 flex justify-between items-center text-[9px] opacity-75">
                          <div className="flex items-center gap-2">
                            <span>{item.emoji}</span>
                            <div>
                              <p className="font-bold text-[#4A3525] leading-tight">{item.name}</p>
                              <p className="text-[7px] text-[#A38E7E]">{item.time}</p>
                            </div>
                          </div>
                          <span className="font-bold text-[#A38E7E]">{item.volume}ml</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. REMINDERS SETTINGS */}
                {isOnboarded && simScreen === 'reminder' && (
                  <div className="flex-1 flex flex-col space-y-3">
                    <div>
                      <h3 className="text-xs font-bold text-[#4A3525]">Reminders</h3>
                      <p className="text-[8px] text-[#A38E7E] font-medium">Stay on track with smart nudges</p>
                    </div>

                    {/* Enable card with Toggle */}
                    <div className="bg-white p-2.5 rounded-xl border border-[#EADDCF]/40 flex justify-between items-center">
                      <div className="text-left">
                        <h4 className="text-[9px] font-bold text-[#4A3525] leading-tight">Enable reminders</h4>
                        <p className="text-[7px] text-[#A38E7E] mt-0.5">Get nudged when you fall behind</p>
                      </div>
                      
                      {/* Toggle button */}
                      <button
                        onClick={() => setRemindersEnabled(prev => !prev)}
                        className={`w-7 h-4 rounded-full p-0.5 transition-colors duration-300 cursor-pointer ${
                          remindersEnabled ? 'bg-[#B93E13]' : 'bg-[#EADDCF]'
                        }`}
                      >
                        <div className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
                          remindersEnabled ? 'translate-x-3' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                    {/* Reminder times slots */}
                    <div className="space-y-1.5">
                      <span className="block text-[8px] font-bold text-[#A38E7E] uppercase tracking-wider">Reminder times</span>
                      <div className="space-y-1 text-[8px] font-medium">
                        {reminderTimes.map((r) => (
                          <div key={r.label} className="bg-white px-2.5 py-1.5 rounded-lg border border-[#EADDCF]/35 flex justify-between items-center text-[#4A3525]">
                            <div className="flex items-center gap-1.5">
                              <span>{r.icon}</span>
                              <div className="text-left leading-tight">
                                <span className="font-bold block text-[8px]">{r.label}</span>
                                <span className="text-[6.5px] text-[#A38E7E]">Daily</span>
                              </div>
                            </div>
                            <span className="font-bold text-[#B93E13]">{r.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Weather smart nudge banner */}
                    <div className="bg-[#F5E8DC] p-2.5 rounded-xl border border-[#EADDCF]/60 text-left text-[#4A3525] leading-snug">
                      <p className="text-[8px] text-[#A38E7E] font-bold uppercase tracking-wider">Preview</p>
                      <p className="text-[8.5px] font-bold leading-normal mt-0.5">
                        It's 1pm and 37°C in Pune — time for some nimbu pani! 🍋
                      </p>
                      <p className="text-[6.5px] text-[#A38E7E] font-semibold mt-1">Sip Desi • now</p>
                    </div>

                    {/* Reminder style select */}
                    <div className="space-y-1">
                      <span className="block text-[8px] font-bold text-[#A38E7E] uppercase tracking-wider">Reminder style</span>
                      <div className="grid grid-cols-2 gap-2 text-[7px] font-bold">
                        <button
                          onClick={() => setReminderStyle('smart')}
                          className={`p-2 rounded-xl border cursor-pointer text-left leading-normal flex flex-col justify-between ${
                            reminderStyle === 'smart'
                              ? 'border-[#B93E13] bg-[#F5E8DC] text-[#B93E13]'
                              : 'border-[#EADDCF]/75 bg-white text-[#A38E7E]'
                          }`}
                        >
                          <span className="text-[9px]">🌶️ Smart nudge</span>
                          <span className="text-[6.5px] opacity-75 font-semibold mt-1">Weather + drink aware</span>
                        </button>
                        <button
                          onClick={() => setReminderStyle('simple')}
                          className={`p-2 rounded-xl border cursor-pointer text-left leading-normal flex flex-col justify-between ${
                            reminderStyle === 'simple'
                              ? 'border-[#B93E13] bg-[#F5E8DC] text-[#B93E13]'
                              : 'border-[#EADDCF]/75 bg-white text-[#A38E7E]'
                          }`}
                        >
                          <span className="text-[9px]">🔔 Simple ping</span>
                          <span className="text-[6.5px] opacity-75 font-semibold mt-1">Basic notification</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Bottom Navigation Bar */}
              {isOnboarded && (
                <div className="h-[48px] bg-white border-t border-[#EADDCF]/50 flex justify-around items-center px-2 pb-1.5 z-20">
                  <button
                    onClick={() => { setSimScreen('home'); }}
                    className={`flex flex-col items-center justify-center shrink-0 cursor-pointer ${
                      simScreen === 'home' || simScreen === 'today_log' ? 'text-[#B93E13]' : 'text-[#A38E7E]'
                    }`}
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span className="text-[7px] font-bold mt-0.5">Home</span>
                  </button>
                  <button
                    onClick={() => { setSimScreen('log'); }}
                    className={`flex flex-col items-center justify-center shrink-0 cursor-pointer ${
                      simScreen === 'log' ? 'text-[#B93E13]' : 'text-[#A38E7E]'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="text-[7px] font-bold mt-0.5">Log</span>
                  </button>
                  <button
                    onClick={() => { setSimScreen('history'); }}
                    className={`flex flex-col items-center justify-center shrink-0 cursor-pointer ${
                      simScreen === 'history' ? 'text-[#B93E13]' : 'text-[#A38E7E]'
                    }`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span className="text-[7px] font-bold mt-0.5">History</span>
                  </button>
                  <button
                    onClick={() => { setSimScreen('reminder'); }}
                    className={`flex flex-col items-center justify-center shrink-0 cursor-pointer ${
                      simScreen === 'reminder' ? 'text-[#B93E13]' : 'text-[#A38E7E]'
                    }`}
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span className="text-[7px] font-bold mt-0.5">Setting</span>
                  </button>
                </div>
              )}

              {/* Screen Rounded Bezels Overlay / Home Bar spacer */}
              <div className="h-1 bg-[#2A2A31] w-20 mx-auto rounded-full mb-1 shrink-0 z-20" />
            </div>
          </div>
        </section>

        {/* ================= USER FLOW ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">06. USER FLOW</h2>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-sans text-center">
              {[
                { step: '1', title: 'Onboarding', desc: 'Input location & base demographics' },
                { step: '2', title: 'Dashboard', desc: 'Presents weather-based goals' },
                { step: '3', title: 'Log Drink', desc: 'Log with quick traditional drink tiles' },
                { step: '4', title: 'Track Progress', desc: 'View progress metrics & fluid weights' },
                { step: '5', title: 'Reminders', desc: 'Get climate-aware hydration hints' }
              ].map((flow, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#1A1A1F] border border-[#2A2A31] flex flex-col justify-between min-h-[145px] relative">
                  <div>
                    <span className="w-6 h-6 rounded-full bg-[#D97706]/10 border border-[#D97706]/20 flex items-center justify-center text-xs font-bold text-[#D97706] mx-auto mb-3">
                      {flow.step}
                    </span>
                    <h4 className="text-xs font-bold text-[#F8F5F0] tracking-wide mb-1.5">{flow.title}</h4>
                    <p className="text-[10px] text-[#B8B8C2] leading-relaxed">{flow.desc}</p>
                  </div>
                  
                  {/* Flow Arrow pointing right */}
                  {idx < 4 && (
                    <div className="hidden sm:block absolute right-[-8px] top-1/2 -translate-y-1/2 z-20">
                      <ChevronRight className="w-4 h-4 text-[#D97706]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WIREFRAMES & DESIGN SYSTEM ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">07. DESIGN SYSTEM</h2>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-[#B8B8C2] text-sm md:text-base leading-relaxed">
              For Sip Desi, we wanted a color palette that felt warmth-centric, clean, and representative of traditional Indian beverage colors like terracotta clay, rich spices, and natural elements.
            </p>

            {/* Colors Swatches Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] mb-3 font-sans">Brand Colors</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[10px]">
                {[
                  { name: 'Terracotta Orange', hex: '#B93E13', label: 'Primary Brand Accent' },
                  { name: 'Warm Cream', hex: '#FCF6F0', label: 'Base Light Canvas' },
                  { name: 'Soft Sand', hex: '#F5E8DC', label: 'Card Container bg' },
                  { name: 'Dark Cocoa', hex: '#4A3525', label: 'Primary Typography' }
                ].map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => copyToClipboard(color.hex, color.name)}
                    className="p-3 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31] text-left transition-all hover:border-white/10 flex flex-col gap-3 group relative cursor-pointer"
                  >
                    <div className="w-full h-12 rounded-xl border border-white/5 shadow-inner" style={{ backgroundColor: color.hex }} />
                    <div>
                      <h5 className="font-bold text-[#F8F5F0] truncate font-sans">{color.name}</h5>
                      <p className="text-[8px] text-[#B8B8C2]/50 truncate mt-0.5">{color.label}</p>
                      <div className="mt-2.5 flex items-center justify-between text-[#B8B8C2] text-[9px] border-t border-white/5 pt-2">
                        <span>{color.hex}</span>
                        {copiedColor === color.name ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Typography sample */}
            <div className="p-6 rounded-2xl bg-[#1A1A1F] border border-[#2A2A31] space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F8F5F0] font-sans border-b border-white/5 pb-2">Typography Pairings</h4>
              
              <div className="space-y-4 font-sans text-left">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#B8B8C2]/60 font-semibold block mb-1">Headings: Playfair Display</span>
                  <p className="text-xl sm:text-2xl font-serif text-[#F8F5F0]">Sip Desi: Authentic Indian Hydration App</p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-[#B8B8C2]/60 font-semibold block mb-1">Body Text: Inter / Custom Sans</span>
                  <p className="text-xs sm:text-sm text-[#B8B8C2] leading-relaxed">
                    A clean, readable typeface supporting technical tracking interfaces, logging numerical targets, daily alerts, and descriptive insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FINAL SCREENS GALLERY ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">08. CONCEPT SCREENS</h2>
            <p className="text-xs text-[#B8B8C2] mt-3 leading-relaxed">
              These concept views demonstrate key screen states of the Sip Desi application. Designed using the light-themed warm clay aesthetic, they focus on maximum density, readability in bright daylight, and culturally relevant presets.
            </p>
          </div>
          
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 font-sans">
              
              {/* Screen 1: Dashboard */}
              <div className="p-4 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
                <div className="flex justify-between items-center text-[10px] mb-4">
                  <div className="flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-[#B93E13]" />
                    <span className="font-bold">Home Dashboard</span>
                  </div>
                  <span className="text-[9px] text-[#B8B8C2]/50 font-mono">Screen 1</span>
                </div>

                {/* Mini Mockup layout - Light clay cream styling */}
                <div className="bg-[#FCF6F0] p-4 rounded-xl border border-[#EADDCF] flex-1 flex flex-col justify-between space-y-4 text-[#4A3525]">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="text-[8px] font-bold text-[#A38E7E] tracking-wider">WEATHER TARGET</h5>
                      <h4 className="text-[11px] font-bold">Nagpur • 39°C today</h4>
                    </div>
                    <span className="text-sm">☀️</span>
                  </div>

                  <div className="py-2 flex flex-col items-center">
                    <span className="text-2xl font-serif text-[#B93E13] font-bold">1.8L / 2.6L</span>
                    <span className="text-[8px] text-[#A38E7E] mt-0.5 font-bold uppercase tracking-wider">Goal Adjusted</span>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full h-2 bg-[#F5E8DC] rounded-full overflow-hidden">
                      <div className="w-[69%] h-full bg-[#B93E13] rounded-full" />
                    </div>
                    <div className="flex justify-between text-[7px] text-[#A38E7E] font-bold">
                      <span>69% Accomplished</span>
                      <span>0.8L Left</span>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 bg-[#0B0B0D]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => { setSimScreen('home'); document.getElementById('interactive-simulator-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="text-xs font-bold tracking-wider text-[#F4C27A] hover:text-[#B93E13] uppercase flex items-center gap-1.5 cursor-pointer bg-[#1A1A1F] border border-[#2A2A31] px-4 py-2 rounded-full"
                  >
                    <Eye className="w-4 h-4" /> Load in Simulator
                  </button>
                </div>
              </div>

              {/* Screen 2: Quick Log Selection */}
              <div className="p-4 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
                <div className="flex justify-between items-center text-[10px] mb-4">
                  <div className="flex items-center gap-1">
                    <Droplet className="w-3.5 h-3.5 text-[#B93E13]" />
                    <span className="font-bold">Beverage Catalog</span>
                  </div>
                  <span className="text-[9px] text-[#B8B8C2]/50 font-mono">Screen 2</span>
                </div>

                {/* Mini Mockup layout - Light clay cream styling */}
                <div className="bg-[#FCF6F0] p-3.5 rounded-xl border border-[#EADDCF] flex-1 flex flex-col justify-between space-y-3 text-[#4A3525]">
                  <h4 className="text-[9px] font-bold text-[#A38E7E] uppercase tracking-wider">Traditional Presets</h4>
                  
                  <div className="grid grid-cols-2 gap-1.5 text-[8px] font-medium">
                    <div className="p-1.5 rounded-lg bg-white border border-[#EADDCF] flex items-center gap-1">
                      <span>🥛</span>
                      <div>
                        <p className="font-bold text-[#4A3525] leading-tight">Chaas</p>
                        <p className="text-[7px] text-[#A38E7E]">180ml</p>
                      </div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white border border-[#EADDCF] flex items-center gap-1">
                      <span>🍋</span>
                      <div>
                        <p className="font-bold text-[#4A3525] leading-tight">Nimbu</p>
                        <p className="text-[7px] text-[#A38E7E]">100ml</p>
                      </div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white border border-[#EADDCF] flex items-center gap-1">
                      <span>🥥</span>
                      <div>
                        <p className="font-bold text-[#4A3525] leading-tight">Coco</p>
                        <p className="text-[7px] text-[#A38E7E]">250ml</p>
                      </div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white border border-[#EADDCF] flex items-center gap-1">
                      <span>☕</span>
                      <div>
                        <p className="font-bold text-[#4A3525] leading-tight">Chai</p>
                        <p className="text-[7px] text-[#A38E7E]">60ml</p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full py-1.5 bg-[#B93E13] text-white font-bold text-[8px] uppercase tracking-wider rounded-lg">
                    Add Preset
                  </button>
                </div>

                <div className="absolute inset-0 bg-[#0B0B0D]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => { setSimScreen('log'); document.getElementById('interactive-simulator-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="text-xs font-bold tracking-wider text-[#F4C27A] hover:text-[#B93E13] uppercase flex items-center gap-1.5 cursor-pointer bg-[#1A1A1F] border border-[#2A2A31] px-4 py-2 rounded-full"
                  >
                    <Eye className="w-4 h-4" /> Load in Simulator
                  </button>
                </div>
              </div>

              {/* Screen 3: Hydration Analytics */}
              <div className="p-4 rounded-3xl bg-[#1A1A1F] border border-[#2A2A31] flex flex-col justify-between min-h-[360px] relative overflow-hidden group">
                <div className="flex justify-between items-center text-[10px] mb-4">
                  <div className="flex items-center gap-1">
                    <BarChart3 className="w-3.5 h-3.5 text-[#B93E13]" />
                    <span className="font-bold">Weekly Analytics</span>
                  </div>
                  <span className="text-[9px] text-[#B8B8C2]/50 font-mono">Screen 3</span>
                </div>

                {/* Mini Mockup layout - Light clay cream styling */}
                <div className="bg-[#FCF6F0] p-3.5 rounded-xl border border-[#EADDCF] flex-1 flex flex-col justify-between space-y-4 text-[#4A3525]">
                  <div className="flex justify-between items-center text-[9px] font-bold">
                    <span>Beverage Intake</span>
                    <span className="text-[#B93E13] font-bold text-[8px]">Weekly</span>
                  </div>

                  {/* Simulated Chart Bars */}
                  <div className="space-y-1.5 font-medium">
                    {[
                      { type: 'Chaas', percent: '45%', width: 'w-[45%]', color: 'bg-[#B93E13]' },
                      { type: 'Pure Water', percent: '35%', width: 'w-[35%]', color: 'bg-sky-600' },
                      { type: 'Chai / Coffee', percent: '12%', width: 'w-[12%]', color: 'bg-amber-800' },
                      { type: 'Nimbu Pani', percent: '8%', width: 'w-[8%]', color: 'bg-yellow-600' }
                    ].map((bar, idx) => (
                      <div key={idx} className="space-y-0.5 text-[8px]">
                        <div className="flex justify-between leading-none text-[#4A3525]">
                          <span>{bar.type}</span>
                          <span className="font-bold">{bar.percent}</span>
                        </div>
                        <div className="w-full h-1 bg-[#F5E8DC] rounded-full overflow-hidden">
                          <div className={`h-full ${bar.color} rounded-full`} style={{ width: bar.percent }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-0 bg-[#0B0B0D]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => { setSimScreen('history'); document.getElementById('interactive-simulator-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="text-xs font-bold tracking-wider text-[#F4C27A] hover:text-[#B93E13] uppercase flex items-center gap-1.5 cursor-pointer bg-[#1A1A1F] border border-[#2A2A31] px-4 py-2 rounded-full"
                  >
                    <Eye className="w-4 h-4" /> Load in Simulator
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= OUTCOMES & LEARNINGS ================= */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-8 text-left border-t border-[#2A2A31] pt-16">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-serif text-[#F8F5F0] border-b border-[#2A2A31]/50 pb-2">09. REFLECTIONS</h2>
          </div>
          <div className="md:col-span-8 space-y-8 text-sm md:text-base text-[#B8B8C2] leading-relaxed">
            
            <div>
              <h3 className="text-[#F8F5F0] font-semibold mb-2 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#D97706]" /> Outcomes & Solution
              </h3>
              <p>
                By shifting the focus from standard rigid water metrics to climate-adjusted traditional beverages, <strong>Sip Desi</strong> created a hydration system that fits naturally into the Indian user's routine. In initial test groups, logging completion rates jumped by <strong>62%</strong>, and users reported feeling significantly more connected to the app's notifications, which mentioned context-appropriate refreshments rather than simply telling them to "drink water."
              </p>
            </div>

            <div>
              <h3 className="text-[#F8F5F0] font-semibold mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D97706]" /> Key Learnings
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs mt-3 leading-relaxed">
                <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                  <h4 className="font-bold text-[#F8F5F0] mb-1.5">UX Localization</h4>
                  <p>Generic global templates fail when local dietary and drinking habits vary. Building search inputs and widgets catering directly to native vocabulary (like Chaas and Chai) creates intuitive interactions.</p>
                </div>
                
                <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                  <h4 className="font-bold text-[#F8F5F0] mb-1.5">Environmental Context</h4>
                  <p>User physical environments deeply influence physiological needs. Dynamic calculation parameters based on temperature and relative humidity make the application functional in a practical sense.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                  <h4 className="font-bold text-[#F8F5F0] mb-1.5">Design Systems in Figma</h4>
                  <p>Structuring clean Figma components (beverage buttons, weather toggles, cards) accelerates translation into clean code using modular React props and layout parameters.</p>
                </div>

                <div className="p-4 rounded-xl bg-[#131316] border border-[#2A2A31]">
                  <h4 className="font-bold text-[#F8F5F0] mb-1.5">User-Centered Focus</h4>
                  <p>Empathy-driven UX flows that respect how real people drink beverages ensure high user retention rates over standard gamification features.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Footer Navigation Trigger */}
        <div className="border-t border-[#2A2A31] pt-12 text-center">
          <p className="text-xs text-[#B8B8C2] mb-4">Want to see more of my front-end development and UI projects?</p>
          <button
            onClick={() => setCurrentView('home')}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#F4C27A] text-[#0B0B0D] font-bold text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Explore Other Work
          </button>
        </div>

      </div>

      {/* Lightbox / Modal View */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-[#0B0B0D]/95 backdrop-blur-sm cursor-zoom-out"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/10 z-10"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 p-2 rounded-full bg-[#1A1A1F]/80 text-[#F8F5F0] border border-[#2A2A31] hover:text-[#D97706] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img src={selectedImage} alt="Large View Mockup" className="w-full h-auto max-h-[85vh] object-contain" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
