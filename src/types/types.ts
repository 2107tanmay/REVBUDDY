export interface Mutation {
  id?: number;
  type: 'substitution' | 'insertion' | 'deletion';
  position: number;
  originalBase?: string;
  newBase?: string;
  insertedBases?: string;
  deletionLength?: number;
}

export type SequenceType = 'DNA' | 'PROTEIN';

export interface MutationStats {
  totalMutations: number;
  substitutions: number;
  insertions: number;
  deletions: number;
  mutationRate: number;
  similarity: number;
}