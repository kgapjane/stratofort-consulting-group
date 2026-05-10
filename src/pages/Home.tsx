import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Layout, Compass, Users, Globe, ChevronRight } from "lucide-react";
import { SERVICES, CASE_STUDIES } from "../data/agencyData";

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* --- Section 1: Hero --- */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 grayscale brightness-50"
            alt="Stratofort Agency"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/0 via-brand-black/80 to-brand-black" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-4 mb-8">
               <span className="w-12 h-[1px] bg-brand-primary" />
               <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-brand-primary">Elite Strategy & Advisory</span>
            </div>

            <h1 className="text-[12vw] md:text-[8vw] font-serif leading-[0.85] mb-12 tracking-tighter mix-blend-difference">
              Precision <br />
              <span className="text-brand-primary">Architecture.</span>
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl md:text-2xl font-serif italic text-brand-accent/60 leading-relaxed max-w-lg">
                We design narrative systems and operational frameworks for the world's most ambitious enterprises. 
                Where logic meets aesthetic.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 md:justify-end">
                <Link 
                  to="/contact" 
                  className="bg-white text-brand-black px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-primary transition-all flex items-center justify-center gap-3 group"
                >
                  Request Partnership <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/work" 
                  className="border border-white/20 text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md hover:bg-white hover:text-brand-black transition-all text-center"
                >
                  View Case Studies
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Section 2: Trust Matrix --- */}
      <div className="bg-brand-surface py-20 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 opacity-40 grayscale">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Fortune 500 Partners</span>
            <div className="flex flex-wrap justify-center gap-16 md:gap-24 items-center">
              <span className="text-2xl font-serif tracking-widest font-bold">LUMINA</span>
              <span className="text-2xl font-serif tracking-widest font-bold">AETHER</span>
              <span className="text-2xl font-serif tracking-widest font-bold">VORTEX</span>
              <span className="text-2xl font-serif tracking-widest font-bold">NEXUS</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Section 3: The Verticals --- */}
      <section className="py-32 bg-brand-black">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-6 block">Our Expertise</span>
            <h2 className="text-5xl md:text-7xl font-serif leading-[0.9] mb-12">
              Strategic pillars for <br /> global <span className="italic font-light text-brand-accent">excellence.</span>
            </h2>
            <p className="text-brand-muted text-lg max-w-xl leading-relaxed">
              We operate at the intersection of management science and visual storytelling, providing a holistic approach to corporate evolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-12 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="mb-12">
                  {service.icon === 'Layout' && <Layout size={32} strokeWidth={1} className="text-brand-primary" />}
                  {service.icon === 'Briefcase' && <Briefcase size={32} strokeWidth={1} className="text-brand-primary" />}
                  {service.icon === 'Compass' && <Compass size={32} strokeWidth={1} className="text-brand-primary" />}
                </div>
                <h3 className="text-3xl font-serif mb-6">{service.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-10">
                  {service.details.map(detail => (
                    <li key={detail} className="text-[10px] uppercase tracking-[0.2em] flex items-center gap-3 opacity-60">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/services" 
                  className="inline-flex items-center gap-2 text-[9px] uppercase tracking-widest font-bold text-brand-primary border-b border-brand-primary/20 pb-1 hover:border-brand-primary transition-all"
                >
                  Learn Methodology <ChevronRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Section 4: Selection of Work --- */}
      <section className="py-32 bg-brand-surface border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-6 block">Proof of Concept</span>
              <h2 className="text-5xl md:text-7xl font-serif">Signature <br className="hidden md:block"/> Engagements.</h2>
            </div>
            <Link to="/work" className="text-[10px] uppercase font-bold tracking-[0.3em] border border-white/10 px-8 py-4 rounded-full hover:bg-brand-primary hover:text-brand-black transition-all">
              View All Archive
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study, idx) => (
              <motion.div 
                key={study.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[600px] overflow-hidden rounded-2xl bg-brand-black"
              >
                <img 
                  src={study.image} 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  alt={study.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
                
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] uppercase tracking-widest text-brand-primary font-bold">{study.category}</span>
                    <span className="text-[9px] uppercase tracking-widest opacity-40 font-bold">{study.year}</span>
                  </div>
                  <h3 className="text-3xl font-serif mb-4 group-hover:text-brand-primary transition-colors">{study.title}</h3>
                  <p className="text-brand-muted text-sm mb-8 line-clamp-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {study.description}
                  </p>
                  <Link 
                    to={`/work/${study.id}`} 
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:text-brand-black transition-all"
                  >
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Section 5: The Philosophy --- */}
      <section className="py-32 relative bg-brand-black overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-square rounded-full border border-white/5 flex items-center justify-center p-12">
                 <div className="w-full h-full rounded-full border border-brand-primary/10 flex items-center justify-center p-12 animate-pulse">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-brand-primary/10 to-transparent flex flex-col items-center justify-center text-center">
                       <span className="text-[10vw] font-serif italic text-brand-primary/20">S</span>
                    </div>
                 </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full">
                 <p className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-40 mb-4">Established 2018</p>
                 <p className="text-3xl font-serif italic">The Obsidian Standard</p>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-6 block">Our Ethos</span>
              <h2 className="text-5xl md:text-7xl font-serif mb-12">Design for High <br /> performance.</h2>
              <p className="text-brand-muted text-lg mb-12 leading-relaxed">
                Strategy is not a document; it's an operating system. We build the logic that drives growth, and the aesthetic that builds legacy.
              </p>
              
              <div className="grid grid-cols-2 gap-12 mb-16">
                 <div>
                    <h4 className="text-brand-primary text-4xl font-serif mb-2">98%</h4>
                    <p className="text-[9px] uppercase tracking-widest font-bold opacity-60">Retention Rate</p>
                 </div>
                 <div>
                    <h4 className="text-brand-primary text-4xl font-serif mb-2">124</h4>
                    <p className="text-[9px] uppercase tracking-widest font-bold opacity-60">Strategy Audits</p>
                 </div>
              </div>

              <Link 
                to="/about" 
                className="inline-flex items-center gap-4 bg-brand-primary text-brand-black px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:scale-105 transition-all group"
              >
                Learn Our Method <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 6: Global Intelligence CTA --- */}
      <section className="py-40 bg-brand-black relative">
         <div className="absolute inset-0 grayscale opacity-20 pointer-events-none overflow-hidden">
            <Globe size={800} className="absolute -right-1/4 -bottom-1/4 text-white/10" strokeWidth={0.5} />
         </div>
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
               <h2 className="text-5xl md:text-[80px] font-serif leading-[0.95] mb-12 tracking-tight">
                  Ready to architect <br /> your <span className="italic text-brand-primary">future?</span>
               </h2>
               <p className="text-brand-muted text-xl mb-16 uppercase tracking-[0.2em] max-w-2xl mx-auto">
                  We accept a limited number of high-stakes partnerships per quarter.
               </p>
               <Link 
                to="/contact" 
                className="inline-flex items-center gap-4 bg-brand-primary text-brand-black px-16 py-8 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:scale-105 transition-all group shadow-2xl shadow-brand-primary/20"
               >
                 Inquire Now <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
               </Link>
            </motion.div>
         </div>
      </section>

      <style>{`
        @keyframes drift {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-drift {
          animation: drift 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
