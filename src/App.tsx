/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import { 
  User, 
  Code, 
  Database, 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Cpu, 
  BarChart3, 
  FileSpreadsheet, 
  Terminal,
  GraduationCap,
  Briefcase,
  Send
} from 'lucide-react';

// --- Data ---
const CANDIDATE = {
  name: "Partheepan N",
  role: "Computer Science Student | Aspiring Data Analyst",
  location: "Saravanampatti, Coimbatore",
  email: "partheepanncsda2024@sankara.ac.in",
  phone: "8925346586",
  summary: "Motivated Computer Science student specializing in Data Analytics. Interested in programming, data analysis, and digital technologies. Eager to learn modern tools, develop practical projects, and contribute effectively in academic and professional environments.",
  education: [
    {
      degree: "B.Sc Computer Science with Data Analytics",
      institution: "Sankara College of Science and Commerce, Coimbatore",
      period: "2024 – 2027",
      details: "Specializing in data-driven decision making and computational analysis."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "R. Nadesanar Boys Higher Secondary School",
      period: "Completed 2023",
      details: "Percentage: 73%"
    }
  ],
  skills: [
    { name: "Python", level: 40, icon: <Terminal className="w-5 h-5" /> },
    { name: "Data Analysis", level: 50, icon: <BarChart3 className="w-5 h-5" /> },
    { name: "MS Excel", level: 75, icon: <FileSpreadsheet className="w-5 h-5" /> },
    { name: "AI Tools", level: 45, icon: <Cpu className="w-5 h-5" /> },
    { name: "Communication", level: 85, icon: <User className="w-5 h-5" /> },
    { name: "Teamwork", level: 90, icon: <User className="w-5 h-5" /> },
    { name: "Time Management", level: 80, icon: <User className="w-5 h-5" /> },
    { name: "Adaptability", level: 85, icon: <User className="w-5 h-5" /> }
  ],
  projects: [
    {
      title: "Student Data Analysis",
      description: "Analyzed sample student datasets using spreadsheet tools to understand patterns and basic analytics concepts.",
      tech: ["MS Excel", "Data Visualization"],
      type: "Mini Project"
    },
    {
      title: "Python Practice Suite",
      description: "Developed small Python programs for learning programming logic such as loops, conditions, and simple data processing.",
      tech: ["Python", "Logic Building"],
      type: "Academic Practice"
    }
  ],
  languages: [
    { name: "Tamil", level: "Native" },
    { name: "English", level: "Working Proficiency" }
  ]
};

