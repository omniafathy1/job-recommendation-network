import React from 'react';

const DEMO_CANDIDATES = [
  { id: 'C001', name: 'Omnia' },
  { id: 'C002', name: 'Ahmed' },
  { id: 'C003', name: 'Jana' },
];

export const QuickDemoBar = ({ onSelect }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
      <span>Try quick demo:</span>
      {DEMO_CANDIDATES.map((candidate) => (
        <button
          key={candidate.id}
          onClick={() => onSelect(candidate.id)}
          className="rounded border border-blue-300 bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 transition hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-200"
        >
          {candidate.id} ({candidate.name})
        </button>
      ))}
    </div>
  );
};