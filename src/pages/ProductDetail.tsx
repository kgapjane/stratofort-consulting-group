import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { motion, AnimatePresence } from "motion/react";
import { Star, ShieldCheck, Truck, RefreshCw, Lock, ArrowRight, Minus, Plus, ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
import ScientificBadge from "../components/ScientificBadge";

interface ProductDetailProps {
  onAddToCart: (p: any) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState("benefits");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = useMemo(() => PRODUCTS.find(p => p.slug === slug), [slug]);

  if (!product) return <div className="h-screen flex items-center justify-center font-serif">Product Not Found</div>;

  const images = [product.image, product.hoverImage, "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000", "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=1000"];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-black">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold mb-12 opacity-40">
          <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
          <span className="w-1 h-1 bg-white rounded-full" />
          <Link to="/products" className="hover:text-brand-primary transition-colors">Selection</Link>
          <span className="w-1 h-1 bg-white rounded-full" />
          <span className="text-brand-text/60">{product.name}</span>
        </nav>

        {/* Top Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Thumbnails */}
            <div className="hidden md:flex md:col-span-2 flex-col gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "aspect-square rounded-xl overflow-hidden border-2 transition-all",
                    selectedImage === idx ? "border-brand-primary" : "border-transparent opacity-40 hover:opacity-100"
                  )}
                >
                  <img src={img} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="md:col-span-10 relative aspect-square bg-brand-surface rounded-[40px] overflow-hidden border border-white/5">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  src={images[selectedImage]}
                  className="w-full h-full object-cover"
                  alt={product.name}
                />
              </AnimatePresence>
              {product.bestSeller && (
                <div className="absolute top-8 left-8 bg-brand-primary text-brand-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-2xl">
                  Bestseller
                </div>
              )}
            </div>
          </div>

          {/* Right: Purchase Info */}
          <div className="lg:col-span-5 flex flex-col pt-4">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary mb-6 block underline-offset-8 underline decoration-brand-primary">
               Condition Targeted: {product.concerns[0]}
            </span>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 leading-tight font-medium uppercase tracking-tighter">{product.name}</h1>
            
            <div className="flex items-center gap-12 mb-8">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-brand-primary text-brand-primary" />)}
                </div>
                <span className="text-[10px] font-bold tracking-widest text-brand-muted">Verified results (248)</span>
              </div>
              <ScientificBadge label="Batch" value="HER-2026-X" />
            </div>

            <p className="text-brand-muted text-lg leading-relaxed mb-12 font-light">
              {product.fullDescription}
            </p>

            <div className="mb-12">
               <span className="text-[9px] uppercase tracking-widest font-bold text-brand-muted block mb-4">Investment</span>
               <div className="flex items-baseline gap-6 font-mono">
                  <span className="text-5xl text-brand-primary">R{product.price}</span>
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest max-w-[120px]">Or R{Math.round(product.price / 3)} x 3 with Payflex.</p>
               </div>
            </div>

            {/* Quantity and Cart */}
            <div className="space-y-6 mb-12">
               <div className="flex gap-4">
                  <div className="flex items-center bg-brand-surface rounded-full border border-white/10 px-6 py-4">
                     <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-brand-muted hover:text-white transition-colors"><Minus size={16} /></button>
                     <span className="w-12 text-center font-mono font-bold">{quantity}</span>
                     <button onClick={() => setQuantity(q => q + 1)} className="text-brand-muted hover:text-white transition-colors"><Plus size={16} /></button>
                  </div>
                  <button 
                   onClick={() => onAddToCart(product)}
                   className="flex-1 bg-brand-primary text-brand-black rounded-full font-bold uppercase tracking-[0.2em] text-xs transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 overflow-hidden group relative"
                  >
                     <span className="relative z-10">Add to Protocol</span>
                     <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                     <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </button>
               </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/5 opacity-60">
              <div className="flex items-center gap-4">
                 <Truck size={18} className="text-brand-primary" />
                 <span className="text-[9px] uppercase tracking-widest leading-normal">Fast SA Delivery <br/>Over R800</span>
              </div>
              <div className="flex items-center gap-4">
                 <RefreshCw size={18} className="text-brand-primary" />
                 <span className="text-[9px] uppercase tracking-widest leading-normal">30-Day Dermal <br/>Guaranty</span>
              </div>
              <div className="flex items-center gap-4">
                 <Lock size={18} className="text-brand-primary" />
                 <span className="text-[9px] uppercase tracking-widest leading-normal">Secure Clinical <br/>Transactions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Details Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 pt-32 border-t border-white/5">
           <div className="lg:col-span-4 sticky top-32 h-fit space-y-4">
              {["benefits", "ingredients", "usage", "results"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "w-full text-left py-6 px-10 rounded-[30px] text-[10px] uppercase tracking-[0.4em] font-bold transition-all border",
                    activeTab === tab 
                      ? "bg-brand-primary text-brand-black border-brand-primary shadow-xl shadow-brand-primary/10" 
                      : "bg-brand-surface text-brand-muted border-white/5 hover:border-white/20"
                  )}
                >
                  {tab}
                </button>
              ))}

              <div className="p-10 bg-brand-primary/5 rounded-[40px] border border-brand-primary/10 mt-12">
                 <ShieldCheck className="text-brand-primary mb-6" size={32} />
                 <h4 className="font-serif text-2xl mb-4">Clinician Note</h4>
                 <p className="text-brand-text/60 text-xs leading-relaxed italic">
                   "This specific formulation was designed to counteract the effects of high-intensity Southern Hemisphere UV rays on melanocyte stability."
                 </p>
              </div>
           </div>

           <div className="lg:col-span-8 min-h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-16"
                >
                  {activeTab === "benefits" && (
                    <div className="space-y-12">
                       <h2 className="text-5xl font-serif">Engineered clinical benefits.</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          {product.benefits.map((b, i) => (
                             <div key={i} className="flex gap-6 group">
                                <span className="w-10 h-10 shrink-0 bg-brand-surface rounded-full flex items-center justify-center font-mono border border-white/5 group-hover:bg-brand-primary group-hover:text-brand-black transition-all">
                                  0{i+1}
                                </span>
                                <p className="text-lg font-serif italic text-brand-text/90">{b}</p>
                             </div>
                          ))}
                       </div>
                    </div>
                  )}

                  {activeTab === "ingredients" && (
                    <div className="space-y-12">
                       <h2 className="text-5xl font-serif">Molecular composition.</h2>
                       <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary">Active Ingredients & Engineering Purpose</p>
                       <div className="space-y-1">
                          {product.ingredients.map((ing, i) => (
                             <div key={i} className="py-8 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                                <h4 className="font-serif text-2xl font-light text-brand-primary group-hover:translate-x-2 transition-transform">{ing.name}</h4>
                                <span className="text-[10px] uppercase tracking-widest text-brand-muted font-bold md:text-right max-w-xs">{ing.function}</span>
                             </div>
                          ))}
                       </div>
                       <button className="text-[10px] uppercase font-bold tracking-widest underline underline-offset-4 text-brand-muted hover:text-brand-text">View Full INCI List</button>
                    </div>
                  )}

                  {activeTab === "usage" && (
                    <div className="space-y-12">
                       <h2 className="text-5xl font-serif">Protocol application.</h2>
                       <div className="space-y-8">
                          {product.howToUse.map((step, i) => (
                             <div key={i} className="flex gap-10 items-start">
                                <div className="text-xs font-mono font-bold text-brand-primary border-b border-brand-primary pb-1">STEP 0{i+1}</div>
                                <p className="text-brand-text/80 text-lg leading-relaxed font-light">{step}</p>
                             </div>
                          ))}
                       </div>
                    </div>
                  )}

                  {activeTab === "results" && (
                    <div className="space-y-12">
                       <h2 className="text-5xl font-serif">Proven efficacy studies.</h2>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="bg-brand-surface p-10 rounded-3xl border border-white/5">
                             <p className="text-4xl font-serif text-brand-primary mb-2">91%</p>
                             <p className="text-[10px] uppercase tracking-widest font-bold leading-relaxed text-brand-muted">Saw visible reduction in dark marked within 28 days of consistent application.</p>
                          </div>
                          <div className="bg-brand-surface p-10 rounded-3xl border border-white/5">
                             <p className="text-4xl font-serif text-brand-primary mb-2">100%</p>
                             <p className="text-[10px] uppercase tracking-widest font-bold leading-relaxed text-brand-muted">Non-irritating result in dermatology patch testing (Stage 3 Clinical Trials).</p>
                          </div>
                       </div>
                       <div className="aspect-video bg-brand-surface rounded-3xl overflow-hidden border border-white/5">
                          <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1000" className="w-full h-full object-cover grayscale opacity-50" alt="" />
                       </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
           </div>
        </div>

        {/* Social Proof Review Teaser */}
        <div className="mt-48 pt-32 border-t border-white/5 text-center">
           <h3 className="text-[10vw] font-serif leading-[0.8] mb-16 tracking-tighter mix-blend-overlay opacity-10 uppercase">Clinical Evidence</h3>
           <div className="max-w-2xl mx-auto space-y-12">
              <div className="flex justify-center gap-2 text-brand-primary">
                 {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
              </div>
              <p className="text-4xl font-serif italic text-brand-accent/90">"The texture is superior to anything I've imported. It works for our climate."</p>
              <div className="flex flex-col items-center gap-1">
                 <span className="text-[10px] uppercase tracking-widest font-bold">Sarah D. • CAPE TOWN</span>
                 <span className="text-[9px] uppercase tracking-widest text-brand-success font-bold">Verified Result</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
