'use client';

import { useState, useEffect } from 'react';
import { ZipUploader } from './ZipUploader';
import { ManualJsonUploader } from './ManualJsonUploader';
import { FolderUploader } from './FolderUploader';
import { Dashboard } from './Dashboard';
import { ResultsTabs, TabType } from './ResultsTabs';
import { ResultsTable } from './ResultsTable';
import { AnalysisResult, CheckedUser, InstagramUser } from '../types';
import { parseInstagramZip } from '../lib/zipParser';
import { parseInstagramFolder, getFilesFromDataTransfer } from '../lib/folderParser';
import { parseInstagramFile, compareUsers } from '../lib/instagramParser';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings2, FileJson, FileCode2, FolderOpen, FileArchive, FileText, CheckCircle2, AlertTriangle, LayoutGrid } from 'lucide-react';
import { cn } from '../lib/utils';

type UploadTab = 'folder' | 'zip' | 'manual';

export function Analyzer() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>();
  
  const [activeUploadTab, setActiveUploadTab] = useState<UploadTab>('zip');
  
  const [uploadStats, setUploadStats] = useState<{
    type: 'Folder' | 'ZIP' | 'Manual';
    followersCount: number;
    followingFound: boolean;
    format: 'JSON' | 'HTML' | 'Mixed';
    scanned: number;
    ignored: number;
  } | null>(null);

  const [formatDetected, setFormatDetected] = useState<'JSON' | 'HTML' | null>(null);
  
  // Manual upload state
  const [followersContent, setFollowersContent] = useState<{content: string, name: string} | null>(null);
  const [followingContent, setFollowingContent] = useState<{content: string, name: string} | null>(null);

  const [activeTab, setActiveTab] = useState<TabType>('notFollowingBack');

  const [checkedUsers, setCheckedUsers] = useState<CheckedUser[]>([]);

  // Load checked users on mount
  useEffect(() => {
    const stored = localStorage.getItem('followback_checked_users');
    if (stored) {
      try {
        setCheckedUsers(JSON.parse(stored));
      } catch (e) {}
    }
  }, []);

  const saveCheckedUsers = (users: CheckedUser[]) => {
    setCheckedUsers(users);
    localStorage.setItem('followback_checked_users', JSON.stringify(users));
  };

  const handleZipUpload = async (file: File) => {
    setIsProcessing(true);
    setError(undefined);
    setResult(null);
    setFormatDetected(null);
    setUploadStats(null);
    
    await new Promise(resolve => setTimeout(resolve, 500));

    const parseResult = await parseInstagramZip(file);
    
    setIsProcessing(false);
    if (parseResult.success && parseResult.result) {
      setResult(parseResult.result);
      setFormatDetected(parseResult.format || null);
      setUploadStats({
        type: 'ZIP',
        followersCount: parseResult.detectedFiles?.followers.length || 0,
        followingFound: !!parseResult.detectedFiles?.following,
        format: parseResult.format || 'JSON',
        scanned: parseResult.detectedFiles?.followers.length ? parseResult.detectedFiles.followers.length + 1 : 0,
        ignored: 0
      });
      setActiveTab('notFollowingBack');
    } else {
      setError(parseResult.error || 'Unknown error occurred during parsing.');
    }
  };

  const handleFolderUpload = async (files: File[]) => {
    setIsProcessing(true);
    setError(undefined);
    setResult(null);
    setFormatDetected(null);
    setUploadStats(null);
    
    await new Promise(resolve => setTimeout(resolve, 500));

    const parseResult = await parseInstagramFolder(files);
    
    setIsProcessing(false);
    if (parseResult.success && parseResult.result) {
      setResult(parseResult.result);
      setFormatDetected(parseResult.format || null);
      setUploadStats({
        type: 'Folder',
        followersCount: parseResult.detectedFiles?.followers.length || 0,
        followingFound: !!parseResult.detectedFiles?.following,
        format: parseResult.format || 'JSON',
        scanned: parseResult.stats?.scanned || 0,
        ignored: parseResult.stats?.ignored || 0
      });
      setActiveTab('notFollowingBack');
    } else {
      setError(parseResult.error || 'Unknown error occurred during folder parsing.');
    }
  };

  const handleManualAnalyze = () => {
    if (!followersContent || !followingContent) return;
    
    try {
      const followers = parseInstagramFile(followersContent.content, followersContent.name, 'followers');
      const following = parseInstagramFile(followingContent.content, followingContent.name, 'following');
      const comparison = compareUsers(followers, following);
      
      const isHtml = followersContent.name.endsWith('.html') || followersContent.name.endsWith('.htm');
      const format = isHtml ? 'HTML' : 'JSON';

      setResult(comparison);
      setFormatDetected(format);
      setUploadStats({
        type: 'Manual',
        followersCount: 1,
        followingFound: true,
        format: format,
        scanned: 2,
        ignored: 0
      });
      setActiveTab('notFollowingBack');
      setError(undefined);
    } catch (e) {
      setError('Failed to parse manual files. Please check the format.');
    }
  };

  const handleClear = () => {
    setResult(null);
    setError(undefined);
    setFormatDetected(null);
    setFollowersContent(null);
    setFollowingContent(null);
    setUploadStats(null);
  };

  const getActiveTabUsers = () => {
    if (!result) return [];
    
    if (activeTab === 'alreadyChecked') {
      return checkedUsers.map(cu => ({
        username: cu.username,
        normalizedUsername: cu.username.toLowerCase(),
        profileUrl: `https://www.instagram.com/${cu.username}/`,
        timestamp: cu.checkedAt
      }));
    }

    const currentTabList = result[activeTab];
    const checkedSet = new Set(checkedUsers.map(u => u.username));
    return currentTabList.filter(u => !checkedSet.has(u.username));
  };

  const getTabCounts = (): Record<TabType, { remaining: number; checked: number; total: number }> => {
    if (!result) return { 
      notFollowingBack: { remaining: 0, checked: 0, total: 0 }, 
      iDontFollowBack: { remaining: 0, checked: 0, total: 0 }, 
      mutuals: { remaining: 0, checked: 0, total: 0 }, 
      followers: { remaining: 0, checked: 0, total: 0 }, 
      following: { remaining: 0, checked: 0, total: 0 }, 
      alreadyChecked: { remaining: 0, checked: 0, total: 0 } 
    };

    const checkedSet = new Set(checkedUsers.map(u => u.username));
    
    const countCategory = (users: InstagramUser[]) => {
      const total = users.length;
      const checked = users.filter(u => checkedSet.has(u.username)).length;
      return { total, checked, remaining: total - checked };
    };

    return {
      notFollowingBack: countCategory(result.notFollowingBack),
      iDontFollowBack: countCategory(result.iDontFollowBack),
      mutuals: countCategory(result.mutuals),
      followers: countCategory(result.followers),
      following: countCategory(result.following),
      alreadyChecked: { remaining: 0, checked: 0, total: checkedUsers.length }
    };
  };

  const handleCheckUsers = (usernames: string[], sourceTab: string) => {
    const now = Math.floor(Date.now() / 1000);
    const newChecked = usernames.map(u => ({ username: u, sourceTab, checkedAt: now }));
    
    // Filter out if already checked to avoid duplicates
    const existingNames = new Set(checkedUsers.map(u => u.username));
    const toAdd = newChecked.filter(u => !existingNames.has(u.username));
    
    if (toAdd.length > 0) {
      saveCheckedUsers([...checkedUsers, ...toAdd]);
    }
  };

  const handleRestoreUsers = (usernames: string[]) => {
    const toRestore = new Set(usernames);
    saveCheckedUsers(checkedUsers.filter(u => !toRestore.has(u.username)));
  };

  const handleClearCheckedHistory = () => {
    saveCheckedUsers([]);
  };

  // Unified drag and drop handler for the main area
  const [isGlobalDragging, setIsGlobalDragging] = useState(false);
  const handleGlobalDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!result) setIsGlobalDragging(true);
  };
  const handleGlobalDragLeave = () => {
    setIsGlobalDragging(false);
  };
  const handleGlobalDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsGlobalDragging(false);
    if (result || isProcessing) return;

    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      // Check if it's a single ZIP
      if (e.dataTransfer.items.length === 1) {
        const item = e.dataTransfer.items[0];
        if (item.kind === 'file') {
          const file = item.getAsFile();
          if (file && file.name.endsWith('.zip')) {
            setActiveUploadTab('zip');
            handleZipUpload(file);
            return;
          }
        }
      }

      // Otherwise treat as folder/multiple files
      setActiveUploadTab('folder');
      setIsProcessing(true);
      try {
        const files = await getFilesFromDataTransfer(e.dataTransfer.items);
        if (files.length > 0) {
          await handleFolderUpload(files);
        } else {
          setIsProcessing(false);
        }
      } catch (err) {
        setIsProcessing(false);
      }
    }
  };

  return (
    <section 
      id="analyzer" 
      className={cn("py-20 px-4 min-h-screen transition-colors duration-300", isGlobalDragging && !result ? "bg-primary/5" : "")}
      onDragOver={handleGlobalDragOver}
      onDragLeave={handleGlobalDragLeave}
      onDrop={handleGlobalDrop}
    >
      <div className="max-w-7xl mx-auto relative">
        {isGlobalDragging && !result && (
          <div className="absolute inset-0 z-50 rounded-3xl border-2 border-primary border-dashed bg-black/40 flex items-center justify-center backdrop-blur-sm pointer-events-none">
            <div className="text-center">
              <FolderOpen className="w-16 h-16 text-primary mx-auto mb-4 animate-bounce" />
              <h2 className="text-3xl font-bold text-white">Drop your Instagram export here</h2>
            </div>
          </div>
        )}

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{result ? 'Analyzer' : 'Upload Instagram Export'}</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto px-4 mb-4">
            Choose ZIP upload for the easiest experience, or switch to manual files if needed.
          </p>
          {!result && (
            <div className="inline-block bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-xl text-sm text-blue-200 backdrop-blur-md">
              <span className="font-semibold text-blue-400">Mobile Tip:</span> ZIP upload is recommended on mobile. Manual JSON/HTML upload is available as a backup.
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              {/* Upload Content Card */}
              <div className="glass-panel-heavy p-4 md:p-8 transition-all duration-300">
                {/* Switcher */}
                <div className="flex justify-center mb-8">
                  <div className="bg-black/30 p-1.5 rounded-2xl inline-flex gap-1 border border-white/5 shadow-inner relative backdrop-blur-xl">
                    <button
                      onClick={() => setActiveUploadTab('zip')}
                      className={cn("relative z-10 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300", activeUploadTab === 'zip' ? "text-white" : "text-slate-400 hover:text-slate-200")}
                    >
                      {activeUploadTab === 'zip' && (
                        <motion.div layoutId="uploadTabIndicator" className="absolute inset-0 bg-white/10 border border-white/10 rounded-xl -z-10 shadow-md backdrop-blur-md" />
                      )}
                      ZIP Upload
                    </button>
                    <button
                      onClick={() => setActiveUploadTab('manual')}
                      className={cn("relative z-10 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300", activeUploadTab === 'manual' ? "text-white" : "text-slate-400 hover:text-slate-200")}
                    >
                      {activeUploadTab === 'manual' && (
                        <motion.div layoutId="uploadTabIndicator" className="absolute inset-0 bg-white/10 border border-white/10 rounded-xl -z-10 shadow-md backdrop-blur-md" />
                      )}
                      Manual Files
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeUploadTab === 'zip' && (
                    <motion.div key="zip" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                      <ZipUploader 
                        onUpload={handleZipUpload}
                        isProcessing={isProcessing}
                        error={error}
                      />
                    </motion.div>
                  )}
                  {activeUploadTab === 'manual' && (
                    <motion.div key="manual" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                      <ManualJsonUploader 
                        onFollowersUpload={(content, name) => setFollowersContent({content, name})}
                        onFollowingUpload={(content, name) => setFollowingContent({content, name})}
                        followersUploaded={!!followersContent}
                        followingUploaded={!!followingContent}
                        onAnalyze={handleManualAnalyze}
                        onClear={() => {
                          setFollowersContent(null);
                          setFollowingContent(null);
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full"
            >
              <div className="flex justify-between items-start mb-6">
                
                {/* Detected Files Panel */}
                {uploadStats && (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl mt-1">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-200 mb-1 flex items-center gap-2">
                        Upload successful via {uploadStats.type}
                        {uploadStats.format === 'HTML' && (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                            <AlertTriangle className="w-3 h-3" />
                            JSON recommended
                          </span>
                        )}
                      </h4>
                      <ul className="text-xs text-slate-400 space-y-1">
                        <li>• Format: <strong className="text-slate-300">{uploadStats.format}</strong></li>
                        <li>• Followers files: <strong className="text-slate-300">{uploadStats.followersCount} found</strong></li>
                        <li>• Following file: <strong className="text-slate-300">{uploadStats.followingFound ? 'Found' : 'Missing'}</strong></li>
                        {uploadStats.type === 'Folder' && (
                          <li>• Scanned <strong className="text-slate-300">{uploadStats.scanned}</strong> supported files (ignored {uploadStats.ignored})</li>
                        )}
                      </ul>
                    </div>
                  </div>
                )}

                <button 
                  onClick={handleClear}
                  className="px-4 py-2 text-sm text-slate-400 hover:text-white bg-white/5 border border-white/10 rounded-xl transition-colors whitespace-nowrap"
                >
                  Upload New Data
                </button>
              </div>

              <Dashboard result={result} />

              <div className="mt-12 bg-black/20 rounded-3xl p-6 md:p-8 border border-white/5">
                <ResultsTabs 
                  activeTab={activeTab} 
                  onChange={setActiveTab} 
                  counts={getTabCounts()} 
                />
                
                <div className="mt-6">
                  <ResultsTable 
                    users={getActiveTabUsers()} 
                    title={activeTab === 'alreadyChecked' ? 'Already Checked' : activeTab.replace(/([A-Z])/g, ' $1').trim()} 
                    activeTab={activeTab}
                    onCheckUsers={(usernames) => handleCheckUsers(usernames, activeTab)}
                    onRestoreUsers={handleRestoreUsers}
                    onClearCheckedHistory={handleClearCheckedHistory}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}


