import React from 'react';
import { Smile, Frown, Meh } from 'lucide-react';

interface SentimentAnalysisProps {
  sentiment: {
    positive: number;
    neutral: number;
    negative: number;
  };
  keyTopics: Array<{
    topic: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    mentions: number;
  }>;
}

export default function SentimentAnalysis({ sentiment, keyTopics }: SentimentAnalysisProps) {
  const total = sentiment.positive + sentiment.neutral + sentiment.negative;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">Sentiment Analysis</h3>
      
      {/* Sentiment Overview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Smile className="w-6 h-6 text-green-500" />
            <span className="font-medium">Positive</span>
          </div>
          <span className="font-semibold text-green-600">{((sentiment.positive / total) * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${(sentiment.positive / total) * 100}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Meh className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">Neutral</span>
          </div>
          <span className="font-semibold text-yellow-600">{((sentiment.neutral / total) * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className="bg-yellow-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${(sentiment.neutral / total) * 100}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Frown className="w-6 h-6 text-red-500" />
            <span className="font-medium">Negative</span>
          </div>
          <span className="font-semibold text-red-600">{((sentiment.negative / total) * 100).toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-red-500 h-3 rounded-full transition-all duration-700"
            style={{ width: `${(sentiment.negative / total) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Key Topics */}
      <div>
        <h4 className="font-semibold mb-4 text-gray-700">Most Discussed Topics</h4>
        <div className="space-y-3">
          {keyTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    topic.sentiment === 'positive'
                      ? 'bg-green-500'
                      : topic.sentiment === 'negative'
                      ? 'bg-red-500'
                      : 'bg-yellow-500'
                  }`}
                ></div>
                <span className="font-medium text-gray-700">{topic.topic}</span>
              </div>
              <span className="text-sm text-gray-600">{topic.mentions} mentions</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}