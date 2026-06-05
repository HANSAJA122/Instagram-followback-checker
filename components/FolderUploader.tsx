'use client';

import { useState, useRef } from 'react';
import { FolderOpen, Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { getFilesFromDataTransfer } from '../lib/folderParser';

interface FolderUploaderProps {
  onUpload: (files: File[]) => void;
  isProcessing: boolean;
  error?: string;
  success?: boolean;
}

export function FolderUploader({ onUpload, isProcessing, error, success }: FolderUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isProcessing) return;

    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      // Use our recursive utility
      const files = await getFilesFromDataTransfer(e.dataTransfer.items);
      if (files.length > 0) {
        onUpload(files);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      onUpload(filesArray);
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
          className="hidden"
          ref={fileInputRef}
          onChange={handleChange}
          disabled={isProcessing}
          // @ts-ignore - webkitdirectory is non-standard but widely supported
          webkitdirectory="true"
          directory="true"
          multiple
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
              <FolderOpen className="w-8 h-8 text-slate-300" />
            </div>
          )}

          <div>
            <h3 className="text-xl font-medium mb-2">
              {isProcessing ? 'Scanning folder locally...' : 
               success ? 'Analysis Complete!' :
               error ? 'Upload Failed' :
               'Upload Instagram Export Folder'}
            </h3>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              {isProcessing ? 'Extracting followers and following data. This stays in your browser.' : 
               success ? 'Your results are ready below.' :
               error ? error :
               'Drag and drop your extracted Instagram export folder here, or click to choose a folder.'}
            </p>
          </div>

          {!isProcessing && !success && !error && (
            <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500 bg-black/20 px-3 py-2 rounded-md max-w-sm text-left">
              <Info className="w-4 h-4 flex-shrink-0 text-blue-400" />
              <span>Folder upload works best in Chrome or Edge. If it does not work, upload the ZIP file or use manual files.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
