'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  count: number;
}

export function ConfirmModal({ isOpen, onClose, onConfirm, count }: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[var(--color-card)] border border-[var(--color-card-border)] p-6 rounded-2xl z-[101] shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 text-amber-400">
                <AlertTriangle className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold mb-2">Open Multiple Profiles?</h3>
              
              <p className="text-slate-300 mb-4">
                You are about to open <strong className="text-white">{count}</strong> Instagram profiles in new tabs.
              </p>
              
              <div className="bg-white/5 rounded-lg p-3 mb-6 text-sm text-slate-400 w-full">
                Your browser may block multiple tabs from opening at once. 
                {count > 10 && " We recommend opening profiles in small batches (less than 10) to avoid this."}
              </div>

              <div className="flex gap-3 w-full">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={onConfirm}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white transition-colors font-medium shadow-lg shadow-primary/20"
                >
                  Open {count} Tabs
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
