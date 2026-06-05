import { Search, Shield } from 'lucide-react';
import Link from 'next/link';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020617]/50 backdrop-blur-2xl border-b border-white/5 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                FollowBack Checker
              </span>
            </div>
            
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
              <span className="text-xs text-slate-400">implemented by</span>
              <a 
                href="https://www.instagram.com/_hanz_j/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-[#E1306C] transition-colors"
              >
                HanzJ <InstagramIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link href="#home" className="text-sm text-slate-300 hover:text-white transition-colors">Home</Link>
            <Link href="#export-guide" className="text-sm text-slate-300 hover:text-white transition-colors">Export Guide</Link>
            <Link href="#analyzer" className="text-sm text-slate-300 hover:text-white transition-colors">Analyzer</Link>
            <Link href="#privacy" className="text-sm text-slate-300 hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
