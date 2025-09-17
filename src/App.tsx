import React, { useState, useCallback, useMemo } from 'react';
import { SequenceInput } from './components/SequenceInput';
import { MutationControls } from './components/MutationControls';
import { SequenceViewer } from './components/SequenceViewer';
import { Statistics } from './components/Statistics';
import { Header } from './components/Header';
import { Mutation } from './types/types';
import { applyMutations, generateRandomMutations } from './utils/mutationUtils';

function App() {
  const [originalSequence, setOriginalSequence] = useState('');
  const [sequenceType, setSequenceType] = useState<'DNA' | 'PROTEIN'>('DNA');
  const [mutations, setMutations] = useState<Mutation[]>([]);
  const [mutationRate, setMutationRate] = useState(10);

  const mutatedSequence = useMemo(() => {
    if (!originalSequence) return '';
    return applyMutations(originalSequence, mutations);
  }, [originalSequence, mutations]);

  const addMutation = useCallback((mutation: Mutation) => {
    setMutations(prev => [...prev, { ...mutation, id: Date.now() + Math.random() }]);
  }, []);

  const removeMutation = useCallback((id: number) => {
    setMutations(prev => prev.filter(m => m.id !== id));
  }, []);

  const clearMutations = useCallback(() => {
    setMutations([]);
  }, []);

  const applyRandomMutations = useCallback(() => {
    if (!originalSequence) return;
    const randomMutations = generateRandomMutations(originalSequence, mutationRate, sequenceType);
    setMutations(randomMutations);
  }, [originalSequence, mutationRate, sequenceType]);

  const exportSequence = useCallback(() => {
    const content = `>Original Sequence\n${originalSequence}\n\n>Mutated Sequence\n${mutatedSequence}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mutated_sequence.fasta';
    a.click();
    URL.revokeObjectURL(url);
  }, [originalSequence, mutatedSequence]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <SequenceInput
              sequence={originalSequence}
              onSequenceChange={setOriginalSequence}
              sequenceType={sequenceType}
              onSequenceTypeChange={setSequenceType}
            />
            
            <MutationControls
              sequenceType={sequenceType}
              sequenceLength={originalSequence.length}
              onAddMutation={addMutation}
              onApplyRandom={applyRandomMutations}
              mutationRate={mutationRate}
              onMutationRateChange={setMutationRate}
              mutations={mutations}
              onRemoveMutation={removeMutation}
              onClearMutations={clearMutations}
              onExportSequence={exportSequence}
              hasSequence={!!originalSequence}
            />
          </div>
          
          <div>
            <Statistics
              originalSequence={originalSequence}
              mutatedSequence={mutatedSequence}
              mutations={mutations}
            />
          </div>
        </div>
        
        {originalSequence && (
          <SequenceViewer
            originalSequence={originalSequence}
            mutatedSequence={mutatedSequence}
            mutations={mutations}
            sequenceType={sequenceType}
          />
        )}
      </main>
    </div>
  );
}

export default App;