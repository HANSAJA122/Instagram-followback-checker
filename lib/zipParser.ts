import JSZip from 'jszip';
import { parseInstagramFile, compareUsers } from './instagramParser';
import { isFileFollowers, isFileFollowing, getFormat } from './fileDetection';
import { AnalysisResult } from '../types';

export interface ZipParseResult {
  success: boolean;
  error?: string;
  result?: AnalysisResult;
  format?: 'JSON' | 'HTML';
  detectedFiles?: {
    followers: string[];
    following: string;
  };
}

export async function parseInstagramZip(file: File): Promise<ZipParseResult> {
  try {
    const zip = new JSZip();
    const contents = await zip.loadAsync(file);

    const fileMap = new Map<string, JSZip.JSZipObject>();
    for (const relativePath in contents.files) {
      if (!contents.files[relativePath].dir) {
        fileMap.set(relativePath.toLowerCase(), contents.files[relativePath]);
      }
    }

    // JSON takes priority, then HTML
    const followerJsonPaths: string[] = [];
    const followerHtmlPaths: string[] = [];
    let followingJsonPath = '';
    let followingHtmlPath = '';

    for (const [lowerPath, _obj] of fileMap.entries()) {
      const originalPath = contents.files[lowerPath]?.name || lowerPath;

      if (isFileFollowing(lowerPath, originalPath)) {
        if (getFormat(lowerPath) === 'JSON') {
          followingJsonPath = originalPath;
        } else if (getFormat(lowerPath) === 'HTML') {
          followingHtmlPath = originalPath;
        }
      }

      if (isFileFollowers(lowerPath, originalPath)) {
        if (getFormat(lowerPath) === 'JSON') {
          followerJsonPaths.push(originalPath);
        } else if (getFormat(lowerPath) === 'HTML') {
          followerHtmlPaths.push(originalPath);
        }
      }
    }

    // Determine which format to use
    let useFormat: 'JSON' | 'HTML' | null = null;
    let selectedFollowerPaths: string[] = [];
    let selectedFollowingPath = '';

    if (followerJsonPaths.length > 0 && followingJsonPath) {
      useFormat = 'JSON';
      selectedFollowerPaths = followerJsonPaths;
      selectedFollowingPath = followingJsonPath;
    } else if (followerHtmlPaths.length > 0 && followingHtmlPath) {
      useFormat = 'HTML';
      selectedFollowerPaths = followerHtmlPaths;
      selectedFollowingPath = followingHtmlPath;
    } else {
      // Partial matches or missing files
      if (followerJsonPaths.length === 0 && followerHtmlPaths.length === 0) {
        return { success: false, error: 'Could not find any followers JSON or HTML files in the ZIP.' };
      }
      if (!followingJsonPath && !followingHtmlPath) {
        return { success: false, error: 'Could not find the following JSON or HTML file in the ZIP.' };
      }
      return { success: false, error: 'Mismatched formats: Could not find matching followers and following files.' };
    }

    // Extract contents and parse
    let parsedFollowers: any[] = [];
    
    for (const path of selectedFollowerPaths) {
      const content = await contents.files[path].async('string');
      // Use the universal parser
      const parsed = parseInstagramFile(content, path, 'followers');
      parsedFollowers = parsedFollowers.concat(parsed);
    }

    const followingContent = await contents.files[selectedFollowingPath].async('string');
    const parsedFollowing = parseInstagramFile(followingContent, selectedFollowingPath, 'following');

    const comparisonResult = compareUsers(parsedFollowers, parsedFollowing);

    return {
      success: true,
      format: useFormat,
      result: comparisonResult,
      detectedFiles: {
        followers: selectedFollowerPaths,
        following: selectedFollowingPath,
      }
    };
  } catch (error) {
    console.error('ZIP Parse Error:', error);
    return { success: false, error: 'Failed to read ZIP file. Make sure it is a valid Instagram data export ZIP.' };
  }
}

