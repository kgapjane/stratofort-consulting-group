import React from "react";
import { motion } from "motion/react";
import { PRODUCTS } from "../data/products";
import { Star, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const Results: React.FC = () => {
  const caseStudies = [
    {
      id: 1,
      title: "Targeting Chronic Hyperpigmentation",
      duration: "8 Weeks",
      routine: ["Clean 01", "Bright 02", "Shield 04"],
      result: "92% Reduction in visible dark marks",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?q=80&w=1000"
    },
    {
      id: 2,
      title: "Acne Texture Refinement",
      duration: "4 Weeks",
      routine: ["Clean 01", "Correct 03", "Control 05"],
      result: "84% Reduction in active breakouts",
      image: "https://images.unsplash.com/photo-1590439474822-39dc19084f6c?q=80&w=1000"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-32">
           <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-8 block underline decoration-brand-primary underline-offset-8">Clinical Evidence</span>
           <h1 className="text-7xl md:text-9xl font-serif tracking-tighter mb-12">Provable <br/> Transformation.</h1>
           <p className="text-brand-muted uppercase text-[10px] tracking-widest font-bold max-w-lg mx-auto leading-loose">
              We stand by our molecular engineering. These are real results from our South African clinical volunteers.
           </p>
        </div>

        {/* Case Studies */}
        <section className="space-y-32 mb-48">
           {caseStudies.map((study, idx) => (
             <div key={study.id} className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className={cn("relative aspect-[4/5] rounded-[60px] overflow-hidden border border-white/5", idx % 2 === 1 && "lg:order-2")}>
                   <img src={study.image} className="w-full h-full object-cover grayscale opacity-60" alt={study.title} />
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-black to-transparent" />
                   <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                      <div className="p-8 bg-brand-surface border border-white/10 rounded-3xl backdrop-blur-md">
                         <p className="text-3xl font-serif text-brand-primary mb-1">{study.duration}</p>
                         <p className="text-[10px] uppercase font-bold tracking-widest text-brand-muted">Observed Treatment</p>
                      </div>
                   </div>
                </div>
                
                <div className={cn("space-y-10", idx % 2 === 1 && "lg:order-1")}>
                   <div className="flex gap-2">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-brand-primary text-brand-primary" />)}
                   </div>
                   <h2 className="text-5xl font-serif">{study.title}</h2>
                   <p className="text-brand-muted text-lg leading-relaxed">{study.result}</p>
                   
                   <div className="space-y-6">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-primary border-b border-brand-primary/20 pb-2 inline-block">The Clinical Routine</h4>
                      <div className="flex flex-wrap gap-4">
                         {study.routine.map(item => (
                           <span key={item} className="px-6 py-3 rounded-full border border-white/10 bg-brand-surface text-[10px] uppercase tracking-widest font-bold">
                              {item}
                           </span>
                         ))}
                      </div>
                   </div>

                   <div className="pt-8 flex gap-6">
                      <Link to="/products" className="bg-brand-primary text-brand-black px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all">Shop This Routine</Link>
                      <Link to="/routine" className="border border-white/10 px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-brand-black transition-all">Build My Own</Link>
                   </div>
                </div>
             </div>
           ))}
        </section>

        {/* Global Statistics */}
        <section className="py-32 bg-brand-surface border border-white/5 rounded-[80px] p-12 md:p-24 mb-48 text-center">
           <h3 className="text-4xl md:text-6xl font-serif mb-24">A Century of Cumulative <br/> Skin Improvement.</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="space-y-6">
                 <p className="text-6xl font-serif text-brand-primary">87%</p>
                 <p className="text-[10px] uppercase tracking-widest font-bold text-brand-muted px-8">Saw improvement in skin texture within 14 days.</p>
              </div>
              <div className="space-y-6">
                 <p className="text-6xl font-serif text-brand-primary">94%</p>
                 <p className="text-[10px] uppercase tracking-widest font-bold text-brand-muted px-8">Reported higher confidence in their skin's appearance.</p>
              </div>
              <div className="space-y-6">
                 <p className="text-6xl font-serif text-brand-primary">100%</p>
                 <p className="text-[10px] uppercase tracking-widest font-bold text-brand-muted px-8">Cruelty-free and clinically certified formulas.</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(" ");

export default Results;
