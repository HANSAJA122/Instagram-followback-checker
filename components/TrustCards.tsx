'use client';

import { motion } from 'framer-motion';
import { LockKeyhole, Cpu, ServerOff, UserMinus } from 'lucide-react';

const cards = [
  {
    icon: LockKeyhole,
    title: 'No Instagram Password',
    description: 'We never ask for your login details. You authenticate securely via Instagrams official Accounts Center.',
    color: 'text-emerald-400'
  },
  {
    icon: Cpu,
    title: 'ZIP Processed Locally',
    description: 'Your export ZIP file is unzipped and analyzed entirely using your devices processing power.',
    color: 'text-primary'
  },
  {
    icon: ServerOff,
    title: 'No Data Stored',
    description: 'We do not have a database. Your follower and following lists never touch our servers.',
    color: 'text-accent'
  },
  {
    icon: UserMinus,
    title: 'Manual Unfollow Only',
    description: 'Automated unfollowing leads to bans. We give you a safe list to review and unfollow manually.',
    color: 'text-amber-400'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function TrustCards() {
  return (
    <section className="py-16 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-[var(--color-card)] border border-[var(--color-card-border)] rounded-2xl p-6 backdrop-blur-sm hover:bg-white/[0.08] transition-colors"
              >
                <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/10 ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
