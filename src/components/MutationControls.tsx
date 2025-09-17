import React, { useState } from 'react';
import { Settings, Shuffle, Trash2, Download, Plus, X } from 'lucide-react';
import { Mutation, SequenceType } from '../types/types';

interface MutationControlsProps {
  sequenceType: SequenceType;
  sequenceLength: number;
  onAddMutation: (mutation: Mutation) => void;
  onApplyRandom: () => void;
  mutationRate: number;
  onMutationRateChange: (rate: number) => void;
  mutations: Mutation[];
  onRemoveMutation: (id: number) => void;
  onClearMutations: () => void;
  onExportSequence: () => void;
  hasSequence: boolean;
}

export function MutationControls({
  sequenceType,
  sequenceLength,
  onAddMutation,
  onApplyRandom,
  mutationRate,
  onMutationRateChange,
  mutations,
  onRemoveMutation,
  onClearMutations,
  onExportSequence,
  hasSequence
}: MutationControlsProps) {
  const [mutationType, setMutationType] = useState<'substitution' | 'insertion' | 'deletion'>('substitution');
  const [position, setPosition] = useState(0);
  const [newBase, setNewBase] = useState('A');
  const [insertedBases, setInsertedBases] = useState('A');
  const [deletionLength, setDeletionLength] = useState(1);

  const validBases = sequenceType === 'DNA' ? ['A', 'T', 'C', 'G'] : [
    'A', 'R', 'N', 'D', 'C', 'E', 'Q', 'G', 'H', 'I',
    'L', 'K', 'M', 'F', 'P', 'S', 'T', 'W', 'Y', 'V'
  ];

  const handleAddMutation = () => {
    if (position >= sequenceLength) return;

    const mutation: Mutation = {
      type: mutationType,
      position,
    };

    switch (mutationType) {
      case 'substitution':
        mutation.newBase = newBase;
        break;
      case 'insertion':
        mutation.insertedBases = insertedBases;
        break;
      case 'deletion':
        mutation.deletionLength = deletionLength;
        break;
    }

    onAddMutation(mutation);
  };

  const getMutationColor = (type: string) => {
    switch (type) {
      case 'substitution': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'insertion': return 'bg-green-100 text-green-800 border-green-200';
      case 'deletion': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6 text-purple-500" />
        <h2 className="text-xl font-semibold text-gray-800">Mutation Controls</h2>
      </div>

      {/* Manual Mutation */}
      <div className="space-y-4">
        <h3 className="font-medium text-gray-700">Manual Mutation</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Mutation Type</label>
            <select
              value={mutationType}
              onChange={(e) => setMutationType(e.target.value as any)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              <option value="substitution">Substitution</option>
              <option value="insertion">Insertion</option>
              <option value="deletion">Deletion</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Position</label>
            <input
              type="number"
              min="0"
              max={Math.max(0, sequenceLength - 1)}
              value={position}
              onChange={(e) => setPosition(parseInt(e.target.value) || 0)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
            />
          </div>
        </div>

        {mutationType === 'substitution' && (
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">New Base/Residue</label>
            <select
              value={newBase}
              onChange={(e) => setNewBase(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
            >
              {validBases.map(base => (
                <option key={base} value={base}>{base}</option>
              ))}
            </select>
          </div>
        )}

        {mutationType === 'insertion' && (
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Insert Sequence</label>
            <input
              type="text"
              value={insertedBases}
              onChange={(e) => setInsertedBases(e.target.value.toUpperCase())}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
              placeholder="e.g., ATG"
            />
          </div>
        )}

        {mutationType === 'deletion' && (
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Deletion Length</label>
            <input
              type="number"
              min="1"
              value={deletionLength}
              onChange={(e) => setDeletionLength(parseInt(e.target.value) || 1)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
            />
          </div>
        )}

        <button
          onClick={handleAddMutation}
          disabled={!hasSequence}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Mutation
        </button>
      </div>

      {/* Random Mutation */}
      <div className="space-y-4 border-t pt-4">
        <h3 className="font-medium text-gray-700">Random Mutation</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Mutation Rate: {mutationRate}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={mutationRate}
            onChange={(e) => onMutationRateChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        <button
          onClick={onApplyRandom}
          disabled={!hasSequence}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 transition-colors"
        >
          <Shuffle className="w-4 h-4" />
          Apply Random Mutations
        </button>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={onClearMutations}
          disabled={mutations.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-300 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </button>
        
        <button
          onClick={onExportSequence}
          disabled={!hasSequence}
          className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export FASTA
        </button>
      </div>

      {/* Active Mutations */}
      {mutations.length > 0 && (
        <div className="space-y-3 pt-4 border-t">
          <h3 className="font-medium text-gray-700">Active Mutations ({mutations.length})</h3>
          <div className="max-h-40 overflow-y-auto space-y-2">
            {mutations.map((mutation, index) => (
              <div
                key={mutation.id || index}
                className={`p-3 rounded-lg border ${getMutationColor(mutation.type)} flex items-center justify-between`}
              >
                <div className="text-sm">
                  <span className="font-medium capitalize">{mutation.type}</span> at position {mutation.position}
                  {mutation.type === 'substitution' && ` → ${mutation.newBase}`}
                  {mutation.type === 'insertion' && ` + ${mutation.insertedBases}`}
                  {mutation.type === 'deletion' && ` -${mutation.deletionLength}`}
                </div>
                <button
                  onClick={() => mutation.id && onRemoveMutation(mutation.id)}
                  className="p-1 hover:bg-white/50 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}