import React, { useState } from "react";
import { X, ShoppingBag, ArrowRight, Trash2, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../data/products";
import { Link } from "react-router-dom";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Product[];
  onRemove: (id: string) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cart, onRemove }) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const freeShippingThreshold = 350;
  const deliveryFee = subtotal < freeShippingThreshold ? 100 : 0;
  const grandTotal = subtotal + deliveryFee;
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    // Group items by ID to count quantities for the summary
    const groupedItems = cart.reduce((acc: Record<string, { name: string; quantity: number; price: number }>, item) => {
      if (!acc[item.id]) {
        acc[item.id] = { name: item.name, quantity: 1, price: item.price };
      } else {
        acc[item.id].quantity += 1;
      }
      return acc;
    }, {});

    const cartList = Object.values(groupedItems)
      .map(item => `• ${item.name} (x${item.quantity}) - R${(item.price * item.quantity).toFixed(2)}`)
      .join('%0A');
    
    const phoneNumber = "27639920418";
    const deliveryText = deliveryFee === 0 
      ? `Delivery: *FREE (Orders over R350)*` 
      : `Delivery Fee: R${deliveryFee.toFixed(2)}`;
    
    const message = `*HERMINA™ LAB ORDER*%0A` +
                    `_Origin: Letshedi Business Park_%0A` +
                    `--------------------------%0A` +
                    `${cartList}%0A` +
                    `--------------------------%0A` +
                    `Subtotal: R${subtotal.toFixed(2)}%0A` +
                    `${deliveryText}%0A` +
                    `*Grand Total: R${grandTotal.toFixed(2)}*%0A%0A` +
                    `I am ready to proceed with my order.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-black border-l border-white/10 z-[110] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-brand-surface">
              <div className="flex items-center gap-4">
                <ShoppingBag size={20} className="text-brand-primary" />
                <h2 className="text-xl font-serif tracking-tight">Your Selection ({cart.length})</h2>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Free Shipping Bar */}
            <div className="bg-brand-primary px-8 py-3">
              <p className="text-[10px] uppercase font-bold text-brand-black tracking-widest text-center mb-2">
                {subtotal >= freeShippingThreshold 
                  ? "Congratulations! You qualify for Free Delivery" 
                  : `Add R${freeShippingThreshold - subtotal} more for Free Delivery`}
              </p>
              <div className="h-1 bg-brand-black/10 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${progress}%` }}
                   className="h-full bg-brand-black" 
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-brand-surface rounded-full flex items-center justify-center border border-white/5">
                    <ShoppingBag size={32} strokeWidth={1} className="text-brand-muted" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl mb-2">Your bag is empty</h3>
                    <p className="text-brand-muted text-xs uppercase tracking-widest leading-loose">
                      Choose engineered correction<br />for visible results.
                    </p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="bg-brand-primary text-brand-black px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6 group animate-in fade-in slide-in-from-right duration-500">
                    <Link to={`/products/${item.slug}`} onClick={onClose} className="w-24 h-24 shrink-0 bg-brand-surface rounded-lg overflow-hidden border border-white/5 group-hover:border-brand-primary/30 transition-colors">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </Link>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <Link to={`/products/${item.slug}`} onClick={onClose} className="font-serif text-lg leading-tight hover:text-brand-primary transition-colors">
                            {item.name}
                          </Link>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-brand-muted hover:text-brand-danger transition-colors"
                          >
                            <Trash2 size={16} strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-brand-muted mb-2">{item.category}</p>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-brand-primary font-mono text-sm">R{item.price}</span>
                        <div className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Qty: 1</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 bg-brand-surface border-t border-white/10 space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-brand-muted">
                    <span>Subtotal</span>
                    <span className="font-mono">R{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-brand-muted">
                    <span>Delivery</span>
                    <span className="font-mono">
                      {deliveryFee === 0 ? "FREE" : `R${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  
                  {subtotal < freeShippingThreshold && (
                    <div className="text-center py-1">
                      <p className="text-[10px] uppercase font-bold tracking-[0.15em]" style={{ color: '#B8860B' }}>
                        Add R{(freeShippingThreshold - subtotal).toFixed(2)} more for free delivery!
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between text-lg font-serif">
                    <span>Grand Total</span>
                    <span className="text-brand-primary">R{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <motion.button 
                  onClick={handleWhatsAppCheckout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-brand-primary text-brand-black py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 group overflow-hidden relative transition-all shadow-lg shadow-brand-primary/20"
                >
                  <MessageSquare size={16} className="text-brand-black/50" />
                  <span>Order via WhatsApp</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-[10px] text-center text-brand-muted leading-relaxed uppercase tracking-widest px-4">
                  Your ritual selection will be sent via encrypted message. We will provide payment verification details once received.
                </p>
                
                <div className="flex justify-center gap-6 opacity-30">
                   {/* Payment icons would go here */}
                   <span className="text-[8px] tracking-widest font-bold border border-white px-2 py-1 uppercase rounded">PAYFAST</span>
                   <span className="text-[8px] tracking-widest font-bold border border-white px-2 py-1 uppercase rounded">PAYFLEX</span>
                   <span className="text-[8px] tracking-widest font-bold border border-white px-2 py-1 uppercase rounded">PEACH</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
