import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Droplets, Building2, Briefcase, Award, Calendar, 
  Phone, Mail, MapPin, ArrowRight, ChevronDown, 
  CheckCircle2, Compass, Shield, Wrench, Sprout, Menu, X, FileText
} from 'lucide-react';
import { BackgroundCanvas } from './components/BackgroundCanvas';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'projects', 'about', 'contact'];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // Framer Motion Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="relative min-h-screen text-slate-900 selection:bg-blue-600 selection:text-white bg-transparent font-sans antialiased overflow-x-hidden">
      {/* 3D Scroll Background Canvas */}
      <BackgroundCanvas />

      {/* FIXED NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-zinc-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-wider text-slate-900">
                KEFAD<span className="text-blue-600">.</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] text-blue-500 font-bold -mt-1 uppercase">
                CONSTRUCTION
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {['Services', 'Projects', 'About', 'Contact'].map((item) => {
              const id = item.toLowerCase();
              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(id)}
                  className={`font-display text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:text-blue-600 ${
                    activeSection === id ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 bg-yellow-500/10 border border-yellow-500/40 hover:bg-yellow-500 text-yellow-500 hover:text-black font-display text-sm font-semibold uppercase tracking-wider rounded transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(234,179,8,0.2)]"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-zinc-300 hover:text-white focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-800 p-6 flex flex-col space-y-4 md:hidden"
            >
              {['Services', 'Projects', 'About', 'Contact'].map((item) => {
                const id = item.toLowerCase();
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(id)}
                    className={`text-left font-display text-base font-semibold uppercase tracking-wider py-2 ${
                      activeSection === id ? 'text-orange-500' : 'text-zinc-300'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full text-center py-3 bg-orange-500 text-white font-display font-bold uppercase tracking-wider rounded"
              >
                Get in Touch
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden px-6 lg:px-12">
        <div className="relative z-10 max-w-5xl mx-auto text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="inline-flex items-center space-x-2 bg-blue-900/20 border border-blue-500/30 px-4 py-1.5 rounded-full mb-6">
              <Award className="h-4 w-4 text-yellow-400" />
              <span className="text-xs font-semibold tracking-widest text-blue-100 uppercase">
                Grade 1 Water Works &amp; General Contractor
              </span>
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-7xl tracking-tight text-slate-900 leading-none">
              Engineering Infrastructure<span className="text-blue-600">.</span><br />
              Delivering Water<span className="text-yellow-500">.</span><br />
              Building Ethiopia<span className="text-blue-700">.</span>
            </h1>
          </motion.div>

          <motion.p
            className="mt-8 text-lg sm:text-xl text-blue-100/70 max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            KEFAD Construction PLC delivers large-scale water supply systems, modern irrigation, and civil infrastructure projects across Ethiopia. We engineer solutions that transform communities, fuel agricultural growth, and establish vital national infrastructure.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <button
              onClick={() => scrollToSection('services')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-display font-semibold uppercase tracking-wider rounded shadow-lg shadow-blue-500/20 transition-all duration-300 cursor-pointer"
            >
              Explore Services
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display font-semibold uppercase tracking-wider rounded transition-all duration-300 cursor-pointer backdrop-blur-sm"
            >
              View Projects
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-zinc-500 pointer-events-none">
          <span className="text-xs tracking-[0.2em] uppercase font-medium">Scroll to Engineer</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="text-orange-500" />
          </motion.div>
        </div>
      </section>

      {/* CREDIBILITY STATS */}
      <div className="relative z-10 -mt-12 mb-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md border border-zinc-200 rounded-xl p-8 md:p-12 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Award, value: "Grade 1", label: "Water Works Contractor", subLabel: "& General Contractor" },
            { icon: Calendar, value: "2009 E.C.", label: "Established", subLabel: "Serving over 15+ years" },
            { icon: CheckCircle2, value: "100%", label: "Project Completion", subLabel: "On-time & on-budget" },
            { icon: Droplets, value: "Millions", label: "Liters Daily Flow", subLabel: "Potable water delivered" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-4 text-blue-600 p-3 bg-blue-50 rounded-lg">
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                {stat.value}
              </span>
              <span className="mt-2 text-sm font-semibold text-slate-600 tracking-wide uppercase">
                {stat.label}
              </span>
              <span className="text-xs text-slate-400 mt-0.5">
                {stat.subLabel}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section id="services" className="relative z-10 py-24 px-6 lg:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <span className="text-blue-600 font-display text-sm font-bold tracking-widest uppercase">
                Core Capabilities
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-slate-900 tracking-tight mt-3 mb-6">
                Engineering Vital Solutions<span className="text-blue-600">.</span>
              </h2>
              <div className="w-16 h-1 bg-yellow-500 mx-auto rounded"></div>
              <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-base leading-relaxed">
                As a premier engineering contractor, KEFAD deploys sophisticated execution, advanced machinery, and rigid engineering standards to build infrastructure that stands the test of time.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Droplets,
                title: "Water Supply Systems",
                desc: "We engineer and construct comprehensive municipal and rural water supply systems. Our expertise covers deep well drilling, high-capacity pumping stations, massive reinforced concrete reservoirs, and extensive distribution networks. We deliver safe, reliable drinking water to urban centers and remote communities across Ethiopia."
              },
              {
                icon: Sprout,
                title: "Irrigation Development",
                desc: "Developing modern, sustainable irrigation networks to enhance agricultural productivity and food security. KEFAD specializes in concrete river diversion weirs, extensive primary and secondary canal lining, drip irrigation installations, and micro-dam systems."
              },
              {
                icon: Building2,
                title: "Infrastructure Works",
                desc: "Robust civil engineering solutions for national development and environmental resilience. Our infrastructure portfolio includes major hydraulic structures, spillways, bridge construction, heavy earthworks, access roads, and comprehensive drainage networks."
              },
              {
                icon: Briefcase,
                title: "General Contracting",
                desc: "Comprehensive turnkey construction management for commercial, industrial, and institutional developments. Operating as a Grade 1 General Contractor, KEFAD manages all phases of vertical and horizontal construction from excavation to commissioning."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group relative bg-white/40 backdrop-blur-sm border border-slate-200 hover:border-blue-300 rounded-xl p-8 md:p-10 transition-all duration-500 shadow-lg hover:shadow-xl overflow-hidden"
              >
                <div className="flex flex-col h-full relative z-10">
                  <div className="text-blue-600 mb-6 flex items-center justify-between">
                    <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <span className="text-5xl font-display font-bold text-slate-100 group-hover:text-blue-50 transition-all duration-500">
                      0{i + 1}
                    </span>
                  </div>
                  
                  <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight mb-4 group-hover:text-blue-700 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed flex-grow">
                    {service.desc}
                  </p>

                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest group-hover:text-blue-700 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
                    <span>Discuss Capability</span>
                    <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="relative z-10 py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <span className="text-blue-600 font-display text-sm font-bold tracking-widest uppercase">
                Impact Portfolio
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-slate-900 tracking-tight mt-3 mb-6">
                Featured Infrastructure Projects<span className="text-blue-600">.</span>
              </h2>
              <div className="w-16 h-1 bg-yellow-500 mx-auto rounded"></div>
              <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-base leading-relaxed">
                A track record of excellence in the field. Explore our real-world execution of critical water systems and irrigation schemes across Ethiopia.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {[
              {
                title: "Kersa Malima Water Supply Project",
                location: "Oromia Region, Ethiopia",
                client: "Government / Regional Water Bureau",
                scope: "Construction of a comprehensive rural and town water supply network. Includes 500m³ reinforced concrete reservoir, 12km transmission line, 8 public water collection points.",
                outcome: "Successfully delivers clean, potable water to over 25,000 residents, drastically reducing water-borne diseases.",
                icon: Droplets
              },
              {
                title: "Dellena Irrigation Project",
                location: "Regional State, Ethiopia",
                client: "Agricultural Development Bureau",
                scope: "Implementation of a river diversion weir, 4.5km primary lined canal, secondary distribution canals, and water control gates.",
                outcome: "Irrigates over 450 hectares of farmland, enabling year-round multi-crop farming for 800+ smallholder farmers.",
                icon: Sprout
              },
              {
                title: "Dima Misira Water Project",
                location: "Ethiopia",
                client: "Regional Water Bureau / NGO Partner",
                scope: "Deep-well water supply project involving a 300m deep well pump testing, installation of a solar-powered pumping system, and 6km distribution pipeline.",
                outcome: "Provided a sustainable, zero-carbon-cost water solution to the Dima Misira community, ensuring reliable water access.",
                icon: Wrench
              },
              {
                title: "Bati Germama Irrigation Project",
                location: "Amhara Region, Ethiopia",
                client: "Irrigation Development Authority",
                scope: "Development of an earth-fill micro-dam, spillway construction, and gravity-fed irrigation network including erosion control works.",
                outcome: "Stores 1.2 million cubic meters of water, securing vital irrigation for drought-prone agro-pastoral communities.",
                icon: Compass
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="group relative bg-white/60 backdrop-blur-sm border border-slate-200 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="h-2 w-full bg-blue-600"></div>
                
                <div className="p-8 md:p-10">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <span className="text-xs text-blue-600 font-bold uppercase tracking-wider bg-blue-50 px-3 py-1 rounded">
                        {project.location}
                      </span>
                      <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight mt-3">
                        {project.title}
                      </h3>
                    </div>
                    <div className="hidden sm:block p-3 bg-slate-50 border border-slate-100 rounded-lg text-blue-600 shrink-0">
                      <project.icon className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center space-x-2 text-slate-800 font-bold text-sm uppercase tracking-wide border-b border-slate-100 pb-1 mb-2">
                        <FileText size={14} className="text-blue-600" />
                        <span>Project Scope</span>
                      </div>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        {project.scope}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 text-blue-700 font-bold text-sm uppercase tracking-wide border-b border-blue-50 pb-1 mb-2">
                        <CheckCircle2 size={14} />
                        <span>Project Outcome</span>
                      </div>
                      <p className="text-slate-800 text-sm md:text-base leading-relaxed font-semibold">
                        {project.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-10 py-24 px-6 lg:px-12 bg-white/40 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Side */}
            <div className="lg:col-span-7">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
              >
                <span className="text-blue-600 font-display text-sm font-bold tracking-widest uppercase">
                  Corporate Profile
                </span>
                <h2 className="font-display font-bold text-3xl md:text-5xl text-slate-900 tracking-tight mt-3 mb-6">
                  Built on Trust. Engineered for Impact<span className="text-blue-600">.</span>
                </h2>
                <div className="w-16 h-1 bg-yellow-500 rounded mb-8"></div>
                
                <div className="space-y-6 text-slate-600 text-base md:text-lg leading-relaxed">
                  <p>
                    Founded in <span className="text-slate-900 font-bold">2009 E.C.</span> and headquartered in Addis Ababa, <span className="text-slate-900 font-bold">KEFAD Construction PLC</span> is a highly specialized <span className="text-blue-700 font-bold">Grade 1 Water Works Contractor</span> and <span className="text-blue-700 font-bold">General Contractor</span>.
                  </p>
                  <p>
                    We have built a strong reputation as a reliable execution partner for government ministries, regional water bureaus, and major international NGOs. Our technical excellence enables us to successfully complete complex infrastructure projects.
                  </p>
                </div>

                {/* Values Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                  {[
                    "Strict Quality & Precision Standards",
                    "Sustainable Water Management",
                    "Elite Local Labor Empowerment",
                    "ISO-Aligned Engineering Workflows",
                    "Advanced Heavy Machinery Fleet",
                    "Uncompromised Safety & QA/QC"
                  ].map((value, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-blue-600 shrink-0" />
                      <span className="text-sm md:text-base font-semibold text-slate-700">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Credibility Sidebar */}
            <div className="lg:col-span-5">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="bg-white/80 border border-slate-200 rounded-xl p-8 shadow-xl relative overflow-hidden"
              >
                <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight mb-6 flex items-center space-x-2">
                  <Wrench className="text-blue-600 h-5 w-5" />
                  <span>Execution Capability</span>
                </h3>

                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 border-l-4 border-blue-600 rounded">
                    <h4 className="font-bold text-slate-900 text-base">Experienced Engineers</h4>
                    <p className="text-slate-600 text-sm mt-1">Our leadership comprises licensed civil, hydraulic, and electromechanical engineers.</p>
                  </div>
                  <div className="p-4 bg-slate-50 border-l-4 border-yellow-500 rounded">
                    <h4 className="font-bold text-slate-900 text-base">In-House Quality Control</h4>
                    <p className="text-slate-600 text-sm mt-1">Strict pressure testing for pipelines and concrete core assessments on-site.</p>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-10 py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <span className="text-blue-600 font-display text-sm font-bold tracking-widest uppercase">
                Establish Partnership
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-slate-900 tracking-tight mt-3 mb-6">
                Connect with KEFAD Construction<span className="text-blue-600">.</span>
              </h2>
              <div className="w-16 h-1 bg-yellow-500 mx-auto rounded"></div>
              <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-base leading-relaxed">
                Discuss a tender, partner on infrastructure projects, or inquire about our engineering capabilities. Our corporate office in Addis Ababa is ready to respond.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Contact Details cards */}
            <div className="lg:col-span-4 space-y-6">
              {[
                {
                  icon: Phone,
                  title: "Phone Lines",
                  details: ["+251 911 52 50 56", "+251 931 23 28 69"],
                  label: "Call Operations"
                },
                {
                  icon: Mail,
                  title: "Email Correspondence",
                  details: ["kefacon2016@gmail.com"],
                  label: "Send Inquiry"
                },
                {
                  icon: MapPin,
                  title: "Headquarters Location",
                  details: ["Addis Ababa, Yeka Sub-City", "Woreda 08, Megenagna area", "Ethiopia"],
                  label: "Visit Office"
                },
                {
                  icon: Calendar,
                  title: "Mailing Address",
                  details: ["P.O. Box: 28841", "Code 1000", "Addis Ababa, Ethiopia"],
                  label: "Postal Mail"
                }
              ].map((card, idx) => (
                <motion.div
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInUp}
                  className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-lg p-6 flex items-start space-x-4 shadow-lg"
                >
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded text-blue-600 shrink-0">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 tracking-widest uppercase bg-blue-50 px-2 py-0.5 rounded">
                      {card.label}
                    </span>
                    <h4 className="font-display font-bold text-base text-slate-900 mt-2 mb-1">
                      {card.title}
                    </h4>
                    {card.details.map((line, lIdx) => (
                      <p key={lIdx} className="text-slate-600 text-sm font-medium leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-xl p-8 md:p-10 shadow-xl relative overflow-hidden"
              >
                <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight mb-6">
                  Corporate Inquiry Form
                </h3>

                <AnimatePresence>
                  {formSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <div className="p-4 bg-blue-50 rounded-full text-blue-600 mb-4">
                        <CheckCircle2 size={40} />
                      </div>
                      <h4 className="font-display font-bold text-xl text-slate-900 mb-2">Message Transmitted</h4>
                      <p className="text-slate-600 text-sm max-w-sm">
                        Thank you. Your inquiry has been logged. A representative will contact you shortly.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                            Full Name / Organization *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ministry of Water / John Doe"
                            className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. representative@org.gov"
                            className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                          Project Scope / Message *
                        </label>
                        <textarea
                          required
                          rows={5}
                          placeholder="Please provide details regarding the infrastructure project..."
                          className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        ></textarea>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-display font-bold uppercase tracking-wider rounded shadow-lg shadow-blue-500/10 transition-all duration-300 cursor-pointer"
                        >
                          Submit Formal Inquiry
                        </button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-black border-t border-zinc-900 py-12 px-6 lg:px-12 text-center text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-display font-bold text-xl tracking-wider text-white">
              KEFAD<span className="text-orange-500">.</span>
            </span>
            <span className="text-[9px] tracking-[0.25em] text-zinc-400 font-medium uppercase">
              CONSTRUCTION PLC
            </span>
          </div>

          <p className="text-xs font-light tracking-wide max-w-md md:text-right">
            &copy; {new Date().getFullYear()} KEFAD Construction PLC. All rights reserved.<br />
            <span className="text-zinc-600">Grade 1 Water Works and General Contractor. Addis Ababa, Ethiopia.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
