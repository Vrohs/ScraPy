export interface ResearchQuery {
  id: string;
  query: string;
  timestamp: Date;
  results: SearchResult[];
  summary: string;
  sources: Source[];
}

export interface SearchResult {
  id: string;
  title: string;
  url: string;
  snippet: string;
  relevanceScore: number;
  source: string;
  domain: string;
  publishedDate?: Date;
  imageUrl?: string;
}

export interface Source {
  id: string;
  name: string;
  url: string;
  credibilityScore: number;
  type: 'academic' | 'news' | 'blog' | 'government' | 'organization' | 'other';
}

export interface SavedSearch {
  id: string;
  title: string;
  query: string;
  timestamp: Date;
  createdAt: Date;
  tags: string[];
  notes?: string;
}

export interface Conversation {
  id: string;
  title: string;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
  queries: ResearchQuery[];
  isBookmarked: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  searchDepth: 'quick' | 'detailed' | 'comprehensive';
  defaultTimeRange: 'all' | 'day' | 'week' | 'month' | 'year';
  autoSave: boolean;
  emailNotifications: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (provider: 'google' | 'email') => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}