import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ShoppingBag, Star } from "lucide-react";
import { Product } from "../data/products";
import { cn } from "../lib/utils";

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn("group flex flex-col h-full", className)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-brand-surface rounded-2xl overflow-hidden border border-white/5 mb-6 group">
        <Link to={`/products/${product.slug}`} className="block h-full">
          {/* Main Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-0"
          />
          {/* Hover Image */}
          <img
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 scale-110 group-hover:scale-100 opacity-0 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          {product.bestSeller && (
            <span className="bg-brand-primary text-brand-black text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-md shadow-lg shadow-brand-primary/20">
              <Star size={10} fill="currentColor" /> Best Seller
            </span>
          )}
          <span className="bg-brand-black/60 text-brand-primary text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-brand-primary/30 backdrop-blur-md">
            Protocol: {product.concerns[0]}
          </span>
        </div>

        {/* Quick Add Overlay */}
        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-0 left-0 right-0 py-5 bg-brand-primary text-brand-black text-[10px] uppercase font-bold tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center gap-2 hover:bg-brand-text active:scale-95"
        >
          <ShoppingBag size={14} /> Quick Add to Bag
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-1">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-muted mb-2">{product.category}</p>
            <Link to={`/products/${product.slug}`} className="block">
              <h3 className="font-serif text-2xl group-hover:text-brand-primary transition-colors leading-tight">
                {product.name}
              </h3>
            </Link>
          </div>
          <span className="font-mono text-sm text-brand-primary font-bold">R{product.price}</span>
        </div>
        
        <p className="text-brand-muted text-xs leading-relaxed line-clamp-2 mb-6">
          {product.description}
        </p>

        <div className="mt-auto flex items-center gap-6 pt-4 border-t border-white/5">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className={cn("fill-brand-primary text-brand-primary", i === 4 && "opacity-40")} />
            ))}
          </div>
          <span className="text-[9px] uppercase tracking-widest font-bold text-brand-muted">248 REVIEWS</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
