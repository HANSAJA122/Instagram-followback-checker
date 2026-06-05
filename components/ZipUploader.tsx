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
          "relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer overflow-hidden",
          isDragging ? "border-primary bg-primary/5" : "border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/30",
          isProcessing && "opacity-70 cursor-not-allowed",
          success && "border-emerald-500/50 bg-emerald-500/5",
          error && "border-red-500/50 bg-red-500/5"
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
            <div className="p-4 rounded-full bg-white/5 border border-white/10">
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
            <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500 bg-black/20 px-3 py-1.5 rounded-md">
              <FileArchive className="w-3.5 h-3.5" />
              Only .zip files are supported
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

