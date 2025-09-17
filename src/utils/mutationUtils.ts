import { Mutation, SequenceType } from '../types/types';

const DNA_BASES = ['A', 'T', 'C', 'G'];
const AMINO_ACIDS = [
  'A', 'R', 'N', 'D', 'C', 'E', 'Q', 'G', 'H', 'I',
  'L', 'K', 'M', 'F', 'P', 'S', 'T', 'W', 'Y', 'V'
];

export function validateSequence(sequence: string, type: SequenceType): boolean {
  const validChars = type === 'DNA' ? DNA_BASES : AMINO_ACIDS;
  const normalizedSequence = sequence.toUpperCase().replace(/\s/g, '');
  
  return normalizedSequence.split('').every(char => validChars.includes(char));
}

export function applyMutations(originalSequence: string, mutations: Mutation[]): string {
  let result = originalSequence.split('');
  
  // Sort mutations by position in descending order to avoid position shifts
  const sortedMutations = [...mutations].sort((a, b) => b.position - a.position);
  
  for (const mutation of sortedMutations) {
    const pos = mutation.position;
    
    if (pos < 0 || pos >= result.length) continue;
    
    switch (mutation.type) {
      case 'substitution':
        if (mutation.newBase) {
          result[pos] = mutation.newBase;
        }
        break;
        
      case 'insertion':
        if (mutation.insertedBases) {
          result.splice(pos + 1, 0, ...mutation.insertedBases.split(''));
        }
        break;
        
      case 'deletion':
        if (mutation.deletionLength) {
          result.splice(pos, mutation.deletionLength);
        }
        break;
    }
  }
  
  return result.join('');
}

export function generateRandomMutations(
  sequence: string,
  mutationRate: number,
  sequenceType: SequenceType
): Mutation[] {
  const mutations: Mutation[] = [];
  const numMutations = Math.floor((sequence.length * mutationRate) / 100);
  const validBases = sequenceType === 'DNA' ? DNA_BASES : AMINO_ACIDS;
  const usedPositions = new Set<number>();
  
  for (let i = 0; i < numMutations; i++) {
    let position: number;
    do {
      position = Math.floor(Math.random() * sequence.length);
    } while (usedPositions.has(position));
    
    usedPositions.add(position);
    
    const mutationType = ['substitution', 'insertion', 'deletion'][Math.floor(Math.random() * 3)] as Mutation['type'];
    const originalBase = sequence[position];
    
    let mutation: Mutation = {
      id: Date.now() + Math.random(),
      type: mutationType,
      position,
      originalBase
    };
    
    switch (mutationType) {
      case 'substitution':
        const possibleBases = validBases.filter(base => base !== originalBase);
        mutation.newBase = possibleBases[Math.floor(Math.random() * possibleBases.length)];
        break;
        
      case 'insertion':
        const insertLength = Math.floor(Math.random() * 3) + 1; // 1-3 bases
        mutation.insertedBases = Array.from({ length: insertLength }, () => 
          validBases[Math.floor(Math.random() * validBases.length)]
        ).join('');
        break;
        
      case 'deletion':
        mutation.deletionLength = Math.floor(Math.random() * 3) + 1; // 1-3 bases
        break;
    }
    
    mutations.push(mutation);
  }
  
  return mutations;
}

export function calculateSimilarity(original: string, mutated: string): number {
  if (original.length === 0) return 100;
  
  const maxLength = Math.max(original.length, mutated.length);
  let matches = 0;
  
  for (let i = 0; i < maxLength; i++) {
    if (original[i] === mutated[i]) {
      matches++;
    }
  }
  
  return (matches / maxLength) * 100;
}