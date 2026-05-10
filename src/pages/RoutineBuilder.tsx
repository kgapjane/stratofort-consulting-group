import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, ChevronLeft, Droplets, FlaskConical, Zap, ShieldCheck } from "lucide-react";
import { getSkinRecommendation, SkinProfile } from "../services/geminiService";
import { PRODUCTS, Product } from "../data/products";
import { cn } from "../lib/utils";

interface RoutineBuilderProps {
  onAddToCart: (p: Product) => void;
}

const RoutineBuilder: React.FC<RoutineBuilderProps> = ({ onAddToCart }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<SkinProfile>({
    skinType: "",
    concern: "",
    experience: ""
  });
  const [recommendation, setRecommendation] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const skinTypes = [
    { id: "oily", label: "Oily", desc: "Shiny, visible pores, prone to breakouts" },
    { id: "dry", label: "Dry", desc: "Feeling tight, flaking, or dullness" },
    { id: "combination", label: "Combination", desc: "Oily in T-zone, dry on cheeks" },
    { id: "sensitive", label: "Sensitive", desc: "Prone to redness or irritation" },
    { id: "normal", label: "Normal", desc: "Balanced moisture and texture" }
  ];

  const concerns = [
    { id: "acne", label: "Acne & Breakouts", icon: <Droplets size={20} /> },
    { id: "hyperpigmentation", label: "Hyperpigmentation", icon: <FlaskConical size={20} /> },
    { id: "dark-marks", label: "Post-Acne Dark Marks", icon: <Zap size={20} /> },
    { id: "aging", label: "Early Signs of Aging", icon: <ShieldCheck size={20} /> },
    { id: "texture", label: "Uneven Texture", icon: <FlaskConical size={20} /> }
  ];

  const experiences = [
    { id: "beginner", label: "Complete Beginner", desc: "I'm just starting my skin journey" },
    { id: "basic", label: "Have a Basic Routine", desc: "I use a cleanser and moisturiser" },
    { id: "advanced", label: "Advanced User", desc: "I use actives, serums, and treatments" }
  ];

  const handleFinish = async (finalProfile: SkinProfile) => {
    setLoading(true);
    setStep(3);
    const res = await getSkinRecommendation(finalProfile);
    setRecommendation(res);
    setLoading(false);
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 bg-brand-black">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8"
          >
            <Sparkles size={14} /> AI Skincare Advisor
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">Discover your <span className="italic font-light">ideal</span> routine.</h1>
          <p className="text-brand-muted uppercase text-[10px] tracking-widest font-bold">Answer 3 questions to unlock clinical precision.</p>
        </div>

        <div className="relative min-h-[500px] bg-brand-surface rounded-[60px] border border-white/5 p-8 md:p-16 overflow-hidden shadow-2xl">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
             <motion.div 
              className="h-full bg-brand-primary shadow-[0_0_10px_rgba(200,169,126,0.5)]"
              animate={{ width: `${(step / 3) * 100}%` }}
             />
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary block mb-4">Step 01 / 03</span>
                  <h2 className="text-3xl md:text-4xl font-serif">How would you describe your skin type?</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {skinTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setProfile({ ...profile, skinType: type.label });
                        nextStep();
                      }}
                      className="p-8 rounded-3xl border border-white/5 bg-brand-black/40 hover:border-brand-primary/40 hover:bg-brand-surface text-left transition-all group"
                    >
                      <h4 className="font-serif text-xl mb-2 group-hover:text-brand-primary transition-colors">{type.label}</h4>
                      <p className="text-brand-muted text-xs leading-relaxed">{type.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary block mb-4">Step 02 / 03</span>
                    <h2 className="text-3xl md:text-4xl font-serif">What is your primary skin concern?</h2>
                  </div>
                  <button onClick={prevStep} className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {concerns.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setProfile({ ...profile, concern: c.label });
                        nextStep();
                      }}
                      className="p-8 rounded-3xl border border-white/5 bg-brand-black/40 hover:border-brand-primary/40 hover:bg-brand-surface text-left transition-all group flex items-start gap-6"
                    >
                      <div className="w-12 h-12 shrink-0 bg-brand-surface border border-white/5 rounded-full flex items-center justify-center text-brand-primary">
                        {c.icon}
                      </div>
                      <div>
                        <h4 className="font-serif text-xl group-hover:text-brand-primary transition-colors">{c.label}</h4>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary block mb-4">Step 03 / 03</span>
                    <h2 className="text-3xl md:text-4xl font-serif"> skincYour skincare experience level?</h2>
                  </div>
                  <button onClick={prevStep} className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors">
                    <ChevronLeft size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {experiences.map((exp) => (
                    <button
                      key={exp.id}
                      onClick={() => {
                        const final = { ...profile, experience: exp.label };
                        setProfile(final);
                        handleFinish(final);
                      }}
                      className="p-8 rounded-3xl border border-white/5 bg-brand-black/40 hover:border-brand-primary/40 hover:bg-brand-surface text-left transition-all group flex items-center justify-between"
                    >
                      <div>
                        <h4 className="font-serif text-xl mb-1 group-hover:text-brand-primary transition-colors">{exp.label}</h4>
                        <p className="text-brand-muted text-xs">{exp.desc}</p>
                      </div>
                      <ArrowRight size={20} className="text-brand-primary/40 group-hover:text-brand-primary group-hover:translate-x-2 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col pt-12"
              >
                {loading ? (
                  <div className="flex-1 flex flex-col items-center justify-center space-y-8 py-20">
                    <div className="relative">
                      <div className="w-24 h-24 border-2 border-brand-primary/20 rounded-full" />
                      <div className="absolute top-0 left-0 w-24 h-24 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
                      <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-primary animate-pulse" size={32} />
                    </div>
                    <div className="text-center space-y-2">
                       <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-primary animate-pulse">Analyzing Proximity</p>
                       <p className="font-serif text-2xl italic">Engineering the ideal protocol for your concerns...</p>
                    </div>
                  </div>
                ) : recommendation ? (
                  <div className="space-y-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/5">
                      <div className="max-w-xl">
                        <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-primary mb-4 block underline decoration-brand-primary underline-offset-8">Your Personalized HERMINA™ Ritual</span>
                        <h2 className="text-4xl md:text-5xl font-serif">Clinical Protocol</h2>
                      </div>
                      <button 
                        onClick={() => setStep(0)}
                        className="text-[10px] uppercase font-bold tracking-widest text-brand-muted hover:text-brand-primary transition-colors"
                      >
                        Retake Quiz
                      </button>
                    </div>

                    <p className="text-xl font-serif italic text-brand-accent/80 leading-relaxed border-l-2 border-brand-primary pl-8 py-2">
                      "{recommendation.rationale}"
                    </p>

                    <div className="space-y-6">
                      {recommendation.routine.map((item: any, idx: number) => {
                        const product = PRODUCTS.find(p => p.id === item.product_id || p.name.includes(item.product_name));
                        return (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-brand-black/40 border border-white/5 rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center"
                          >
                            <div className="w-10 h-10 shrink-0 bg-brand-primary text-brand-black rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-brand-primary/10">
                              0{item.step}
                            </div>
                            <div className="flex-1 text-center md:text-left">
                               <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
                                  <h4 className="font-serif text-xl font-medium">{item.product_name}</h4>
                                  <span className="px-3 py-1 bg-brand-surface rounded-full text-[9px] uppercase tracking-widest font-bold text-brand-muted border border-white/5">{item.time}</span>
                               </div>
                               <p className="text-brand-muted text-xs leading-relaxed max-w-xl">{item.reason}</p>
                            </div>
                            {product && (
                              <button 
                                onClick={() => onAddToCart(product)}
                                className="px-6 py-4 bg-brand-surface border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-brand-black transition-all"
                              >
                                Add to Bag
                              </button>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>

                    <div className="pt-8 flex justify-center">
                       <button className="bg-brand-primary text-brand-black px-16 py-6 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-brand-primary/20">
                          Add the Full Routine to Bag
                       </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 text-brand-muted">
                    <p>Failed to generate recommendation. Please try again.</p>
                    <button onClick={() => setStep(0)} className="mt-4 text-brand-primary uppercase text-xs tracking-widest font-bold">Restart</button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default RoutineBuilder;
