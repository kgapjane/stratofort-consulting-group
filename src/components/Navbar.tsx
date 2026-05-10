import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled 
          ? "bg-brand-black/90 backdrop-blur-md py-4 border-b border-white/5" 
          : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-serif tracking-tighter flex items-center gap-2 group"
        >
          <span className="w-8 h-8 rounded-full border border-brand-primary flex items-center justify-center p-1 group-hover:bg-brand-primary group-hover:text-brand-black transition-all">
            <span className="text-[10px] font-bold">S</span>
          </span>
          <span className="font-medium tracking-tight">STRATOFORT</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-[11px] uppercase tracking-[0.3em] font-medium transition-all relative group",
                location.pathname === link.path ? "text-brand-primary" : "text-brand-text/60 hover:text-brand-text"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-[1px] bg-brand-primary transition-all duration-300",
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          
          <Link 
            to="/contact" 
            className="ml-4 bg-white text-brand-black px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary transition-colors flex items-center gap-2 group"
          >
            Start a Consult
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-brand-text p-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 bg-brand-black z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <Link to="/" className="text-xl font-serif tracking-tighter" onClick={() => setIsMobileMenuOpen(false)}>
                STRATOFORT
              </Link>
              <button 
                className="p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={32} strokeWidth={1} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-10 mt-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-5xl font-serif italic hover:text-brand-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto border-t border-white/5 pt-8 flex flex-col gap-4">
              <p className="text-brand-muted uppercase text-[10px] tracking-[0.4em]">© 2026 STRATOFORT ADVISORY</p>
              <p className="text-brand-muted uppercase text-[10px] tracking-[0.4em]">Strategy & Consulting</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
