import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Clock, BookMarked, TrendingUp, Search, Star, Calendar } from 'lucide-react';

const MOCK_STATS = {
  totalSearches: 124,
  savedSearches: 8,
  bookmarkedResults: 23,
  hoursSpent: 47
};

const RECENT_SEARCHES = [
  { query: "AI research developments 2024", timestamp: new Date('2024-01-15T10:30:00'), results: 15 },
  { query: "Climate change solutions technology", timestamp: new Date('2024-01-14T15:45:00'), results: 22 },
  { query: "Quantum computing applications", timestamp: new Date('2024-01-13T09:15:00'), results: 18 },
];

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const formatDate = (date: Date) => {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
      Math.floor((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)), 'day'
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">
          Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}!
        </h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          Here's what's happening with your research
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Total Searches</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{MOCK_STATS.totalSearches}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Search className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Saved Searches</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{MOCK_STATS.savedSearches}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <BookMarked className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Bookmarked Results</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{MOCK_STATS.bookmarkedResults}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 p-6 rounded-lg border border-secondary-200 dark:border-secondary-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Hours Researched</p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{MOCK_STATS.hoursSpent}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-secondary-800 rounded-lg border border-secondary-200 dark:border-secondary-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-secondary-500" />
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">Recent Searches</h2>
          </div>
          
          <div className="space-y-4">
            {RECENT_SEARCHES.map((search, index) => (
              <div key={index} className="flex items-start gap-3 p-3 hover:bg-secondary-50 dark:hover:bg-secondary-700 rounded-lg transition-colors">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-secondary-900 dark:text-white truncate">
                    {search.query}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-sm text-secondary-500">
                    <span>{formatDate(search.timestamp)}</span>
                    <span>•</span>
                    <span>{search.results} results</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-secondary-800 rounded-lg border border-secondary-200 dark:border-secondary-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-secondary-500" />
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">Research Insights</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              <div className="w-8 h-8 bg-primary-100 dark:bg-primary-800 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="font-medium text-secondary-900 dark:text-white">Most Active Day</p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">Tuesday - 18 searches</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookMarked className="w-4 h-4 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-medium text-secondary-900 dark:text-white">Top Research Topic</p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">Artificial Intelligence (34%)</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-800 rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="font-medium text-secondary-900 dark:text-white">Quality Score</p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">92% - Excellent sources</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-secondary-800 rounded-lg border border-secondary-200 dark:border-secondary-700 p-6">
        <h2 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">Quick Actions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 rounded-lg transition-colors text-left">
            <Search className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <div>
              <p className="font-medium text-secondary-900 dark:text-white">Start New Research</p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Begin a fresh search session</p>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-secondary-50 dark:bg-secondary-700 hover:bg-secondary-100 dark:hover:bg-secondary-600 rounded-lg transition-colors text-left">
            <BookMarked className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
            <div>
              <p className="font-medium text-secondary-900 dark:text-white">View Saved Searches</p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Access your saved research queries</p>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-secondary-50 dark:bg-secondary-700 hover:bg-secondary-100 dark:hover:bg-secondary-600 rounded-lg transition-colors text-left">
            <Calendar className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
            <div>
              <p className="font-medium text-secondary-900 dark:text-white">View History</p>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">Browse your research timeline</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};