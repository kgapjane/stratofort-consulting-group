import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS, CONCERNS } from "../data/products";
import ProductCard from "../components/ProductCard";
import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";

interface ConcernPageProps {
  onAddToCart: (p: any) => void;
}

const ConcernPage: React.FC<ConcernPageProps> = ({ onAddToCart }) => {
  const { id } = useParams();
  
  const concern = useMemo(() => CONCERNS.find(c => c.id === id), [id]);
  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.concerns.includes(concern?.name || ''));
  }, [concern]);

  if (!concern) return <div className="h-screen flex items-center justify-center font-serif">Concern Not Found</div>;

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
            <div className="max-w-xl">
               <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
              >
                Targeted Correction
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-serif tracking-tighter mb-8">{concern.name}</h1>
              <p className="text-xl md:text-2xl font-serif italic text-brand-accent/80 leading-relaxed">
                {concern.description}
              </p>
            </div>
            <div className="lg:pb-8 flex justify-end">
               <div className="p-10 bg-brand-surface rounded-[40px] border border-white/5 max-w-sm space-y-6">
                  <Sparkles size={32} className="text-brand-primary" />
                  <h4 className="font-serif text-2xl">Clinical Approach</h4>
                  <p className="text-brand-muted text-xs leading-relaxed uppercase tracking-widest font-bold">
                    For {concern.name}, we focus on stabilizing the dermal barrier while introducing active correction at the molecular level.
                  </p>
               </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="mb-48">
          <div className="flex justify-between items-center mb-16">
             <h2 className="text-3xl font-serif">Engineered Solutions</h2>
             <span className="text-[10px] uppercase tracking-widest font-bold text-brand-muted">{relatedProducts.length} Products Found</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
            {relatedProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </section>

        {/* Routine Teaser */}
        <section className="bg-brand-surface rounded-[60px] p-12 md:p-24 border border-white/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-primary/5 to-transparent pointer-events-none" />
           <div className="max-w-2xl relative z-10">
              <h3 className="text-4xl md:text-6xl font-serif mb-8">A multi-step approach <br/> to {concern.name}.</h3>
              <p className="text-brand-muted text-lg mb-12 italic font-serif">Single products provide correction. Routines provide transformation.</p>
              <Link 
                to="/routine" 
                className="inline-flex items-center gap-4 bg-brand-primary text-brand-black px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all group"
              >
                Build My {concern.name} Routine <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
        </section>
      </div>
    </div>
  );
};

export default ConcernPage;
