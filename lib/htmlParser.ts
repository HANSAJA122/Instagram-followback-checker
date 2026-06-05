import { InstagramUser } from '../types';

export function parseHtml(content: string): InstagramUser[] {
  const usersMap = new Map<string, InstagramUser>();
  const parser = new DOMParser();
  const doc = parser.parseFromString(content, 'text/html');

  const links = doc.querySelectorAll('a');

  // Reserved paths that are not user profiles
  const reservedPaths = [
    'accounts',
    'explore',
    'reels',
    'p',
    'stories',
    'direct',
    'about',
    'privacy',
    'help',
    'legal',
    '_u'
  ];

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    try {
      // Handle absolute URLs
      let url: URL;
      if (href.startsWith('http')) {
        url = new URL(href);
        // Ensure it's an Instagram domain
        if (!url.hostname.includes('instagram.com')) return;
      } else if (href.startsWith('/')) {
        // Handle relative URLs assuming they are instagram links in the export
        url = new URL(`https://www.instagram.com${href}`);
      } else {
        return;
      }

      // Extract username from pathname
      // pathname is usually /username/ or /username
      const pathParts = url.pathname.split('/').filter(p => p.length > 0);
      if (pathParts.length === 0) return;

      let potentialUsername = pathParts[0];

      // Handle Instagram following export format: /_u/username
      if (potentialUsername.toLowerCase() === '_u') {
        if (pathParts.length > 1) {
          potentialUsername = pathParts[1];
        } else {
          return;
        }
      }

      // Validate username against basic Instagram rules (letters, numbers, periods, underscores)
      const usernameRegex = /^[a-zA-Z0-9._]{1,30}$/;
      if (!usernameRegex.test(potentialUsername)) return;

      // Ignore reserved paths
      if (reservedPaths.includes(potentialUsername.toLowerCase())) return;

      const username = potentialUsername;
      const normalizedUsername = username.toLowerCase();

      // Ensure we don't accidentally add _u as a user
      if (normalizedUsername === '_u') return;

      if (!usersMap.has(normalizedUsername)) {
        usersMap.set(normalizedUsername, {
          username,
          normalizedUsername,
          profileUrl: `https://www.instagram.com/${username}/`,
        });
      }
    } catch (e) {
      // Invalid URL or parsing error, skip
    }
  });

  const users = Array.from(usersMap.values());
  
  if (users.length === 1 && users[0].normalizedUsername === '_u') {
    throw new Error('The Instagram _u link format was not handled correctly.');
  }

  return users;
}

