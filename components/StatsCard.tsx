'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  colorClass: string;
  delay?: number;
}

export function StatsCard({ title, value, icon: Icon, colorClass, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className="glass-card-light p-6 relative overflow-hidden group hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
    >
      {/* Hover gradient effect */}
      <div className={cn(
        "absolute -right-12 -top-12 w-32 h-32 rounded-full blur-[60px] opacity-30 group-hover:opacity-60 transition-opacity duration-500",
        colorClass.replace('text-', 'bg-')
      )} />

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h4 className="text-4xl font-bold text-white tracking-tight">{value}</h4>
        </div>
        <div className={cn("p-3 rounded-xl bg-white/5 border border-white/10", colorClass)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
}
