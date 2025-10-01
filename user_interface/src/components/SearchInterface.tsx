import React, { useState, useRef } from 'react';
import { Send, Mic, Image, Paperclip, X } from 'lucide-react';
import { cn } from '../utils/cn';

interface SearchInterfaceProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
  suggestions?: string[];
}

interface SearchOptions {
  includeImages: boolean;
  timeRange: 'all' | 'day' | 'week' | 'month' | 'year';
  searchDepth: 'quick' | 'detailed' | 'comprehensive';
  sources: string[];
}


export const SearchInterface: React.FC<SearchInterfaceProps> = ({
  onSearch,
  isLoading = false
}) => {
  const [query, setQuery] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [searchOptions, setSearchOptions] = useState<SearchOptions>({
    includeImages: false,
    timeRange: 'all',
    searchDepth: 'detailed',
    sources: []
  });
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    
    onSearch(query);
    setQuery('');
    setAttachedFiles([]);
    setShowAdvanced(false);
  };


  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setAttachedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  React.useEffect(() => {
    adjustTextareaHeight();
  }, [query]);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">

      {/* Main Search Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative bg-slate-100/95 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-lg hover:shadow-glow-sm transition-all duration-300 focus-within:shadow-glow focus-within:border-primary-400 dark:bg-slate-800/95 dark:border-gray-600">
          
          {/* Attached Files */}
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 pb-0">
              {attachedFiles.map((file, index) => (
                <div key={index} className="flex items-center gap-1 bg-gray-200 dark:bg-gray-700 rounded-lg px-2 py-1 text-xs">
                  <Paperclip className="w-3 h-3" />
                  <span className="truncate max-w-24">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="hover:bg-gray-300 dark:hover:bg-gray-600 rounded p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Search Input */}
          <div className="flex items-start gap-3 p-4">
            <div className="flex-1">
              <textarea
                ref={textareaRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ask me anything... I'll search and provide comprehensive answers with sources"
                className="w-full border-none outline-none resize-none bg-transparent text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 min-h-[24px] max-h-32 transition-colors duration-300"
                rows={1}
              />
            </div>
            
            <div className="flex items-center gap-2">
              {/* File Upload */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4 text-gray-500" />
              </button>
              
              {/* Voice Input */}
              <button
                type="button"
                className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title="Voice input"
              >
                <Mic className="w-4 h-4 text-gray-500" />
              </button>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!query.trim() || isLoading}
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300",
                  query.trim() && !isLoading
                    ? "bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-glow-sm hover:shadow-glow hover:scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                )}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Advanced Options */}
          {showAdvanced && (
            <div className="border-t border-gray-200 dark:border-gray-600 p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Search Depth
                  </label>
                  <select
                    value={searchOptions.searchDepth}
                    onChange={(e) => setSearchOptions(prev => ({ 
                      ...prev, 
                      searchDepth: e.target.value as SearchOptions['searchDepth'] 
                    }))}
                    className="w-full p-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm"
                  >
                    <option value="quick">Quick Search</option>
                    <option value="detailed">Detailed Analysis</option>
                    <option value="comprehensive">Comprehensive Research</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Time Range
                  </label>
                  <select
                    value={searchOptions.timeRange}
                    onChange={(e) => setSearchOptions(prev => ({ 
                      ...prev, 
                      timeRange: e.target.value as SearchOptions['timeRange'] 
                    }))}
                    className="w-full p-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm"
                  >
                    <option value="all">All time</option>
                    <option value="day">Past day</option>
                    <option value="week">Past week</option>
                    <option value="month">Past month</option>
                    <option value="year">Past year</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                    <input
                      type="checkbox"
                      checked={searchOptions.includeImages}
                      onChange={(e) => setSearchOptions(prev => ({ 
                        ...prev, 
                        includeImages: e.target.checked 
                      }))}
                      className="rounded border-gray-300 dark:border-gray-600"
                    />
                    <Image className="w-4 h-4" />
                    <span>Include images</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Advanced Toggle */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 flex items-center gap-1"
        >
          <span>{showAdvanced ? 'Hide' : 'Show'} advanced options</span>
        </button>
      </form>


      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleFileAttach}
        accept="image/*,.pdf,.doc,.docx,.txt"
      />
    </div>
  );
};