// --- Components ---

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // --- EMAILJS CONFIGURATION ---
  // 1. Replace 'YOUR_PUBLIC_KEY' with your Public Key from EmailJS Account page
  // 2. Replace 'YOUR_SERVICE_ID' with your Service ID from EmailJS Email Services page
  // 3. Replace 'YOUR_TEMPLATE_ID' with your Template ID from EmailJS Email Templates page
  const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
  const SERVICE_ID = 'YOUR_SERVICE_ID';
  const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

  // Initialize EmailJS with your Public Key
  useEffect(() => {
    if (PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(PUBLIC_KEY);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || SERVICE_ID === 'YOUR_SERVICE_ID' || TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
      setStatus('error');
      setErrorMessage('Configuration Missing: Please replace the placeholders with your EmailJS IDs.');
      return;
    }

    setStatus('sending');

    try {
      if (!formRef.current) return;

      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY
      );

      setStatus('success');
      formRef.current.reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setErrorMessage(error?.text || 'Failed to send message. Please check your EmailJS configuration.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 cyber-border bg-cyber-bg rounded-2xl relative overflow-hidden"
    >
      <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Name</label>
            <input 
              required
              type="text" 
              name="from_name" // Matches EmailJS template variable
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyber-accent transition-all text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Email</label>
            <input 
              required
              type="email" 
              name="from_email" // Matches EmailJS template variable
              placeholder="Your Email"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyber-accent transition-all text-white"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Subject</label>
          <input 
            required
            type="text" 
            name="subject"
            placeholder="Project Inquiry"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyber-accent transition-all text-white"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Message</label>
          <textarea 
            required
            rows={4}
            name="message"
            placeholder="Tell me about your project..."
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-cyber-accent transition-all resize-none text-white"
          />
        </div>
        
        <motion.button
          disabled={status === 'sending'}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-4 font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
            status === 'sending' ? 'bg-white/10 text-white/50 cursor-not-allowed' : 'bg-cyber-accent text-black hover:bg-cyber-accent/90'
          }`}
        >
          {status === 'sending' ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
          {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
        </motion.button>

        <AnimatePresence>
          {status === 'success' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-cyber-bg/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6"
            >
              <div className="w-16 h-16 bg-cyber-accent/20 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-cyber-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
              <p className="text-white/60 text-sm">Thank you for reaching out, Partheepan. I'll get back to you soon.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-6 text-xs font-mono text-cyber-accent uppercase tracking-widest hover:underline"
              >
                Send another message
              </button>
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg"
            >
              <p className="text-red-400 text-[10px] font-mono text-center uppercase tracking-wider">
                {errorMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cyber-bg/80 backdrop-blur-md border-b border-cyber-border py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-mono font-bold tracking-tighter text-cyber-accent">
          PARTHEEPAN<span className="text-white">.N</span>
        </a>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-cyber-accent transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold mb-2 uppercase tracking-tight"
    >
      {children}
    </motion.h2>
    <div className="h-1 w-20 bg-cyber-accent mb-4" />
    {subtitle && <p className="text-white/50 font-mono text-sm uppercase tracking-widest">{subtitle}</p>}
  </div>
);

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,245,255,0.1),transparent_70%)]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 bg-cyber-accent/10 border border-cyber-accent/30 rounded-full mb-6">
                <span className="text-cyber-accent text-xs font-mono uppercase tracking-widest">Available for Internships</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter leading-none">
                HI, I'M <br />
                <span className="cyber-gradient-text">{CANDIDATE.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/70 mb-8 font-light max-w-lg">
                {CANDIDATE.role}
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const resumeContent = `
PARTHEEPAN N
Computer Science Student | Aspiring Data Analyst
Saravanampatti, Coimbatore | 8925346586 | partheepanncsda2024@sankara.ac.in

SUMMARY
Motivated Computer Science student specializing in Data Analytics. Interested in programming, data analysis, and digital technologies. Eager to learn modern tools, develop practical projects, and contribute effectively in academic and professional environments.

EDUCATION
Sankara College of Science and Commerce, Coimbatore
B.Sc Computer Science with Data Analytics | 2024 – 2027

R. Nadesanar Boys Higher Secondary School
HSC Percentage: 73% | Year: 2023

SKILLS
- Technical: Python (Basic), Data Analysis Basics, MS Excel, AI Tools (Basic)
- Soft Skills: Communication, Teamwork, Time Management, Adaptability

PROJECTS
Student Data Analysis Mini Project
Analyzed sample student datasets using spreadsheet tools to understand patterns and basic analytics concepts.

Basic Python Practice Programs
Developed small Python programs for learning programming logic such as loops, conditions, and simple data processing.

LANGUAGES
- Tamil: Native Speaker
- English: Good Working Knowledge
                    `;
                    const blob = new Blob([resumeContent], { type: 'text/plain' });
                    const url = window.URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = 'Partheepan_N_Resume.txt';
                    link.click();
                    window.URL.revokeObjectURL(url);
                  }}
                  className="px-8 py-4 bg-cyber-accent text-black font-bold rounded-lg flex items-center gap-2 hover:bg-cyber-accent/90 transition-all"
                >
                  <Download className="w-5 h-5" />
                  DOWNLOAD RESUME
                </motion.button>
                <motion.a 
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-white/20 hover:border-cyber-accent/50 rounded-lg font-bold transition-all"
                >
                  GET IN TOUCH
                </motion.a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden md:block"
            >
              <div className="relative z-10 w-full aspect-square max-w-md mx-auto cyber-border rounded-2xl overflow-hidden bg-cyber-card flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-accent/20 to-transparent opacity-50" />
                <Database className="w-48 h-48 text-cyber-accent opacity-20 animate-pulse" />
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-3 h-3 rounded-full bg-cyber-accent animate-ping" />
                    <span className="text-xs font-mono text-cyber-accent uppercase tracking-tighter">System Active</span>
                  </div>
                  <p className="text-sm font-mono text-white/80">Analyzing datasets... <br />Generating insights...</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyber-accent/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyber-secondary/10 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-cyber-card/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <SectionTitle subtitle="Who I Am">About Me</SectionTitle>
                <p className="text-lg text-white/70 leading-relaxed mb-6">
                  {CANDIDATE.summary}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-cyber-accent font-mono text-xs uppercase mb-2 tracking-widest">Location</h4>
                    <p className="text-white/90">{CANDIDATE.location}</p>
                  </div>
                  <div>
                    <h4 className="text-cyber-accent font-mono text-xs uppercase mb-2 tracking-widest">Education</h4>
                    <p className="text-white/90">B.Sc CS (Data Analytics)</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {['Python', 'Data Visualization', 'SQL Basics', 'Excel Mastery'].map((item, i) => (
                  <div key={i} className="p-6 cyber-border bg-cyber-bg/50 rounded-xl hover:bg-cyber-accent/5 transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-cyber-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <ChevronRight className="w-5 h-5 text-cyber-accent" />
                    </div>
                    <h3 className="font-bold text-sm uppercase tracking-wider">{item}</h3>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="Expertise">Technical Skills</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CANDIDATE.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 cyber-border bg-cyber-card rounded-xl hover:cyber-glow transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 bg-cyber-accent/10 rounded-lg text-cyber-accent">
                      {skill.icon}
                    </div>
                    <h3 className="font-bold uppercase tracking-tight">{skill.name}</h3>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-cyber-accent to-cyber-secondary"
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] font-mono text-white/30 uppercase">Proficiency</span>
                    <span className="text-[10px] font-mono text-cyber-accent">{skill.level}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 bg-cyber-card/30">
          <div className="max-w-7xl mx-auto">
            <SectionTitle subtitle="My Work">Featured Projects</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8">
              {CANDIDATE.projects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group relative cyber-border bg-cyber-bg rounded-2xl overflow-hidden"
                >
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-cyber-accent/10 rounded-xl text-cyber-accent">
                        <Database className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-1 border border-white/10 rounded uppercase tracking-widest text-white/50">
                        {project.type}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-cyber-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/60 mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-mono px-2 py-1 bg-white/5 rounded text-white/70">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-cyber-accent hover:gap-3 transition-all">
                      VIEW DETAILS <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-accent/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-cyber-accent/10 transition-all" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <SectionTitle subtitle="Journey">Education History</SectionTitle>
            <div className="space-y-12">
              {CANDIDATE.education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-cyber-border"
                >
                  <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-cyber-accent rounded-full cyber-glow" />
                  <span className="text-xs font-mono text-cyber-accent uppercase tracking-widest mb-2 block">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-white/80 font-medium mb-2">{edu.institution}</p>
                  <p className="text-white/50 text-sm">{edu.details}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 bg-cyber-card/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <SectionTitle subtitle="Get In Touch">Contact Me</SectionTitle>
                <p className="text-white/60 mb-12 max-w-md">
                  I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl cyber-border flex items-center justify-center text-cyber-accent group-hover:bg-cyber-accent group-hover:text-black transition-all">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Email</h4>
                      <p className="font-medium">{CANDIDATE.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl cyber-border flex items-center justify-center text-cyber-accent group-hover:bg-cyber-accent group-hover:text-black transition-all">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Phone</h4>
                      <p className="font-medium">{CANDIDATE.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-xl cyber-border flex items-center justify-center text-cyber-accent group-hover:bg-cyber-accent group-hover:text-black transition-all">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Location</h4>
                      <p className="font-medium">{CANDIDATE.location}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-12">
                  <a href="#" className="w-10 h-10 rounded-lg cyber-border flex items-center justify-center hover:bg-white/10 transition-all">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg cyber-border flex items-center justify-center hover:bg-white/10 transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-cyber-border">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-6">
          <p className="text-white/30 text-xs font-mono uppercase tracking-widest">
            © 2026 PARTHEEPAN N. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-mono text-white/30 hover:text-cyber-accent transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-[10px] font-mono text-white/30 hover:text-cyber-accent transition-colors uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
