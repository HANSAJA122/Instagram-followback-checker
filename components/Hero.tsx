'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Lock, UploadCloud } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-16 px-4 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <Lock className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-slate-300">100% Client-Side Processing</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Check who doesn't follow you back — <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">safely</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          No password. No API. No scraping. Upload your Instagram export ZIP and analyze everything locally in your browser.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#analyzer"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-white bg-primary hover:bg-primary-hover rounded-xl font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] overflow-hidden"
          >
            <UploadCloud className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Upload ZIP File</span>
          </a>
          
          <a
            href="#export-guide"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-medium transition-colors"
          >
            Guide Me to Export Data
            <ArrowRight className="w-4 h-4" />
          </a>

        </motion.div>
      </div>
    </section>
  );
}
