export interface InstagramUser {
  username: string;
  normalizedUsername: string;
  profileUrl: string;
  timestamp?: number; // Optional timestamp if available in data
}

export interface CheckedUser {
  username: string;
  sourceTab: string; // "notFollowingBack", "mutuals", etc.
  checkedAt: number;
}

export interface AnalysisResult {
  followers: InstagramUser[];
  following: InstagramUser[];
  notFollowingBack: InstagramUser[];
  iDontFollowBack: InstagramUser[];
  mutuals: InstagramUser[];
}
