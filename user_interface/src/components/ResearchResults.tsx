import React, { useState } from 'react';
import { Star, Copy, Share, ChevronDown, ChevronUp } from 'lucide-react';
import type { ResearchQuery } from '../types';
import { cn } from '../utils/cn';

interface ResearchResultsProps {
  query: ResearchQuery;
  isLoading?: boolean;
}


export const ResearchResults: React.FC<ResearchResultsProps> = ({ isLoading }) => {
  const [expandedSummary, setExpandedSummary] = useState(false);

  const mockSummary = `Based on the search results, artificial intelligence research in 2024 is characterized by significant advancements in several key areas. Large language models continue to evolve with improved architectures and training methodologies, while ethical considerations and AI safety remain at the forefront of discussions.

Key findings include:
• Revolutionary progress in natural language processing and computer vision
• Widespread adoption of AI in healthcare applications
• Growing focus on ethical AI deployment and regulatory frameworks
• Continued innovation in neural network architectures and training techniques

The research indicates a trend toward more responsible AI development, with increased attention to safety measures and ethical guidelines. Healthcare emerges as a particularly promising application domain, showing potential for transformative impact in diagnostics and treatment.`;

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-6">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-lg border border-secondary-200 p-6">
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-secondary-200 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-secondary-200 rounded"></div>
                  <div className="h-3 bg-secondary-200 rounded w-5/6"></div>
                </div>
                <div className="h-3 bg-secondary-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pt-12">
      {/* AI Summary */}
      <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl border border-primary-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
              <Star className="w-3 h-3 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-primary-900">AI Summary</h2>
          </div>
          <button
            onClick={() => setExpandedSummary(!expandedSummary)}
            className="text-primary-600 hover:text-primary-700 p-1"
          >
            {expandedSummary ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        <div className={cn(
          "text-primary-800 leading-relaxed",
          !expandedSummary && "line-clamp-3"
        )}>
          {mockSummary.split('\n').map((paragraph, index) => (
            <p key={index} className={paragraph.startsWith('•') ? 'ml-4' : 'mb-2'}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-primary-200">
          <button className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700">
            <Copy className="w-4 h-4" />
            Copy
          </button>
          <button className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700">
            <Share className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>

    </div>
  );
};