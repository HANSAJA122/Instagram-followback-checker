'use client';

import { useState } from 'react';
import { FileCode2, Upload } from 'lucide-react';
import { cn } from '../lib/utils';

interface ManualJsonUploaderProps {
  onFollowersUpload: (content: string, fileName: string) => void;
  onFollowingUpload: (content: string, fileName: string) => void;
  followersUploaded: boolean;
  followingUploaded: boolean;
  onAnalyze: () => void;
}

export function ManualJsonUploader({
  onFollowersUpload,
  onFollowingUpload,
  followersUploaded,
  followingUploaded,
  onAnalyze
}: ManualJsonUploaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'followers' | 'following') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (type === 'followers') {
        onFollowersUpload(content, file.name);
      } else {
        onFollowingUpload(content, file.name);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className="text-lg font-medium mb-4">Upload Files Manually</h3>
      <p className="text-sm text-slate-400 mb-6">
        Upload followers and following files separately.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <label className={cn(
          "flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-colors",
          followersUploaded ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/20 hover:border-white/40 hover:bg-white/5"
        )}>
          <FileCode2 className={cn("w-8 h-8 mb-3", followersUploaded ? "text-emerald-400" : "text-slate-400")} />
          <span className="text-sm font-medium mb-1 text-center">Upload followers file (.json or .html)</span>
          <span className="text-xs text-slate-500 text-center mt-1">
            {followersUploaded ? 'Uploaded' : 'e.g. followers_1.json or followers.html'}
          </span>
          <input 
            type="file" 
            accept=".json,.html,.htm" 
            className="hidden" 
            onChange={(e) => handleFileChange(e, 'followers')}
          />
        </label>

        <label className={cn(
          "flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-colors",
          followingUploaded ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/20 hover:border-white/40 hover:bg-white/5"
        )}>
          <FileCode2 className={cn("w-8 h-8 mb-3", followingUploaded ? "text-emerald-400" : "text-slate-400")} />
          <span className="text-sm font-medium mb-1 text-center">Upload following file (.json or .html)</span>
          <span className="text-xs text-slate-500 text-center mt-1">
            {followingUploaded ? 'Uploaded' : 'e.g. following.json or following.html'}
          </span>
          <input 
            type="file" 
            accept=".json,.html,.htm" 
            className="hidden" 
            onChange={(e) => handleFileChange(e, 'following')}
          />
        </label>
      </div>

      <button
        onClick={onAnalyze}
        disabled={!followersUploaded || !followingUploaded}
        className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-primary text-white rounded-xl font-medium hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <Upload className="w-4 h-4" />
        Analyze Manual Files
      </button>
    </div>
  );
}

