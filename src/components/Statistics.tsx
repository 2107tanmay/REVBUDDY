import React from 'react';
import { BarChart3, TrendingUp, Target, Percent } from 'lucide-react';
import { Mutation } from '../types/types';
import { calculateSimilarity } from '../utils/mutationUtils';

interface StatisticsProps {
  originalSequence: string;
  mutatedSequence: string;
  mutations: Mutation[];
}

export function Statistics({ originalSequence, mutatedSequence, mutations }: StatisticsProps) {
  const stats = React.useMemo(() => {
    const substitutions = mutations.filter(m => m.type === 'substitution').length;
    const insertions = mutations.filter(m => m.type === 'insertion').length;
    const deletions = mutations.filter(m => m.type === 'deletion').length;
    const total = mutations.length;
    
    const mutationRate = originalSequence.length > 0 ? (total / originalSequence.length) * 100 : 0;
    const similarity = calculateSimilarity(originalSequence, mutatedSequence);
    
    return {
      total,
      substitutions,
      insertions,
      deletions,
      mutationRate,
      similarity
    };
  }, [originalSequence, mutatedSequence, mutations]);

  const StatCard = ({ 
    icon: Icon, 
    label, 
    value, 
    color, 
    suffix = '' 
  }: { 
    icon: any; 
    label: string; 
    value: number; 
    color: string; 
    suffix?: string; 
  }) => (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="text-2xl font-bold text-gray-800">
            {typeof value === 'number' ? value.toFixed(suffix === '%' ? 1 : 0) : value}{suffix}
          </div>
          <div className="text-sm text-gray-600">{label}</div>
        </div>
      </div>
    </div>
  );

  const MutationChart = () => {
    const total = stats.total;
    if (total === 0) return null;

    const data = [
      { type: 'Substitution', count: stats.substitutions, color: 'bg-blue-500', percentage: (stats.substitutions / total) * 100 },
      { type: 'Insertion', count: stats.insertions, color: 'bg-green-500', percentage: (stats.insertions / total) * 100 },
      { type: 'Deletion', count: stats.deletions, color: 'bg-red-500', percentage: (stats.deletions / total) * 100 },
    ];

    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50">
        <h3 className="font-medium text-gray-700 mb-4 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Mutation Distribution
        </h3>
        <div className="space-y-3">
          {data.map((item) => (
            <div key={item.type} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{item.type}</span>
                <span className="font-medium">{item.count} ({item.percentage.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.color} transition-all duration-500`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-orange-500" />
          <h2 className="text-xl font-semibold text-gray-800">Statistics</h2>
        </div>
        
        <div className="space-y-4">
          <StatCard
            icon={Target}
            label="Total Mutations"
            value={stats.total}
            color="bg-purple-500"
          />
          
          <StatCard
            icon={Percent}
            label="Mutation Rate"
            value={stats.mutationRate}
            color="bg-orange-500"
            suffix="%"
          />
          
          <StatCard
            icon={TrendingUp}
            label="Sequence Similarity"
            value={stats.similarity}
            color="bg-emerald-500"
            suffix="%"
          />

          <MutationChart />
        </div>
        
        {originalSequence && (
          <div className="mt-6 pt-4 border-t border-gray-200/50">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Original Length:</span>
                <span className="font-medium ml-2">{originalSequence.length}</span>
              </div>
              <div>
                <span className="text-gray-600">Mutated Length:</span>
                <span className="font-medium ml-2">{mutatedSequence.length}</span>
              </div>
              <div>
                <span className="text-gray-600">Length Change:</span>
                <span className={`font-medium ml-2 ${
                  mutatedSequence.length > originalSequence.length ? 'text-green-600' :
                  mutatedSequence.length < originalSequence.length ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {mutatedSequence.length > originalSequence.length ? '+' : ''}
                  {mutatedSequence.length - originalSequence.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}