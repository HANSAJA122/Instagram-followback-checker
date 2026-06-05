'use client';

import { useState, useRef } from 'react';
import { UploadCloud, FileArchive, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface ZipUploaderProps {
  onUpload: (file: File) => void;
  isProcessing: boolean;
  error?: string;
  success?: boolean;
}

export function ZipUploader({ onUpload, isProcessing, error, success }: ZipUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.zip')) {
        onUpload(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-md shadow-inner",
          isDragging ? "border-primary bg-primary/10 shadow-[0_0_30px_rgba(99,102,241,0.2)]" : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]",
          isProcessing && "opacity-70 cursor-not-allowed",
          success && "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_30px_rgba(16,185,129,0.2)]",
          error && "border-red-500/50 bg-red-500/10"
        )}
      >
        <input
          type="file"
          accept=".zip"
          className="hidden"
          ref={fileInputRef}
          onChange={handleChange}
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center justify-center gap-4 relative z-10">
          {isProcessing ? (
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          ) : success ? (
            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
          ) : error ? (
            <AlertCircle className="w-12 h-12 text-red-400" />
          ) : (
            <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 shadow-[inset_0_0_15px_rgba(255,255,255,0.05)]">
              <UploadCloud className="w-8 h-8 text-slate-300" />
            </div>
          )}

          <div>
            <h3 className="text-xl font-medium mb-2">
              {isProcessing ? 'Parsing ZIP locally...' : 
               success ? 'Analysis Complete!' :
               error ? 'Upload Failed' :
               'Upload ZIP File'}
            </h3>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              {isProcessing ? 'Extracting followers and following data. This stays in your browser.' : 
               success ? 'Your results are ready below.' :
               error ? error :
               'Recommended: Upload the original ZIP file downloaded from Instagram.'}
            </p>
          </div>

          {!isProcessing && !success && !error && (
            <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-400 bg-black/30 border border-white/5 px-4 py-2 rounded-xl backdrop-blur-md">
              <FileArchive className="w-4 h-4" />
              Only .zip files are supported
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

