import React from 'react';
import { Star, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ReviewSourcesProps {
  sources: Array<{
    name: string;
    rating: number;
    reviewCount: number;
    trend: 'up' | 'down' | 'stable';
    logo: string;
  }>;
}

export default function ReviewSources({ sources }: ReviewSourcesProps) {
  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">Review Sources</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sources.map((source, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">{source.logo}</span>
                </div>
                <span className="font-medium text-gray-700">{source.name}</span>
              </div>
              {getTrendIcon(source.trend)}
            </div>
            
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(source.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold text-gray-800">{source.rating.toFixed(1)}</span>
            </div>
            
            <p className="text-sm text-gray-600">{source.reviewCount.toLocaleString()} reviews</p>
          </div>
        ))}
      </div>
    </div>
  );
}