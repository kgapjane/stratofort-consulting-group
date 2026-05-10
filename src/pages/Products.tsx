import React, { useState, useMemo } from "react";
import { PRODUCTS, CONCERNS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { SlidersHorizontal, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface ProductsProps {
  onAddToCart: (p: any) => void;
}

const Products: React.FC<ProductsProps> = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filters = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.concerns).flat()))];

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") return PRODUCTS;
    return PRODUCTS.filter(p => p.concerns.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-brand-black">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
          >
            <Sparkles size={14} /> Full Collection
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 tracking-tighter">The HERMINA Protocol.</h1>
          <p className="text-brand-muted uppercase text-[10px] tracking-widest font-bold max-w-md mx-auto">
             Clinically engineered solutions for acne, hyperpigmentation & dark marks.
          </p>
        </div>

        {/* Desktop Filter Sidebar / Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 space-y-12 h-fit sticky top-32">
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-primary mb-8 underline decoration-brand-primary underline-offset-8">Filter by Concern</h4>
              <div className="flex flex-col gap-4">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={cn(
                      "text-sm uppercase tracking-widest text-left py-2 transition-all border-l-2 pl-4",
                      activeFilter === filter 
                        ? "border-brand-primary text-brand-primary font-bold" 
                        : "border-transparent text-brand-muted hover:text-brand-text hover:border-white/20"
                    )}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 bg-brand-surface rounded-3xl border border-white/5 space-y-4">
               <h5 className="font-serif text-xl">Routine Builder</h5>
               <p className="text-xs text-brand-muted leading-relaxed">Don't know what to choose? Let our clinical AI build your bespoke routine.</p>
               <button className="text-[10px] uppercase tracking-widest font-bold text-brand-primary border-b border-brand-primary/40 pb-1 hover:border-brand-primary transition-all">Start Quiz →</button>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden flex justify-between items-center mb-8 bg-brand-surface p-6 rounded-2xl border border-white/5">
             <span className="text-[10px] uppercase tracking-widest font-bold">{filteredProducts.length} Results</span>
             <button 
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-brand-primary text-brand-black px-6 py-3 rounded-full"
             >
              <SlidersHorizontal size={14} /> Filter
             </button>
          </div>

          {/* Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-32 border border-white/5 rounded-[40px] bg-brand-surface">
                <p className="font-serif text-2xl italic opacity-50">No products match your criteria. Try widening your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer Placeholder (Simpler for now) */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm z-[100]"
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="fixed bottom-0 left-0 right-0 bg-brand-surface z-[110] p-10 rounded-t-[40px] space-y-10"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-3xl">Filter By Concern</h3>
                <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {filters.map(filter => (
                  <button
                    key={filter}
                    onClick={() => { setActiveFilter(filter); setIsFilterOpen(false); }}
                    className={cn(
                      "py-4 rounded-xl border transition-all text-xs uppercase tracking-widest font-bold",
                      activeFilter === filter 
                        ? "bg-brand-primary text-brand-black border-brand-primary" 
                        : "border-white/10 text-brand-text active:bg-white/5"
                    )}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const X = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </svg>
);

export default Products;
