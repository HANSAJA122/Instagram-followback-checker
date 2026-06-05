'use client';

import { FileCode2, Upload, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface ManualJsonUploaderProps {
  onFollowersUpload: (content: string, fileName: string) => void;
  onFollowingUpload: (content: string, fileName: string) => void;
  followersUploaded: boolean;
  followingUploaded: boolean;
  onAnalyze: () => void;
  onClear: () => void;
}

export function ManualJsonUploader({
  onFollowersUpload,
  onFollowingUpload,
  followersUploaded,
  followingUploaded,
  onAnalyze,
  onClear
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
    // Reset input so same file can be uploaded again if cleared
    e.target.value = '';
  };

  return (
    <div className="w-full">
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <label className={cn(
          "flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-xl cursor-pointer transition-colors",
          followersUploaded ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/20 hover:border-white/40 hover:bg-white/5"
        )}>
          <FileCode2 className={cn("w-8 h-8 mb-3", followersUploaded ? "text-emerald-400" : "text-slate-400")} />
          <span className="text-base font-bold mb-1 text-center">Followers File</span>
          <span className="text-xs text-slate-400 text-center mt-1">
            {followersUploaded ? 'File uploaded successfully' : 'Upload followers_1.json, followers.json, or followers.html'}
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
          <span className="text-base font-bold mb-1 text-center">Following File</span>
          <span className="text-xs text-slate-400 text-center mt-1">
            {followingUploaded ? 'File uploaded successfully' : 'Upload following.json or following.html'}
          </span>
          <input 
            type="file" 
            accept=".json,.html,.htm" 
            className="hidden" 
            onChange={(e) => handleFileChange(e, 'following')}
          />
        </label>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onAnalyze}
          disabled={!followersUploaded || !followingUploaded}
          className="flex-1 flex items-center justify-center gap-2 py-4 px-6 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Upload className="w-5 h-5" />
          Analyze Files
        </button>
        
        {(followersUploaded || followingUploaded) && (
          <button
            onClick={onClear}
            className="sm:w-auto w-full flex items-center justify-center gap-2 py-4 px-6 bg-white/5 border border-white/10 text-slate-300 hover:text-white rounded-xl font-bold hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all"
          >
            <Trash2 className="w-5 h-5" />
            Clear Files
          </button>
        )}
      </div>
    </div>
  );
}

