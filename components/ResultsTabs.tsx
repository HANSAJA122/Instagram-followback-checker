'use client';

import { cn } from '../lib/utils';

export type TabType = 'notFollowingBack' | 'iDontFollowBack' | 'mutuals' | 'followers' | 'following' | 'alreadyChecked';

interface ResultsTabsProps {
  activeTab: TabType;
  onChange: (tab: TabType) => void;
  counts: Record<TabType, { remaining: number; checked: number; total: number }>;
}

export function ResultsTabs({ activeTab, onChange, counts }: ResultsTabsProps) {
  const tabs: { id: TabType; label: string; color: string }[] = [
    { id: 'notFollowingBack', label: 'Not Following Back', color: 'bg-red-500/10 text-red-400 border-red-500/20' },
    { id: 'iDontFollowBack', label: "I Don't Follow Back", color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { id: 'mutuals', label: 'Mutuals', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { id: 'followers', label: 'All Followers', color: 'bg-primary/10 text-primary border-primary/20' },
    { id: 'following', label: 'All Following', color: 'bg-accent/10 text-accent border-accent/20' },
    { id: 'alreadyChecked', label: 'Already Checked', color: 'bg-slate-500/10 text-slate-400 border-slate-500/20' },
  ];

  return (
    <div className="flex flex-nowrap overflow-x-auto hide-scrollbar gap-2 mb-6 border-b border-white/10 pb-4">
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        const countData = counts[tab.id];
        if (!countData) return null;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border flex items-center shadow-sm",
              isActive 
                ? `${tab.color} backdrop-blur-md shadow-inner` 
                : "bg-white/[0.02] text-slate-400 border-white/5 hover:bg-white/[0.08] hover:text-slate-200"
            )}
          >
            {tab.label}
            <span className={cn(
              "ml-2 px-2 py-0.5 rounded-full text-xs flex items-center gap-1",
              isActive ? "bg-black/20" : "bg-white/10"
            )}>
              {tab.id === 'alreadyChecked' ? (
                countData.total
              ) : (
                <>
                  <span>{countData.remaining}</span>
                  {countData.checked > 0 && (
                    <span className="text-slate-500" title={`${countData.checked} checked`}>
                      / {countData.total}
                    </span>
                  )}
                </>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
