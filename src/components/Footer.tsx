import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, Twitter, Mail, ArrowRight } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <Link to="/" className="text-3xl font-serif tracking-tighter mb-8 block font-medium">STRATOFORT</Link>
            <p className="text-brand-muted text-sm leading-relaxed mb-8 max-w-xs">
              Precision-engineered branding and strategy for high-performance enterprises.
              <br /><br />
              <span className="text-white">Unit 8, Stratofort Tower, Financial District.</span>
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-brand-black transition-all">
                <Linkedin size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-brand-black transition-all">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-brand-black transition-all">
                <Twitter size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary mb-8 underline underline-offset-8">Expertise</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Strategy</Link></li>
              <li><Link to="/services" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Operations</Link></li>
              <li><Link to="/services" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Creatives</Link></li>
              <li><Link to="/work" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Case Studies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary mb-8 underline underline-offset-8">Corporate</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Our Ethos</Link></li>
              <li><Link to="/about" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Advisory Board</Link></li>
              <li><Link to="/work" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Global Impact</Link></li>
              <li><Link to="/contact" className="text-xs uppercase tracking-widest hover:text-brand-primary transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-primary mb-8 underline underline-offset-8">Inquiries</h4>
            <p className="text-brand-muted text-xs uppercase tracking-widest mb-6 leading-loose">
              Subscribe to the Stratofort Quarterly for insights on global markets.
            </p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="CORPORATE EMAIL" 
                className="w-full bg-brand-surface border border-white/10 rounded-full py-4 px-6 text-[10px] tracking-widest focus:outline-none focus:border-brand-primary transition-all"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-1.5 w-10 h-10 bg-brand-primary text-brand-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted">
            © 2026 STRATOFORT ADVISORY GROUP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-brand-muted">
            <Link to="/terms" className="hover:text-brand-primary">Terms</Link>
            <Link to="/privacy" className="hover:text-brand-primary">Privacy</Link>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-[8px] uppercase tracking-[0.2em] font-bold border border-white/20 px-2 py-1 rounded">ISO 9001</span>
             <span className="text-[8px] uppercase tracking-[0.2em] font-bold border border-white/20 px-2 py-1 rounded">GDPR COMPLIANT</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
