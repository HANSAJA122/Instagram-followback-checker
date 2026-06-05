'use client';

import { Users, UserMinus, UserCheck, UserPlus, HeartHandshake } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { AnalysisResult } from '../types';
import { motion } from 'framer-motion';

interface DashboardProps {
  result: AnalysisResult;
}

export function Dashboard({ result }: DashboardProps) {
  return (
    <div className="mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <h2 className="text-2xl font-bold">Analysis Results</h2>
        <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Processed Locally
        </div>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatsCard 
          title="Not Following Back" 
          value={result.notFollowingBack.length} 
          icon={UserMinus} 
          colorClass="text-red-400" 
          delay={0.1}
        />
        <StatsCard 
          title="I Don't Follow Back" 
          value={result.iDontFollowBack.length} 
          icon={UserCheck} 
          colorClass="text-amber-400" 
          delay={0.2}
        />
        <StatsCard 
          title="Mutuals" 
          value={result.mutuals.length} 
          icon={HeartHandshake} 
          colorClass="text-emerald-400" 
          delay={0.3}
        />
        <StatsCard 
          title="Followers" 
          value={result.followers.length} 
          icon={Users} 
          colorClass="text-primary" 
          delay={0.4}
        />
        <StatsCard 
          title="Following" 
          value={result.following.length} 
          icon={UserPlus} 
          colorClass="text-accent" 
          delay={0.5}
        />
      </div>
    </div>
  );
}
