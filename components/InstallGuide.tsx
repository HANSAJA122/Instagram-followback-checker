'use client';

import { useState, useEffect } from 'react';
import { Download, Monitor, Smartphone, Share2, SmartphoneNfc } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function InstallGuide() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsStandalone(true);
    }

    // Check OS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    // Check share capability
    if (typeof navigator.share !== 'undefined') {
      setCanShare(true);
    }

    // Capture install prompt
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else if (isIOS) {
      setShowIosGuide(true);
    } else {
      alert("App installation is not supported or already installed in this browser.");
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'FollowBack Checker',
          text: 'Privacy-safe Instagram follower analyzer. Works entirely in your browser!',
          url: window.location.href,
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
    } catch (e) {
      // User cancelled share or failed
    }
  };

  if (isStandalone) return null; // Don't show if already installed

  return (
    <section className="py-20 px-4 relative z-10">
      <div className="absolute inset-0 bg-primary/5 blur-[150px] opacity-30 rounded-full w-[800px] h-[300px] left-1/2 -translate-x-1/2 -top-[150px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Use FollowBack Checker on any device</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Use it directly in your browser on PC, or install it on your phone like an app for quick access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PC Card */}
          <div className="glass-card-light p-6 text-center hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/20 text-blue-400 shadow-[inset_0_0_10px_rgba(59,130,246,0.2)]">
              <Monitor className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Desktop / Laptop</h3>
            <p className="text-sm text-slate-400">
              Simply open this website in Chrome, Edge, Safari, or Firefox. No installation required.
            </p>
          </div>

          {/* Android Card */}
          <div className="glass-card-light p-6 text-center hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 text-emerald-400 shadow-[inset_0_0_10px_rgba(16,185,129,0.2)]">
              <SmartphoneNfc className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Android</h3>
            <div className="text-sm text-slate-400 text-left space-y-2 inline-block">
              <p>1. Open this website in Chrome</p>
              <p>2. Tap the three-dot menu ⋮</p>
              <p>3. Tap "Install app" or "Add to Home screen"</p>
            </div>
          </div>

          {/* iPhone Card */}
          <div className="glass-card-light p-6 text-center hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-slate-200/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-200/20 text-slate-200 shadow-[inset_0_0_10px_rgba(226,232,240,0.1)]">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">iPhone (iOS)</h3>
            <div className="text-sm text-slate-400 text-left space-y-2 inline-block">
              <p>1. Open this website in Safari</p>
              <p>2. Tap the Share button</p>
              <p>3. Tap "Add to Home Screen"</p>
              <p>4. Tap Add in top right</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          {(deferredPrompt || isIOS) && (
            <button
              onClick={handleInstallClick}
              className="group relative px-8 py-4 bg-primary/80 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] w-full sm:w-auto justify-center hover:-translate-y-1"
            >
              <Download className="w-5 h-5" />
              Install App Now
            </button>
          )}

          <button
            onClick={handleShare}
            className="glass-button px-8 py-4 text-white font-bold flex items-center gap-3 w-full sm:w-auto justify-center hover:-translate-y-1"
          >
            <Share2 className="w-5 h-5" />
            {canShare ? 'Share App' : 'Copy Link'}
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 text-sm text-slate-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Installed app mode still processes everything locally on your device. Your Instagram export is never uploaded.
          </p>
        </div>

        {/* iOS Manual Guide Overlay */}
        <AnimatePresence>
          {showIosGuide && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-6 bg-slate-800 border border-slate-700 rounded-2xl p-6 max-w-sm mx-auto text-center"
            >
              <p className="mb-4">To install on iOS, tap the <strong className="text-white bg-white/10 px-2 py-1 rounded mx-1">Share</strong> button at the bottom of Safari, then scroll down and tap <strong className="text-white">Add to Home Screen</strong>.</p>
              <button onClick={() => setShowIosGuide(false)} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors">Got it</button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
