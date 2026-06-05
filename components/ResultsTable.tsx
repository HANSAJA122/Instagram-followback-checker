'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { InstagramUser } from '../types';
import { Search, ExternalLink, Copy, Download, Check, EyeOff, RotateCcw, Trash2, ExternalLink as LinkIcon } from 'lucide-react';
import { exportToCSV } from '../lib/csvExport';
import { ConfirmModal } from './ConfirmModal';
import { motion, AnimatePresence } from 'framer-motion';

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

interface UserRowProps {
  user: InstagramUser;
  isSelected: boolean;
  activeTab?: string;
  copiedUser: string | null;
  onSelect: (username: string) => void;
  onRestore: (username: string) => void;
  onManualCheck: (username: string) => void;
  onCopy: (username: string) => void;
  onOpenProfile: (username: string) => void;
}

const UserRow = React.memo(function UserRow({
  user, isSelected, activeTab, copiedUser, onSelect, onRestore, onManualCheck, onCopy, onOpenProfile
}: UserRowProps) {
  return (
    <li
      className={`glass-row flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 ${
        isSelected ? 'bg-primary/20 border-primary/30 shadow-inner' : ''
      }`}
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(user.username)}
          className="w-4 h-4 rounded border-white/20 bg-black/20 text-primary focus:ring-primary focus:ring-offset-background"
        />
        <div className="flex flex-col">
          <span className="font-medium text-slate-200">{user.username}</span>
          {user.timestamp && (
            <span className="text-xs text-slate-500">
              {activeTab === 'alreadyChecked' ? 'Checked on ' : ''}
              {new Date(user.timestamp * 1000).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
        {activeTab === 'alreadyChecked' ? (
          <button
            onClick={() => onRestore(user.username)}
            className="p-3 sm:p-2 flex-1 sm:flex-none justify-center text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10 rounded-xl sm:rounded-lg transition-colors flex items-center gap-2 text-sm sm:text-xs font-medium min-h-[44px]"
            title="Restore User"
          >
            <RotateCcw className="w-4 h-4" /> <span>Restore</span>
          </button>
        ) : (
          <button
            onClick={() => onManualCheck(user.username)}
            className="p-3 sm:p-2 flex-1 sm:flex-none justify-center text-slate-400 hover:text-white hover:bg-white/10 rounded-xl sm:rounded-lg transition-colors flex items-center gap-1 text-sm sm:text-xs min-h-[44px]"
            title="Mark as Checked (Hide)"
          >
            <EyeOff className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        )}

        <button
          onClick={() => onCopy(user.username)}
          className="p-3 sm:p-2 flex-1 sm:flex-none justify-center text-slate-400 hover:text-white hover:bg-white/10 rounded-xl sm:rounded-lg transition-colors flex items-center justify-center min-h-[44px]"
          title="Copy Username"
        >
          {copiedUser === user.username ? <Check className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-400" /> : <Copy className="w-5 h-5 sm:w-4 sm:h-4" />}
        </button>
        <button
          onClick={() => onOpenProfile(user.username)}
          className="p-3 sm:p-2 flex-1 sm:flex-none justify-center text-slate-400 hover:text-[#E1306C] hover:bg-[#E1306C]/10 rounded-xl sm:rounded-lg transition-colors flex items-center justify-center min-h-[44px]"
          title="Open Profile on Instagram"
        >
          <InstagramIcon className="w-5 h-5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </li>
  );
});

interface ResultsTableProps {
  users: InstagramUser[];
  title: string;
  activeTab?: string;
  onCheckUsers?: (usernames: string[]) => void;
  onRestoreUsers?: (usernames: string[]) => void;
  onClearCheckedHistory?: () => void;
}

export function ResultsTable({ users, title, activeTab, onCheckUsers, onRestoreUsers, onClearCheckedHistory }: ResultsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [copiedUser, setCopiedUser] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(100);

  const [autoHide, setAutoHide] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const filteredUsers = useMemo(() => {
    return users
      .filter(user => user.username.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (sortOrder === 'asc') return a.username.localeCompare(b.username);
        return b.username.localeCompare(a.username);
      });
  }, [users, searchTerm, sortOrder]);

  const visibleUsers = useMemo(() => {
    return filteredUsers.slice(0, visibleCount);
  }, [filteredUsers, visibleCount]);

  // Reset selection and visible count when tab changes
  useEffect(() => {
    setSelectedUsers(new Set());
    setVisibleCount(100);
  }, [activeTab]);

  // Reset visible count on search
  useEffect(() => {
    setVisibleCount(100);
  }, [searchTerm]);

  const handleSelectAll = useCallback(() => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.username)));
    }
  }, [selectedUsers.size, filteredUsers]);

  const handleSelect = useCallback((username: string) => {
    setSelectedUsers(prev => {
      const newSelected = new Set(prev);
      if (newSelected.has(username)) newSelected.delete(username);
      else newSelected.add(username);
      return newSelected;
    });
  }, []);

  const copyToClipboard = useCallback((username: string) => {
    navigator.clipboard.writeText(username);
    setCopiedUser(username);
    setTimeout(() => setCopiedUser(null), 2000);
  }, []);

  const openProfile = useCallback((username: string) => {
    window.open(`https://www.instagram.com/${username}/`, '_blank', 'noopener,noreferrer');
    if (autoHide && activeTab !== 'alreadyChecked' && onCheckUsers) {
      onCheckUsers([username]);
      showToast('Profile opened and moved to Already Checked');
    }
  }, [autoHide, activeTab, onCheckUsers, showToast]);

  const handleOpenProfiles = () => {
    if (selectedUsers.size === 0) return;
    
    if (selectedUsers.size > 1) {
      setIsModalOpen(true);
    } else {
      openSelectedTabs();
    }
  };

  const openSelectedTabs = () => {
    const arr = Array.from(selectedUsers);
    arr.forEach(username => {
      window.open(`https://www.instagram.com/${username}/`, '_blank', 'noopener,noreferrer');
    });
    
    if (autoHide && activeTab !== 'alreadyChecked' && onCheckUsers) {
      onCheckUsers(arr);
      showToast('Selected users moved to Already Checked.');
    }
    
    setIsModalOpen(false);
    setSelectedUsers(new Set());
  };

  const handleExportCSV = () => {
    try {
      exportToCSV(filteredUsers, `${title.replace(/\s+/g, '_').toLowerCase()}_export`);
    } catch (err) {
      const isMobile = /iphone|ipad|ipod|android/i.test(navigator.userAgent);
      if (isMobile) {
        showToast('CSV Export may be limited on this mobile device.');
      } else {
        showToast('Failed to export CSV.');
      }
    }
  };

  const handleManualCheck = useCallback((username: string) => {
    if (onCheckUsers) {
      onCheckUsers([username]);
      showToast('Moved to Already Checked');
    }
  }, [onCheckUsers, showToast]);

  const handleRestore = useCallback((username: string) => {
    if (onRestoreUsers) {
      onRestoreUsers([username]);
      showToast('User restored');
    }
  }, [onRestoreUsers, showToast]);

  const handleRestoreSelected = () => {
    if (onRestoreUsers && selectedUsers.size > 0) {
      onRestoreUsers(Array.from(selectedUsers));
      showToast(`${selectedUsers.size} users restored`);
      setSelectedUsers(new Set());
    }
  };

  const handleClearHistory = () => {
    if (onClearCheckedHistory) {
      onClearCheckedHistory();
      showToast('Checked history cleared');
    }
    setIsClearModalOpen(false);
  };

  const loadMore = useCallback(() => {
    setVisibleCount(prev => prev + 100);
  }, []);

  return (
    <div className="glass-panel-heavy overflow-hidden flex flex-col h-[600px] relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white px-4 py-2 rounded-lg shadow-xl border border-white/10 text-sm flex items-center gap-2 whitespace-nowrap"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toolbar */}
      <div className="p-4 border-b border-white/10 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/[0.02]">
        <div className="relative w-full md:w-64 flex flex-col gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search usernames..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black/20 border border-white/10 rounded-xl focus:outline-none focus:border-white/30 focus:bg-white/5 text-sm transition-all backdrop-blur-md"
            />
          </div>
          
          {activeTab !== 'alreadyChecked' && (
            <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer pl-1">
              <input 
                type="checkbox" 
                checked={autoHide} 
                onChange={(e) => setAutoHide(e.target.checked)}
                className="w-3 h-3 rounded border-white/20 bg-black/20 text-primary focus:ring-primary focus:ring-offset-background"
              />
              Auto-hide after opening profile
            </label>
          )}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar flex-wrap">
          <button
            onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
            className="glass-button px-3 py-2 text-sm whitespace-nowrap"
          >
            Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
          </button>
          
          <button
            onClick={handleExportCSV}
            className="glass-button px-3 py-2 text-sm flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4" /> Export
          </button>

          {activeTab === 'alreadyChecked' ? (
            <>
              <button
                onClick={handleRestoreSelected}
                disabled={selectedUsers.size === 0}
                className="px-4 py-2 text-sm bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded-lg hover:bg-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" /> Restore Selected ({selectedUsers.size})
              </button>
              <button
                onClick={() => setIsClearModalOpen(true)}
                className="px-4 py-2 text-sm bg-red-500/20 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            </>
          ) : (
            <button
              onClick={handleOpenProfiles}
              disabled={selectedUsers.size === 0}
              className="px-4 py-2 text-sm bg-primary/80 backdrop-blur-md border border-white/20 text-white rounded-xl hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 whitespace-nowrap shadow-lg"
            >
              <ExternalLink className="w-4 h-4" /> Open Selected ({selectedUsers.size})
            </button>
          )}
        </div>
      </div>

      {/* Select All Bar */}
      <div className="px-6 py-3 border-b border-white/5 flex items-center gap-4 bg-black/10">
        <input
          type="checkbox"
          checked={filteredUsers.length > 0 && selectedUsers.size === filteredUsers.length}
          onChange={handleSelectAll}
          className="w-4 h-4 rounded border-white/20 bg-black/20 text-primary focus:ring-primary focus:ring-offset-background"
        />
        <span className="text-sm text-slate-400">
          {selectedUsers.size > 0 ? `${selectedUsers.size} selected` : 'Select all'}
        </span>
        {selectedUsers.size > 0 && (
          <button 
            onClick={() => setSelectedUsers(new Set())}
            className="text-xs text-slate-500 hover:text-white ml-2 transition-colors"
          >
            Clear selection
          </button>
        )}
        
        {activeTab !== 'alreadyChecked' && (
          <span className="ml-auto text-xs text-slate-500">Remaining users only. Checked users are hidden.</span>
        )}
      </div>

      {/* Table Body */}
      <div className="flex-1 overflow-y-auto p-2">
        {filteredUsers.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500">
            <Search className="w-12 h-12 mb-4 opacity-20" />
            <p>No users found</p>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <ul className="space-y-1">
              {visibleUsers.map((user) => (
                <UserRow
                  key={user.username}
                  user={user}
                  isSelected={selectedUsers.has(user.username)}
                  activeTab={activeTab}
                  copiedUser={copiedUser}
                  onSelect={handleSelect}
                  onRestore={handleRestore}
                  onManualCheck={handleManualCheck}
                  onCopy={copyToClipboard}
                  onOpenProfile={openProfile}
                />
              ))}
            </ul>
            {visibleCount < filteredUsers.length && (
              <div className="py-6 flex justify-center mt-4">
                <button
                  onClick={loadMore}
                  className="glass-button px-6 py-3 text-sm font-semibold text-white flex items-center gap-2 hover:-translate-y-1 transition-all"
                >
                  Load More ({filteredUsers.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={openSelectedTabs}
        count={selectedUsers.size}
      />
      
      {/* Clear History Confirmation Modal */}
      {isClearModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-panel-heavy p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold mb-2">Clear Checked History?</h3>
            <p className="text-slate-400 mb-6 text-sm">
              This will unhide all previously checked users and restore them to their original tabs. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setIsClearModalOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClearHistory}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition-colors"
              >
                Yes, Clear History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
