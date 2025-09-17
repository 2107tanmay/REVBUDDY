import React from 'react';
import { Dna, Microscope } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white shadow-lg">
              <Dna className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Mutation Simulator
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                <Microscope className="w-4 h-4" />
                Advanced DNA & Protein Sequence Analysis
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}