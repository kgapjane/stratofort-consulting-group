import React from "react";
import { CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Success: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 bg-brand-black flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-brand-surface p-12 md:p-24 rounded-[60px] border border-brand-primary/20 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent" />
        
        <div className="flex justify-center mb-10">
          <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center border border-brand-primary/20">
            <CheckCircle size={48} className="text-brand-primary" strokeWidth={1} />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Transmission <br /> <span className="italic text-brand-accent/40">Secured.</span></h1>
        <p className="text-brand-muted text-lg mb-12 uppercase tracking-[0.2em] leading-loose max-w-md mx-auto">
          Your strategic inquiry has been encrypted and routed to our advisory board. 
          Expect a response within 24 business hours.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link 
            to="/" 
            className="bg-brand-primary text-brand-black px-10 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all hover:scale-105"
          >
            <span>Return Hub</span>
            <ArrowRight size={16} />
          </Link>
          <div className="flex items-center justify-center gap-3 text-brand-muted text-[10px] uppercase tracking-widest font-bold">
            <ShieldCheck size={14} className="text-brand-primary" />
            <span>Priority Routing Active</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Success;
