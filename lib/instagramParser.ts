import { InstagramUser, AnalysisResult } from '../types';

interface InstagramStringListData {
  href: string;
  value: string;
  timestamp?: number;
}

interface InstagramMediaListData {
  // We ignore media_list_data as it's not relevant for users
}

interface InstagramFollowItem {
  title: string;
  media_list_data: InstagramMediaListData[];
  string_list_data: InstagramStringListData[];
}

export function parseFollowers(filesContent: string[]): InstagramUser[] {
  const usersMap = new Map<string, InstagramUser>();

  for (const content of filesContent) {
    try {
      const parsed = JSON.parse(content);
      // Sometimes followers file is an array directly, sometimes it's an object with a specific key.
      // Based on common structures, followers file is usually an array of items.
      const items: InstagramFollowItem[] = Array.isArray(parsed) ? parsed : (parsed.followers || []);

      for (const item of items) {
        if (item.string_list_data && item.string_list_data.length > 0) {
          const data = item.string_list_data[0];
          const username = data.value;
          const normalizedUsername = username.toLowerCase();
          
          if (!usersMap.has(normalizedUsername)) {
            usersMap.set(normalizedUsername, {
              username,
              normalizedUsername,
              profileUrl: data.href,
              timestamp: data.timestamp,
            });
          }
        }
      }
    } catch (error) {
      console.error('Error parsing a followers JSON file:', error);
    }
  }

  return Array.from(usersMap.values());
}

export function parseFollowing(content: string): InstagramUser[] {
  const usersMap = new Map<string, InstagramUser>();

  try {
    const parsed = JSON.parse(content);
    // following file is usually an object containing relationships_following
    const items: InstagramFollowItem[] = parsed.relationships_following || [];

    for (const item of items) {
      if (item.string_list_data && item.string_list_data.length > 0) {
        const data = item.string_list_data[0];
        const username = data.value;
        const normalizedUsername = username.toLowerCase();

        if (!usersMap.has(normalizedUsername)) {
          usersMap.set(normalizedUsername, {
            username,
            normalizedUsername,
            profileUrl: data.href,
            timestamp: data.timestamp,
          });
        }
      }
    }
  } catch (error) {
    console.error('Error parsing following JSON file:', error);
  }

  return Array.from(usersMap.values());
}

export function compareUsers(followers: InstagramUser[], following: InstagramUser[]): AnalysisResult {
  const followersSet = new Set(followers.map(u => u.normalizedUsername));
  const followingSet = new Set(following.map(u => u.normalizedUsername));

  const notFollowingBack = following.filter(u => !followersSet.has(u.normalizedUsername));
  const iDontFollowBack = followers.filter(u => !followingSet.has(u.normalizedUsername));
  const mutuals = followers.filter(u => followingSet.has(u.normalizedUsername));

  return {
    followers,
    following,
    notFollowingBack,
    iDontFollowBack,
    mutuals,
  };
}

import { parseHtml } from './htmlParser';

export function parseInstagramFile(content: string, fileName: string, type: 'followers' | 'following'): InstagramUser[] {
  const lowerName = fileName.toLowerCase();
  
  // Try to detect by extension first
  if (lowerName.endsWith('.html') || lowerName.endsWith('.htm')) {
    return parseHtml(content);
  }
  
  if (lowerName.endsWith('.json')) {
    if (type === 'followers') return parseFollowers([content]);
    return parseFollowing(content);
  }

  // Fallback to content sniffing
  const trimmed = content.trim();
  if (trimmed.startsWith('<html') || trimmed.startsWith('<!doctype html') || trimmed.startsWith('<div')) {
    return parseHtml(content);
  }
  
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    if (type === 'followers') return parseFollowers([content]);
    return parseFollowing(content);
  }

  throw new Error(`Unsupported file format for ${fileName}`);
}

