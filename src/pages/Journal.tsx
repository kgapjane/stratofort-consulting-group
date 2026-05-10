import React from "react";
import { PRODUCTS } from "../data/products";
import { ArrowRight, BookOpen, Clock, Tag } from "lucide-react";
import { Link } from "react-router-dom";

const Journal: React.FC = () => {
  const articles = [
    {
       id: 1,
       category: "Education",
       title: "The Molecular Science of Hyperpigmentation in the SA Sun",
       excerpt: "Understanding how Southern Hemisphere UV intensity triggers melanocyte hyperactivity and how to neutralize it.",
       date: "May 12, 2026",
       readTime: "8 min read",
       image: "https://images.unsplash.com/photo-1579154212624-9df2496a8497?q=80&w=1000"
    },
    {
       id: 2,
       category: "Routine",
       title: "Active Stacking: How to Layer Acids Without Irritation",
       excerpt: "A clinical guide to combining Vitamin C, Retinol, and AHAs for maximum dermal correction without the burn.",
       date: "May 05, 2026",
       readTime: "12 min read",
       image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000"
    },
    {
       id: 3,
       category: "Ingredient Spotlight",
       title: "Alpha Arbutin: The Natural Gold Standard for Brightening",
       excerpt: "Why we chose Alpha Arbutin over Hydroquinone for long-term safety and efficacy in our H-Bright line.",
       date: "April 28, 2026",
       readTime: "6 min read",
       image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <section className="mb-32 flex flex-col items-center text-center">
           <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-8 block underline decoration-brand-primary underline-offset-8">HERMINA™ Journal</span>
           <h1 className="text-7xl md:text-9xl font-serif tracking-tighter mb-12">Skin <br/><span className="italic font-light">Intelligence.</span></h1>
           <p className="text-brand-muted uppercase text-[10px] tracking-widest font-bold max-w-lg leading-loose">
              Deep dives into dermatology, formulation science, and the rituals of self-correction.
           </p>
        </section>

        {/* Featured Article */}
        <section className="mb-48 group cursor-pointer relative overflow-hidden rounded-[80px] border border-white/5 aspect-[16/9] lg:aspect-[21/9]">
           <img src="https://images.unsplash.com/photo-1552668693-d07c8e00cea1?q=80&w=2000" className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-[2s]" alt="Featured" />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
           <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-24">
              <div className="max-w-3xl space-y-8">
                 <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest text-brand-primary">
                    <span className="flex items-center gap-2"><Tag size={14} /> NEW EDUCATION</span>
                    <span className="flex items-center gap-2"><Clock size={14} /> 15 MIN READ</span>
                 </div>
                 <h2 className="text-4xl md:text-6xl font-serif leading-tight">The Future of Dermal Delivery: <br className="hidden md:block" /> Encapsulation Technology.</h2>
                 <p className="text-brand-text/60 text-lg md:text-xl font-serif italic max-w-xl">Why time-released molecules are the secret to irritation-free performance in chronic skin correction.</p>
                 <button className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.4em] border-b border-brand-primary pb-2 hover:gap-6 transition-all">Read This Article <ArrowRight size={16} /></button>
              </div>
           </div>
        </section>

        {/* Article Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-48">
           {articles.map(article => (
             <div key={article.id} className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-[40px] overflow-hidden border border-white/5 mb-8">
                   <img src={article.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt={article.title} />
                </div>
                <div className="space-y-6">
                   <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-brand-muted">
                      <span>{article.category}</span>
                      <span>{article.date}</span>
                   </div>
                   <h3 className="text-3xl font-serif leading-snug group-hover:text-brand-primary transition-colors">{article.title}</h3>
                   <p className="text-brand-muted text-sm leading-relaxed line-clamp-3">{article.excerpt}</p>
                   <div className="flex items-center gap-2 text-[9px] uppercase font-bold tracking-widest text-brand-primary">
                      <span>READ MORE</span>
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                   </div>
                </div>
             </div>
           ))}
        </section>

        {/* Newsletter Teaser */}
        <section className="py-32 bg-brand-surface rounded-[60px] border border-white/5 p-12 md:p-24 text-center">
           <div className="max-w-2xl mx-auto space-y-12">
              <BookOpen className="text-brand-primary mx-auto" size={48} strokeWidth={1} />
              <h2 className="text-4xl md:text-6xl font-serif">Curated skin intelligence. <br/> Delivered to your inbox.</h2>
              <p className="text-brand-muted text-lg font-serif italic leading-relaxed">Join 50,000+ subscribers receiving bi-weekly clinical insights, ingredient deep-dives, and early access to HERMINA drops.</p>
              <form className="relative max-w-md mx-auto group">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full bg-brand-black border border-white/10 rounded-full py-5 px-8 text-[10px] tracking-widest focus:outline-none focus:border-brand-primary transition-all"
                />
                <button 
                  type="submit" 
                  className="absolute right-2 top-2 w-11 h-11 bg-brand-primary text-brand-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <ArrowRight size={18} />
                </button>
              </form>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Journal;
