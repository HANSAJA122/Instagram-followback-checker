import { InstagramUser, AnalysisResult } from '../types';
import { compareUsers } from './instagramParser';

const generateUser = (username: string, timeOffsetDays: number): InstagramUser => ({
  username,
  normalizedUsername: username.toLowerCase(),
  profileUrl: `https://www.instagram.com/${username}`,
  timestamp: Math.floor(Date.now() / 1000) - (timeOffsetDays * 86400),
});

export function getDemoData(): AnalysisResult {
  const followers: InstagramUser[] = [
    generateUser('john_doe', 10),
    generateUser('jane_smith', 15),
    generateUser('tech_guru', 2),
    generateUser('photo_fanatic', 30),
    generateUser('travel_bug', 5),
    generateUser('foodie_life', 1),
    generateUser('fitness_freak', 45),
    generateUser('code_ninja', 12),
    generateUser('startup_founder', 60),
    generateUser('design_master', 8),
  ];

  const following: InstagramUser[] = [
    generateUser('john_doe', 12),     // Mutual
    generateUser('jane_smith', 16),   // Mutual
    generateUser('tech_guru', 3),     // Mutual
    generateUser('travel_bug', 6),    // Mutual
    generateUser('code_ninja', 14),   // Mutual
    generateUser('celeb_star_1', 100), // Not following back
    generateUser('celeb_star_2', 150), // Not following back
    generateUser('cool_brand', 200),   // Not following back
    generateUser('influencer_xyz', 40),// Not following back
    generateUser('news_channel', 300), // Not following back
    generateUser('old_friend', 500),   // Not following back
  ];

  // Notice that 'photo_fanatic', 'foodie_life', 'fitness_freak', 'startup_founder', 'design_master' 
  // are in followers but NOT in following. So "I Don't Follow Back" will have 5 items.
  // "Not Following Back" (they don't follow me) will have 6 items.
  // Mutuals: 5 items.

  return compareUsers(followers, following);
}
