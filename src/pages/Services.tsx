import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Globe, Layers, ShieldCheck, Zap } from "lucide-react";
import { SERVICES } from "../data/agencyData";

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-brand-primary mb-8 block">Our Expertise</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-tight tracking-tighter mb-12">
               Precision systems for <br />
               <span className="italic text-brand-accent/40">complex evolution.</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed max-w-2xl">
               Stratofort provides the high-level strategy and granular execution required to navigate modern market volatility. We don't just advise; we architect.
            </p>
          </motion.div>
        </div>

        {/* Detailed Services */}
        <div className="space-y-40">
           {SERVICES.map((service, idx) => (
             <motion.div 
               key={service.id}
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-24 items-center`}
             >
               <div className="flex-1 space-y-10">
                  <div className="flex items-center gap-6">
                     <span className="text-6xl font-serif italic text-brand-primary opacity-20">0{idx + 1}</span>
                     <h2 className="text-4xl md:text-5xl font-serif">{service.title}</h2>
                  </div>
                  
                  <p className="text-brand-muted text-lg leading-loose">
                     {service.description} We focus on the structural integrity of your brand, ensuring that every touchpoint reinforces a single, powerful narrative. 
                     Our methodology is rooted in data but driven by intuition.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                     {service.details.map((detail) => (
                       <div key={detail} className="flex items-start gap-4 group">
                          <div className="mt-1 w-5 h-5 rounded-full border border-brand-primary/40 flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-brand-black transition-all">
                             <CheckCircle2 size={12} />
                          </div>
                          <span className="text-[11px] uppercase tracking-widest font-medium opacity-80">{detail}</span>
                       </div>
                     ))}
                  </div>

                  <div className="pt-10">
                    <Link 
                      to="/contact" 
                      className="bg-brand-surface border border-white/10 px-10 py-5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:border-brand-primary transition-all flex items-center gap-4 w-fit"
                    >
                       Discuss this Vertical <ArrowRight size={16} className="text-brand-primary" />
                    </Link>
                  </div>
               </div>

               <div className="flex-1 relative group">
                  <div className="aspect-[4/3] rounded-3xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 border border-white/5">
                     <img 
                      src={`https://images.unsplash.com/photo-${1550000000000 + (idx * 10000)}?q=80&w=1200&auto=format&fit=crop`} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                     />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 border border-brand-primary/10 rounded-full animate-pulse pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-brand-surface/80 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                     <Layers size={32} strokeWidth={1} className="text-brand-primary" />
                  </div>
               </div>
             </motion.div>
           ))}
        </div>

        {/* The Protocol Section */}
        <section className="mt-60 py-32 bg-brand-surface rounded-[80px] border border-white/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-20 opacity-5">
              <Globe size={400} />
           </div>
           
           <div className="container mx-auto px-12 relative z-10">
              <div className="max-w-2xl">
                 <h2 className="text-5xl md:text-6xl font-serif mb-12">The Stratofort Protocol.</h2>
                 <p className="text-brand-muted text-lg mb-16 leading-relaxed">
                    Our engagement model is designed for depth. We don't believe in surface-level audits. 
                    We integrate into your leadership team to drive sustainable transformation.
                 </p>

                 <div className="space-y-12">
                    {[
                      { title: "Immersion", desc: "A 2-week deep dive into your operations and culture." },
                      { title: "Architecture", desc: "Designing the custom frameworks and narrative systems." },
                      { title: "Deployment", desc: "Seamless integration and rapid execution phases." }
                    ].map((step, idx) => (
                      <div key={step.title} className="flex gap-8 group">
                         <div className="text-4xl font-serif italic text-brand-primary/20 group-hover:text-brand-primary transition-colors">0{idx + 1}</div>
                         <div>
                            <h4 className="text-xl font-serif mb-2">{step.title}</h4>
                            <p className="text-brand-muted text-sm">{step.desc}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        {/* CTA */}
        <div className="mt-40 text-center">
           <h2 className="text-4xl md:text-6xl font-serif mb-12 tracking-tight">Ready for a Strategic Audit?</h2>
           <Link 
            to="/contact" 
            className="inline-flex items-center gap-4 bg-white text-brand-black px-16 py-8 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-brand-primary transition-all group"
           >
              Book Consultation <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
