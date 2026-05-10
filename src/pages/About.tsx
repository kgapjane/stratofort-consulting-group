import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Target, Shield, Compass, Zap, Globe } from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black overflow-hidden text-brand-text">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <section className="relative mb-48">
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute -top-32 -right-32 w-[600px] h-[600px] border border-brand-primary/10 rounded-full animate-spin-slow pointer-events-none"
          />

          <div className="max-w-4xl relative z-10">
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-brand-primary mb-8 block underline decoration-brand-primary underline-offset-8">Our Strategic Genesis</span>
            <h1 className="text-[10vw] md:text-[8vw] font-serif leading-[0.9] tracking-tighter">
              Architecture for <br/>
              <span className="italic font-light text-brand-accent/40">high-stakes evolution.</span>
            </h1>
          </div>
        </section>

        {/* The Philosophy & Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
           <div className="relative aspect-square rounded-[80px] overflow-hidden border border-white/5 order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200" 
                className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 transition-all duration-1000"
                alt="Stratofort Headquarters"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                 <p className="text-2xl font-serif italic text-brand-accent mb-6 leading-relaxed">"We don't just advise; we build the narrative systems that define industries."</p>
                 <div className="flex gap-4">
                    <span className="text-[9px] uppercase tracking-widest font-bold border border-white/20 px-3 py-1 rounded">EST. 2018</span>
                    <span className="text-[9px] uppercase tracking-widest font-bold border border-white/20 px-3 py-1 rounded">GLOBAL ADVISORY</span>
                 </div>
              </div>
           </div>
           
           <div className="space-y-12 order-1 lg:order-2">
              <h2 className="text-5xl md:text-6xl font-serif leading-tight">The Stratofort Ethos.</h2>
              <p className="text-lg text-brand-muted leading-relaxed">
                Founded at the intersection of management science and visual storytelling, Stratofort was born out of a necessity for strategic clarity in an era of digital noise. We recognized that the world's most successful enterprises aren't just built on logic—they are built on narrative dominance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="p-10 bg-brand-surface border border-white/5 rounded-[40px] hover:border-brand-primary/20 transition-all group">
                    <Target className="text-brand-primary mb-6 transition-transform group-hover:scale-110" size={32} strokeWidth={1} />
                    <h4 className="font-serif text-2xl mb-4">Precision First</h4>
                    <p className="text-[11px] text-brand-muted leading-relaxed uppercase tracking-widest opacity-60">We eliminate market noise. Every move we suggest is mathematically weighted and narratively sound.</p>
                 </div>
                 <div className="p-10 bg-brand-surface border border-white/5 rounded-[40px] hover:border-brand-primary/20 transition-all group">
                    <Shield className="text-brand-primary mb-6 transition-transform group-hover:scale-110" size={32} strokeWidth={1} />
                    <h4 className="font-serif text-2xl mb-4">Legacy Bound</h4>
                    <p className="text-[11px] text-brand-muted leading-relaxed uppercase tracking-widest opacity-60">We don't chase quarters. We build frameworks that sustain enterprise value across decades.</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Foundational Pillars */}
        <section className="py-32 bg-brand-surface border border-white/5 rounded-[80px] p-12 md:p-24 mb-48 overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
              <Globe size={800} className="absolute -top-1/4 -left-1/4" strokeWidth={0.5} />
           </div>
           
           <div className="text-center mb-24 relative z-10">
              <h3 className="text-5xl md:text-7xl font-serif mb-6 tracking-tighter">Our Operational Pillars</h3>
              <p className="text-brand-muted text-lg tracking-[0.2em] font-medium uppercase">How we architect excellence</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
              {[
                { title: "Radical Clarity", icon: <Zap size={32} />, desc: "Stripping away complexity until only the core strategic advantage remains." },
                { title: "Iterative Logic", icon: "IL", desc: "A constant feedback loop of data and intuition to refine the enterprise path." },
                { title: "Global Scale", icon: <Globe size={32} />, desc: "Frameworks designed for seamless deployment across international jurisdictions." }
              ].map((pillar, idx) => (
                <div key={idx} className="text-center group">
                  <div className="w-24 h-24 mx-auto bg-brand-black border border-white/10 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-brand-primary transition-all duration-500">
                    <div className="text-brand-primary text-2xl font-serif">
                       {typeof pillar.icon === 'string' ? pillar.icon : pillar.icon}
                    </div>
                  </div>
                  <h4 className="font-serif text-3xl mb-6">{pillar.title}</h4>
                  <p className="text-sm text-brand-muted leading-relaxed max-w-[280px] mx-auto opacity-70 italic">{pillar.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Founding Partner Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center pb-32">
           <div className="space-y-12">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary">The Advisory Board</span>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">Directed by <br /> <span className="text-brand-accent/40 italic">Global intellect.</span></h2>
              <p className="text-brand-muted text-lg leading-loose">
                 Stratofort is led by a collective of strategic architects, financial analysts, and creative directors who have previously engineered success for Tier-1 consulting firms. 
                 We left the legacy houses to build something more agile, more precise, and more honest.
              </p>
              <div className="flex gap-12 pt-8 border-t border-white/10">
                 <div>
                    <h4 className="text-3xl font-serif mb-1">Marcus Thorne</h4>
                    <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-primary">Principal Architect</p>
                 </div>
                 <div>
                    <h4 className="text-3xl font-serif mb-1">Elias Vance</h4>
                    <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-primary">Strategic Counsel</p>
                 </div>
              </div>
           </div>
           
           <div className="relative">
              <div className="aspect-[3/4] rounded-[60px] overflow-hidden grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 border border-white/10">
                 <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Partner" />
              </div>
              <div className="absolute -bottom-10 -left-10 p-12 bg-brand-surface rounded-[40px] border border-white/10 max-w-xs shadow-2xl">
                 <p className="text-lg font-serif italic mb-4 leading-relaxed">"True strategy is felt before it is understood. It is the undercurrent of authority."</p>
                 <ArrowRight size={24} className="text-brand-primary" />
              </div>
           </div>
        </section>

        <section className="text-center py-40 border-t border-white/5">
           <h2 className="text-6xl md:text-[10vw] font-serif mb-16 mix-blend-overlay opacity-10 uppercase tracking-tighter font-black select-none">Obsidian Standard</h2>
           <p className="text-brand-muted italic text-3xl font-serif max-w-4xl mx-auto mb-16 leading-relaxed">
             "Stratofort is the silent engine behind some of the world's most elegant corporate transformations."
           </p>
           <Link 
            to="/contact" 
            className="inline-flex items-center gap-6 bg-brand-primary text-brand-black px-16 py-8 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:scale-105 transition-all group"
           >
              Begin an Engagement <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </section>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default About;
