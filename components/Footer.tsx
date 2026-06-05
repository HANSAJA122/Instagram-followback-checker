import { Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white/[0.02] backdrop-blur-xl border-t border-white/5 py-12 mt-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            FollowBack Checker
          </span>
        </div>
        
        <p className="text-slate-400 text-sm text-center md:text-left">
          Privacy-first Instagram analyzer. Processed entirely in your browser.
        </p>
        
        <div className="flex gap-6">
          <a href="#privacy" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#export-guide" className="text-sm text-slate-400 hover:text-white transition-colors">Guide</a>
        </div>
      </div>
    </footer>
  );
}
