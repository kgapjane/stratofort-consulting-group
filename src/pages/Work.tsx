import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Filter, ChevronRight } from "lucide-react";
import { CASE_STUDIES } from "../data/agencyData";

const Work: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(CASE_STUDIES.map(s => s.category))];

  const filteredWork = filter === "All" 
    ? CASE_STUDIES 
    : CASE_STUDIES.filter(s => s.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-brand-primary mb-8 block">Selected Archive</span>
              <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-tight relative">
                Proof of <br />
                <span className="italic text-brand-accent/40">Performance.</span>
              </h1>
            </motion.div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-4 pb-4">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setFilter(cat)}
                 className={`text-[10px] uppercase tracking-widest px-6 py-3 rounded-full border transition-all ${
                   filter === cat 
                    ? "bg-brand-primary border-brand-primary text-brand-black font-bold" 
                    : "border-white/10 hover:border-brand-primary/40 text-brand-muted hover:text-brand-text"
                 }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <AnimatePresence mode="popLayout">
            {filteredWork.map((study, idx) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl mb-8 bg-brand-surface border border-white/5">
                   <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                   />
                   <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-all duration-500" />
                   
                   <div className="absolute top-8 right-8">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500">
                         <ArrowRight size={20} />
                      </div>
                   </div>
                </div>

                <div className="flex justify-between items-start">
                   <div>
                      <div className="flex items-center gap-4 mb-4">
                         <span className="text-[9px] uppercase tracking-widest font-bold text-brand-primary">{study.category}</span>
                         <span className="w-8 h-[1px] bg-white/10" />
                         <span className="text-[9px] uppercase tracking-widest font-bold opacity-30">{study.year}</span>
                      </div>
                      <h3 className="text-4xl font-serif mb-4 group-hover:translate-x-2 transition-transform duration-500">{study.title}</h3>
                   </div>
                </div>
                <p className="text-brand-muted text-sm max-w-md leading-relaxed">
                   {study.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* The Impact Section */}
        <div className="mt-60 grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
           <div className="lg:col-span-1">
              <h2 className="text-4xl font-serif mb-8 italic">The scale of <br /> our impact.</h2>
              <p className="text-brand-muted text-sm leading-loose">
                 We measure success not just in deliverables, but in the sustainable growth and market resilience of our clients. 
                 Every engagement is a legacy in the making.
              </p>
           </div>
           
           <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: "Markets Reached", value: "34+" },
                { label: "Capital Raised", value: "$1.2B" },
                { label: "Enterprises Scaled", value: "80+" }
              ].map((stat) => (
                <div key={stat.label} className="bg-brand-surface p-12 rounded-[40px] border border-white/5 hover:border-brand-primary/20 transition-all text-center">
                   <p className="text-5xl font-serif text-brand-primary mb-4">{stat.value}</p>
                   <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">{stat.label}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Final CTA */}
        <div className="mt-60 py-32 bg-gradient-to-br from-brand-surface to-brand-black rounded-[60px] border border-white/5 text-center">
           <h2 className="text-4xl md:text-6xl font-serif mb-12 tracking-tight">Interested in the Process?</h2>
           <Link 
            to="/contact" 
            className="inline-flex items-center gap-6 bg-brand-primary text-brand-black px-12 py-6 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-white transition-all group"
           >
              Request Full Portfolio <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
           </Link>
        </div>
      </div>
    </div>
  );
};

export default Work;
