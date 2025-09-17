import React, { useState } from 'react';
import { FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { SequenceType } from '../types/types';
import { validateSequence } from '../utils/mutationUtils';

interface SequenceInputProps {
  sequence: string;
  onSequenceChange: (sequence: string) => void;
  sequenceType: SequenceType;
  onSequenceTypeChange: (type: SequenceType) => void;
}

export function SequenceInput({
  sequence,
  onSequenceChange,
  sequenceType,
  onSequenceTypeChange
}: SequenceInputProps) {
  const [isValid, setIsValid] = useState(true);

  const handleSequenceChange = (value: string) => {
    const cleanValue = value.toUpperCase().replace(/\s/g, '');
    onSequenceChange(cleanValue);
    
    if (cleanValue) {
      setIsValid(validateSequence(cleanValue, sequenceType));
    } else {
      setIsValid(true);
    }
  };

  const exampleSequences = {
    DNA: 'ATGCGTACGATCGATCGATCGATCGATCGATCG',
    PROTEIN: 'MRYDRSDRSDRSDRSDR'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <FileText className="w-6 h-6 text-blue-500" />
        <h2 className="text-xl font-semibold text-gray-800">Sequence Input</h2>
      </div>
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <button
            onClick={() => onSequenceTypeChange('DNA')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              sequenceType === 'DNA'
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            DNA Sequence
          </button>
          <button
            onClick={() => onSequenceTypeChange('PROTEIN')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              sequenceType === 'PROTEIN'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Protein Sequence
          </button>
        </div>
        
        <div className="relative">
          <textarea
            value={sequence}
            onChange={(e) => handleSequenceChange(e.target.value)}
            placeholder={`Enter ${sequenceType} sequence here... (e.g., ${exampleSequences[sequenceType]})`}
            className={`w-full h-32 p-4 border-2 rounded-lg resize-none font-mono text-sm transition-colors ${
              !isValid 
                ? 'border-red-300 bg-red-50' 
                : 'border-gray-200 focus:border-blue-400 focus:bg-white'
            } focus:outline-none`}
          />
          
          {sequence && (
            <div className="absolute top-3 right-3">
              {isValid ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
          )}
        </div>
        
        {!isValid && (
          <div className="flex items-center gap-2 text-red-600 text-sm">
            <AlertCircle className="w-4 h-4" />
            Invalid {sequenceType} sequence. Please use only {
              sequenceType === 'DNA' ? 'A, T, C, G' : 'valid amino acid codes'
            }.
          </div>
        )}
        
        <div className="flex justify-between text-sm text-gray-500">
          <span>Length: {sequence.length} {sequenceType === 'DNA' ? 'bases' : 'residues'}</span>
          <button
            onClick={() => handleSequenceChange(exampleSequences[sequenceType])}
            className="text-blue-500 hover:text-blue-700 underline"
          >
            Load example
          </button>
        </div>
      </div>
    </div>
  );
}