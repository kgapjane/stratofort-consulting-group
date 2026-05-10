import React from "react";
import { cn } from "../lib/utils";

interface ScientificBadgeProps {
  label: string;
  value: string;
  className?: string;
}

const ScientificBadge: React.FC<ScientificBadgeProps> = ({ label, value, className }) => {
  return (
    <div className={cn("flex flex-col border-l-2 border-brand-primary pl-5 py-2 bg-gradient-to-r from-brand-primary/10 to-transparent rounded-r-xl", className)}>
      <span className="text-[7px] uppercase tracking-[0.5em] font-black text-brand-muted mb-1 opacity-70">{label}</span>
      <span className="font-mono text-[10px] text-brand-primary uppercase tracking-[0.1em] font-bold">{value}</span>
    </div>
  );
};

export default ScientificBadge;
