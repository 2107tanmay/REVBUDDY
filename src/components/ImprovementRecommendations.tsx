import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Users } from 'lucide-react';

interface ImprovementRecommendationsProps {
  recommendations: Array<{
    category: string;
    priority: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    impact: string;
    effort: string;
  }>;
}

export default function ImprovementRecommendations({ recommendations }: ImprovementRecommendationsProps) {
  const getPriorityIcon = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'medium':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      default:
        return 'border-l-green-500 bg-green-50';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 text-gray-800">AI-Powered Improvement Recommendations</h3>
      
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(rec.priority)}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                {getPriorityIcon(rec.priority)}
                <div>
                  <h4 className="font-semibold text-gray-800">{rec.title}</h4>
                  <span className="text-sm text-gray-600 capitalize">{rec.category}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                rec.priority === 'high' 
                  ? 'bg-red-100 text-red-800' 
                  : rec.priority === 'medium'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {rec.priority.toUpperCase()} PRIORITY
              </span>
            </div>
            
            <p className="text-gray-700 mb-4">{rec.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-600">Impact: {rec.impact}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-gray-600">Effort: {rec.effort}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}