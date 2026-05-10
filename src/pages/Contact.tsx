import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Mail, Phone, MapPin, Globe, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Contact: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Strategy",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => {
      navigate("/success");
    }, 1000);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-black text-brand-text">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-brand-primary mb-8 block">Partnership Inquiry</span>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-tight mb-8">
               Start your <br />
               <span className="italic text-brand-accent/40">transformation.</span>
            </h1>
            <p className="text-brand-muted text-xl leading-relaxed max-w-xl">
               We selective with our engagements to ensure total dedication to every framework we architect. Briefly describe your enterprise challenges.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
           {/* Form */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
           >
              <form onSubmit={handleSubmit} className="space-y-10 bg-brand-surface p-12 rounded-[40px] border border-white/5">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Your Name</label>
                       <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-brand-black border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Corporate Email</label>
                       <input 
                        required
                        type="email" 
                        placeholder="john@enterprise.com"
                        className="w-full bg-brand-black border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Company</label>
                       <input 
                        required
                        type="text" 
                        placeholder="Global Corp"
                        className="w-full bg-brand-black border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Service of Interest</label>
                       <select 
                        className="w-full bg-brand-black border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all appearance-none cursor-pointer"
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                       >
                          <option>Strategy</option>
                          <option>Branding</option>
                          <option>Operations</option>
                          <option>Full Audit</option>
                       </select>
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 px-2">Strategy Overview</label>
                    <textarea 
                      rows={4}
                      placeholder="Tell us about your objectives..."
                      className="w-full bg-brand-black border border-white/10 rounded-2xl py-5 px-6 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/20 transition-all resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                 </div>

                 <button 
                  type="submit"
                  className="w-full bg-brand-primary text-brand-black py-6 rounded-2xl text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group"
                 >
                    Send Brief <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                 </button>
              </form>
           </motion.div>

           {/* Info */}
           <div className="space-y-16 py-8">
              <div className="space-y-8">
                 <h3 className="text-4xl font-serif italic">Global Intelligence Hubs</h3>
                 <div className="space-y-8">
                    <div className="flex gap-6 items-start group">
                       <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-brand-black transition-all">
                          <MapPin size={20} />
                       </div>
                       <div>
                          <h4 className="text-xl font-serif mb-1">London (HQ)</h4>
                          <p className="text-sm text-brand-muted uppercase tracking-widest">Stratofort Tower, EC2M</p>
                       </div>
                    </div>
                    <div className="flex gap-6 items-start group">
                       <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-brand-black transition-all">
                          <MapPin size={20} />
                       </div>
                       <div>
                          <h4 className="text-xl font-serif mb-1">Johannesburg</h4>
                          <p className="text-sm text-brand-muted uppercase tracking-widest">Sandton Skyways, 2196</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-8">
                 <h3 className="text-4xl font-serif italic">Direct Inquiries</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 flex items-center gap-2 underline decoration-brand-primary decoration-2 underline-offset-4">
                          Strategy Board
                       </p>
                       <p className="text-sm font-medium">advisory@stratofort.com</p>
                    </div>
                    <div className="space-y-4">
                       <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 flex items-center gap-2 underline decoration-brand-primary decoration-2 underline-offset-4">
                          General Council
                       </p>
                       <p className="text-sm font-medium">office@stratofort.com</p>
                    </div>
                 </div>
              </div>

              <div className="pt-12 border-t border-white/5 flex gap-8">
                 <div className="flex -space-x-4">
                    {[1,2,3].map(i => (
                      <div key={i} className={`w-12 h-12 rounded-full border border-brand-black bg-brand-surface relative z-${10-i} overflow-hidden`}>
                         <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="Adviser" />
                      </div>
                    ))}
                 </div>
                 <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold mb-1 opacity-60">Consulting Availability</p>
                    <p className="text-xs font-semibold text-brand-primary">Q3 Engagement Phase Open</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
