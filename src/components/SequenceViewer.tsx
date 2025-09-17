import React from 'react';
import { Eye, Copy, Check } from 'lucide-react';
import { Mutation, SequenceType } from '../types/types';
import { useState } from 'react';

interface SequenceViewerProps {
  originalSequence: string;
  mutatedSequence: string;
  mutations: Mutation[];
  sequenceType: SequenceType;
}

export function SequenceViewer({
  originalSequence,
  mutatedSequence,
  mutations,
  sequenceType
}: SequenceViewerProps) {
  const [copiedOriginal, setCopiedOriginal] = useState(false);
  const [copiedMutated, setCopiedMutated] = useState(false);

  const copyToClipboard = async (text: string, type: 'original' | 'mutated') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'original') {
        setCopiedOriginal(true);
        setTimeout(() => setCopiedOriginal(false), 2000);
      } else {
        setCopiedMutated(true);
        setTimeout(() => setCopiedMutated(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getMutationPositions = () => {
    const positions = new Map<number, Mutation[]>();
    
    mutations.forEach(mutation => {
      const pos = mutation.position;
      if (!positions.has(pos)) {
        positions.set(pos, []);
      }
      positions.get(pos)?.push(mutation);
    });
    
    return positions;
  };

  const mutationPositions = getMutationPositions();

  const renderSequence = (sequence: string, isMutated: boolean) => {
    const chars = sequence.split('');
    const basesPerLine = 50;
    const lines = [];
    
    for (let i = 0; i < chars.length; i += basesPerLine) {
      const line = chars.slice(i, i + basesPerLine);
      lines.push({ start: i, chars: line });
    }

    return (
      <div className="font-mono text-sm leading-relaxed">
        {lines.map(({ start, chars }, lineIndex) => (
          <div key={lineIndex} className="flex items-start gap-4 mb-2">
            <div className="text-gray-400 text-xs w-12 flex-shrink-0 pt-1">
              {start + 1}
            </div>
            <div className="flex flex-wrap">
              {chars.map((char, charIndex) => {
                const globalPos = start + charIndex;
                const hasMutation = mutationPositions.has(globalPos);
                const mutation = hasMutation ? mutationPositions.get(globalPos)?.[0] : null;
                
                let className = 'px-1 py-0.5 rounded';
                
                if (hasMutation && isMutated) {
                  switch (mutation?.type) {
                    case 'substitution':
                      className += ' bg-blue-200 text-blue-800';
                      break;
                    case 'insertion':
                      className += ' bg-green-200 text-green-800';
                      break;
                    case 'deletion':
                      className += ' bg-red-200 text-red-800';
                      break;
                  }
                } else if (hasMutation && !isMutated) {
                  className += ' bg-gray-200 text-gray-600';
                }
                
                return (
                  <span
                    key={charIndex}
                    className={className}
                    title={hasMutation ? `${mutation?.type} mutation at position ${globalPos + 1}` : undefined}
                  >
                    {char}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <Eye className="w-6 h-6 text-green-500" />
        <h2 className="text-xl font-semibold text-gray-800">Sequence Comparison</h2>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Original Sequence */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700 flex items-center gap-2">
              Original Sequence
              <span className="text-sm text-gray-500">({originalSequence.length} {sequenceType === 'DNA' ? 'bases' : 'residues'})</span>
            </h3>
            <button
              onClick={() => copyToClipboard(originalSequence, 'original')}
              className="flex items-center gap-1 px-2 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              {copiedOriginal ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border max-h-80 overflow-auto">
            {renderSequence(originalSequence, false)}
          </div>
        </div>

        {/* Mutated Sequence */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-700 flex items-center gap-2">
              Mutated Sequence
              <span className="text-sm text-gray-500">({mutatedSequence.length} {sequenceType === 'DNA' ? 'bases' : 'residues'})</span>
            </h3>
            <button
              onClick={() => copyToClipboard(mutatedSequence, 'mutated')}
              className="flex items-center gap-1 px-2 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              {copiedMutated ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 border max-h-80 overflow-auto">
            {renderSequence(mutatedSequence, true)}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t">
        <h4 className="font-medium text-gray-700 mb-3">Color Legend</h4>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-200 rounded"></div>
            <span>Substitution</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 rounded"></div>
            <span>Insertion</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 rounded"></div>
            <span>Deletion</span>
          </div>
        </div>
      </div>
    </div>
  );
}