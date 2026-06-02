import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2, AlertCircle, FileDown } from 'lucide-react';
import resume from '../assets/RESUME_SAKSHI_GUPTA.pdf';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email address is invalid.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message cannot be empty.';
    } else if (formData.message.length < 10) {
      tempErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Auto-generate formatted WhatsApp message
    const messageText = `Hello Sakshi,

You have a new message from your portfolio website:

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/917647062629?text=${encodedText}`;

    // Simulate processing before redirecting
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Open WhatsApp in a new tab/window
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      
      // Reset form fields
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'sakshig2378@gmail.com',
      href: 'mailto:sakshig2378@gmail.com',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sakshi2346',
      href: 'https://linkedin.com/in/sakshi2346',
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      value: 'github.com/Sakshi-23G',
      href: 'https://github.com/Sakshi-23G',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M9 12a2 2 0 1 0 0-4H5v4h4z"/>
          <path d="M10 16a2 2 0 1 0 0-4H5v4h5z"/>
          <path d="M19 14h-4a2 2 0 1 0 0 4h4v-4z"/>
          <path d="M16 10h2"/>
        </svg>
      ),
      label: 'Behance',
      value: 'behance.net/sakshigupta239',
      href: 'https://behance.net/sakshigupta239',
    },
    {
      icon: <FileDown className="w-5 h-5" />,
      label: 'Resume',
      value: 'Download Resume',
      href: resume,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: 'Nagpur, Maharashtra, India',
      href: null,
    },
  ];

  return (
    <section id="contact" className="relative py-28 px-6 z-10 overflow-hidden bg-[#0B0B0D]">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D97706]/2 rounded-full opacity-10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 text-[#D97706] text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
          >
            <Send className="w-3.5 h-3.5" /> Connection
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#F8F5F0] tracking-tight font-normal"
          >
            Get In <span className="text-[#D97706] italic font-light">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[1.5px] bg-[#D97706] mx-auto mt-5 origin-left"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          {/* Contact Details (Left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="text-left space-y-4">
              <h3 className="text-xl md:text-2xl font-serif text-[#F8F5F0] leading-snug tracking-tight font-normal">
                Let's create digital experiences that combine thoughtful design, modern development, and user-focused solutions.
              </h3>
              <p className="text-[#B8B8C2] text-sm leading-relaxed font-sans">
                Whether you have an interesting job opportunity, a freelance project, or simply want to say hello, feel free to reach out. I will do my best to get back to you within 24 hours.
              </p>
            </div>

            {/* Info Cards Grid */}
            <div className="flex-1 flex flex-col justify-center gap-4">
              {contactInfo.map((info, idx) => {
                const CardElement = info.href ? 'a' : 'div';
                const isResume = info.label === 'Resume';
                return (
                  <CardElement
                    key={info.label}
                    href={info.href}
                    target={info.href && !isResume ? '_blank' : undefined}
                    rel={info.href ? 'noopener noreferrer' : undefined}
                    download={isResume ? 'Sakshi_Gupta_Resume.pdf' : undefined}
                    className={`p-5 rounded-2xl bg-[#1A1A1F]/50 glassmorphism-card border border-[#2A2A31] flex items-center gap-4 text-left transition-all duration-300 shadow-md ${
                      info.href ? 'cursor-pointer hover:border-[#D97706]/40 hover:shadow-[0_12px_25px_rgba(217,119,6,0.05)]' : ''
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-[#D97706]/10 text-[#D97706] shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-[#B8B8C2]/60 font-bold leading-tight font-sans">
                        {info.label}
                      </h4>
                      <p className="text-sm font-semibold text-[#F8F5F0] mt-1.5 truncate max-w-[220px] sm:max-w-xs md:max-w-md font-sans">
                        {info.value}
                      </p>
                    </div>
                  </CardElement>
                );
              })}
            </div>
          </motion.div>

          {/* Form Box (Right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex items-center justify-center w-full"
          >
            <div className="w-full max-w-[480px] mx-auto p-6 md:p-8 rounded-2xl md:rounded-[20px] bg-[#141417]/80 backdrop-blur-md border border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.5)] relative flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 text-left"
                    noValidate
                  >
                    {/* Name Input */}
                    <div>
                      <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-[#B8B8C2]/60 font-bold mb-2 font-sans">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full h-[48px] bg-white/[0.02] border rounded-[10px] px-4 text-sm text-[#F8F5F0] focus:outline-none transition-all duration-300 placeholder-white/[0.15] ${
                          errors.name 
                            ? 'border-red-500/40 focus:border-red-500/80 focus:shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                            : 'border-white/[0.08] focus:border-[#D97706] focus:shadow-[0_0_15px_rgba(217,119,6,0.12)] focus:ring-1 focus:ring-[#D97706]/30 focus:bg-[#131316]/60'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-sans">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-[#B8B8C2]/60 font-bold mb-2 font-sans">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full h-[48px] bg-white/[0.02] border rounded-[10px] px-4 text-sm text-[#F8F5F0] focus:outline-none transition-all duration-300 placeholder-white/[0.15] ${
                          errors.email 
                            ? 'border-red-500/40 focus:border-red-500/80 focus:shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                            : 'border-white/[0.08] focus:border-[#D97706] focus:shadow-[0_0_15px_rgba(217,119,6,0.12)] focus:ring-1 focus:ring-[#D97706]/30 focus:bg-[#131316]/60'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-sans">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Message Input */}
                    <div>
                      <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-[#B8B8C2]/60 font-bold mb-2 font-sans">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className={`w-full h-[130px] bg-white/[0.02] border rounded-[10px] px-4 py-3.5 text-sm text-[#F8F5F0] focus:outline-none transition-all duration-300 resize-none placeholder-white/[0.15] ${
                          errors.message 
                            ? 'border-red-500/40 focus:border-red-500/80 focus:shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                            : 'border-white/[0.08] focus:border-[#D97706] focus:shadow-[0_0_15px_rgba(217,119,6,0.12)] focus:ring-1 focus:ring-[#D97706]/30 focus:bg-[#131316]/60'
                        }`}
                        placeholder="Tell me about your project context..."
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 font-sans">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-[48px] rounded-[10px] bg-[#D97706] hover:bg-[#F4C27A] text-[#0B0B0D] font-bold text-xs tracking-wider uppercase shadow-lg hover:shadow-[#D97706]/15 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 font-sans"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#0B0B0D] border-t-transparent rounded-full animate-spin" />
                          <span>Sending Transmission...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center p-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-16 h-16 rounded-full bg-[#D97706]/10 border border-[#D97706]/20 flex items-center justify-center text-[#D97706] mb-6"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    
                    <h3 className="text-2xl font-serif text-[#F8F5F0] mb-2 font-normal">
                      Transmission Received!
                    </h3>
                    <p className="text-[#B8B8C2] text-xs md:text-sm leading-relaxed max-w-sm font-sans">
                      Thank you for reaching out. Your message has been routed successfully. I will get back to you shortly!
                    </p>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 px-6 py-2.5 rounded-full border border-white/10 text-xs font-semibold text-[#F8F5F0] hover:bg-white/5 active:scale-95 transition-all cursor-pointer font-sans"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
