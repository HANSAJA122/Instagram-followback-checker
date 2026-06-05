'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Lock, UploadCloud } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-16 px-4 relative z-10">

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
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-white bg-primary/80 backdrop-blur-md hover:bg-primary border border-white/20 rounded-2xl font-bold transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] overflow-hidden hover:-translate-y-1"
          >
            <UploadCloud className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Upload ZIP File</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          
          <a
            href="#export-guide"
            className="glass-button inline-flex items-center justify-center gap-2 px-8 py-4 text-slate-200 font-medium hover:-translate-y-1"
          >
            Guide Me to Export Data
            <ArrowRight className="w-4 h-4" />
          </a>

        </motion.div>
      </div>
    </section>
  );
}
