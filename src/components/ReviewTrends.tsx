import React from 'react';
import { TrendingUp, Calendar } from 'lucide-react';

interface ReviewTrendsProps {
  trends: Array<{
    month: string;
    rating: number;
    reviewCount: number;
  }>;
}

export default function ReviewTrends({ trends }: ReviewTrendsProps) {
  const maxRating = Math.max(...trends.map(t => t.rating));
  const minRating = Math.min(...trends.map(t => t.rating));
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Review Trends (Last 12 Months)</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Monthly Analysis</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{maxRating.toFixed(1)}</div>
            <div className="text-sm text-gray-600">Peak Rating</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {trends.reduce((sum, t) => sum + t.reviewCount, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Reviews</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600 mr-2" />
              <div className="text-2xl font-bold text-purple-600">
                {maxRating > minRating ? '+' : ''}{((maxRating - minRating) * 100 / minRating).toFixed(1)}%
              </div>
            </div>
            <div className="text-sm text-gray-600">Rating Change</div>
          </div>
        </div>
      </div>

      {/* Simplified Chart */}
      <div className="space-y-3">
        {trends.map((trend, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="w-20 text-sm text-gray-600">{trend.month}</div>
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-700"
                    style={{ width: `${(trend.rating / 5) * 100}%` }}
                  ></div>
                </div>
                <div className="w-12 text-sm font-medium text-gray-700">{trend.rating.toFixed(1)}</div>
              </div>
            </div>
            <div className="w-16 text-sm text-gray-500">{trend.reviewCount} reviews</div>
          </div>
        ))}
      </div>
    </div>
  );
}