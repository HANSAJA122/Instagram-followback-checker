import { ShieldAlert } from 'lucide-react';

export function PrivacyNotice() {
  return (
    <section id="privacy" className="py-12 px-4 border-t border-white/10 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
          <ShieldAlert className="w-8 h-8 text-emerald-400" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4">Your Privacy is Guaranteed</h2>
        
        <p className="text-slate-400 leading-relaxed mb-6">
          This app does <strong className="text-white">not</strong> collect, upload, sell, or store your Instagram data. 
          Your ZIP file is processed entirely locally within your browser's memory and disappears when you close the tab.
        </p>

        <div className="inline-block bg-red-500/10 border border-red-500/20 rounded-xl px-6 py-3">
          <p className="text-red-400 text-sm font-medium">
            ⚠️ Warning: Never enter your Instagram password into third-party follower checker websites.
          </p>
        </div>
      </div>
    </section>
  );
}
