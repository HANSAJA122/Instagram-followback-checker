// lib/fileDetection.ts

export function isFileFollowing(lowerPath: string, originalPath: string): boolean {
  if (!lowerPath.includes('following')) return false;
  if (
    lowerPath.endsWith('following.json') || 
    lowerPath.endsWith('following.html') || 
    lowerPath.endsWith('following.htm') ||
    lowerPath.includes('followers_and_following/following')
  ) {
    return true;
  }
  return false;
}

export function isFileFollowers(lowerPath: string, originalPath: string): boolean {
  // Check “following” separately before “followers” to avoid accidental classification
  if (lowerPath.includes('following')) return false;
  
  if (!lowerPath.includes('follower')) return false;

  if (
    lowerPath.endsWith('followers.json') || 
    lowerPath.endsWith('followers_1.json') ||
    lowerPath.endsWith('followers_2.json') ||
    lowerPath.endsWith('followers_3.json') ||
    lowerPath.endsWith('followers.html') || 
    lowerPath.endsWith('followers.htm') ||
    lowerPath.includes('followers_and_following/followers') ||
    lowerPath.match(/followers_\d+\.json$/) // dynamic match
  ) {
    return true;
  }
  return false;
}

export function getFormat(path: string): 'JSON' | 'HTML' | null {
  const lowerPath = path.toLowerCase();
  if (lowerPath.endsWith('.json')) return 'JSON';
  if (lowerPath.endsWith('.html') || lowerPath.endsWith('.htm')) return 'HTML';
  return null;
}

export function isSupportedFormat(path: string): boolean {
  return getFormat(path) !== null;
}
