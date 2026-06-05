// lib/folderParser.ts
import { AnalysisResult } from '../types';
import { parseInstagramFile, compareUsers } from './instagramParser';
import { isFileFollowers, isFileFollowing, getFormat } from './fileDetection';

export interface FolderParseResult {
  success: boolean;
  error?: string;
  result?: AnalysisResult;
  format?: 'JSON' | 'HTML';
  detectedFiles?: {
    followers: string[];
    following: string;
  };
  stats?: {
    scanned: number;
    ignored: number;
  };
}

// Utility to recursively extract all files from a DataTransferItemList
export async function getFilesFromDataTransfer(items: DataTransferItemList): Promise<File[]> {
  const files: File[] = [];
  
  const entries: FileSystemEntry[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.kind === 'file') {
      const entry = item.webkitGetAsEntry();
      if (entry) entries.push(entry);
    }
  }

  async function readEntry(entry: FileSystemEntry) {
    if (entry.isFile) {
      const fileEntry = entry as FileSystemFileEntry;
      const file = await new Promise<File>((resolve, reject) => {
        fileEntry.file(resolve, reject);
      });
      // We need to preserve the full path for detection
      // Object.defineProperty is a hack to set the webkitRelativePath or a custom path property
      // if we need it, but we can also just rely on file.name or entry.fullPath
      Object.defineProperty(file, 'fullPath', {
        value: entry.fullPath,
        writable: false,
      });
      files.push(file);
    } else if (entry.isDirectory) {
      const dirEntry = entry as FileSystemDirectoryEntry;
      const reader = dirEntry.createReader();
      const entries = await new Promise<FileSystemEntry[]>((resolve, reject) => {
        reader.readEntries(resolve, reject);
      });
      for (const child of entries) {
        await readEntry(child);
      }
    }
  }

  for (const entry of entries) {
    await readEntry(entry);
  }
  return files;
}

export async function parseInstagramFolder(files: File[] | FileList): Promise<FolderParseResult> {
  let scanned = 0;
  let ignored = 0;

  const followerJsonFiles: File[] = [];
  const followerHtmlFiles: File[] = [];
  let followingJsonFile: File | null = null;
  let followingHtmlFile: File | null = null;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    // Attempt to get the relative path. Input directory gives webkitRelativePath.
    // Drag and drop gives fullPath from our hack, fallback to name.
    const path = (file as any).fullPath || file.webkitRelativePath || file.name;
    const lowerPath = path.toLowerCase();

    // Ignore obvious non-data files to save processing
    if (lowerPath.includes('.jpg') || lowerPath.includes('.mp4') || lowerPath.includes('.css')) {
      ignored++;
      continue;
    }

    if (isFileFollowing(lowerPath, path)) {
      scanned++;
      if (getFormat(lowerPath) === 'JSON') followingJsonFile = file;
      else if (getFormat(lowerPath) === 'HTML') followingHtmlFile = file;
    } else if (isFileFollowers(lowerPath, path)) {
      scanned++;
      if (getFormat(lowerPath) === 'JSON') followerJsonFiles.push(file);
      else if (getFormat(lowerPath) === 'HTML') followerHtmlFiles.push(file);
    } else {
      ignored++;
    }
  }

  // Determine format
  let useFormat: 'JSON' | 'HTML' | null = null;
  let selectedFollowers: File[] = [];
  let selectedFollowing: File | null = null;

  if (followerJsonFiles.length > 0 && followingJsonFile) {
    useFormat = 'JSON';
    selectedFollowers = followerJsonFiles;
    selectedFollowing = followingJsonFile;
  } else if (followerHtmlFiles.length > 0 && followingHtmlFile) {
    useFormat = 'HTML';
    selectedFollowers = followerHtmlFiles;
    selectedFollowing = followingHtmlFile;
  } else {
    if (followerJsonFiles.length === 0 && followerHtmlFiles.length === 0) {
      return { success: false, error: 'No followers file found in this folder.', stats: { scanned, ignored } };
    }
    if (!followingJsonFile && !followingHtmlFile) {
      return { success: false, error: 'No following file found in this folder.', stats: { scanned, ignored } };
    }
    return { success: false, error: 'This folder does not look like a complete Instagram export. Missing matching formats.', stats: { scanned, ignored } };
  }

  try {
    let parsedFollowers: any[] = [];
    
    for (const file of selectedFollowers) {
      const content = await file.text();
      const parsed = parseInstagramFile(content, file.name, 'followers');
      parsedFollowers = parsedFollowers.concat(parsed);
    }

    const followingContent = await selectedFollowing.text();
    const parsedFollowing = parseInstagramFile(followingContent, selectedFollowing.name, 'following');

    const comparisonResult = compareUsers(parsedFollowers, parsedFollowing);

    return {
      success: true,
      format: useFormat,
      result: comparisonResult,
      detectedFiles: {
        followers: selectedFollowers.map(f => (f as any).fullPath || f.webkitRelativePath || f.name),
        following: (selectedFollowing as any).fullPath || selectedFollowing.webkitRelativePath || selectedFollowing.name,
      },
      stats: {
        scanned,
        ignored
      }
    };
  } catch (error) {
    console.error('Folder Parse Error:', error);
    return { success: false, error: 'Failed to read files. Make sure they are valid Instagram data exports.', stats: { scanned, ignored } };
  }
}
