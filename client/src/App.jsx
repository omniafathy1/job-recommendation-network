import React, { useState } from 'react';
import { useRecommendations } from './features/recommendations/hooks/useRecommendations';
import { QuickDemoBar } from './features/recommendations/components/QuickDemoBar';
import { JobCard } from './features/recommendations/components/JobCard';

function App() {
  const [candidateId, setCandidateId] = useState('C001');
  const [searchId, setSearchId] = useState('C001');

  const { data: jobs = [], isLoading, isError } = useRecommendations(searchId);

  const handleSearch = (idToSearch) => {
    const id = idToSearch || candidateId;
    setCandidateId(id);
    setSearchId(id);
  };

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-5 py-10 sm:px-8">
      <header className="mb-8 border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">🕸️ Job Recommendation Network</h1>
        <p className="mt-2 text-slate-600">Powered by <strong className="font-semibold text-slate-800">CognoDB Graph Database</strong> & Multi-hop Traversal</p>
      </header>

      <div className="mb-8">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
            placeholder="Enter Candidate ID (e.g. C001)"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <button
            onClick={() => handleSearch()}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Find Jobs
          </button>
        </div>

        <QuickDemoBar onSelect={(id) => handleSearch(id)} />
      </div>

      {isLoading && <p className="text-slate-600">Loading graph recommendations...</p>}
      {isError && <p className="text-red-600">Failed to fetch job recommendations.</p>}

      {!isLoading && !isError && (
        <div className="grid gap-5">
          {jobs.length === 0 ? (
            <p className="text-slate-600">No job recommendations found for this Candidate ID.</p>
          ) : (
            jobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </div>
      )}
    </main>
  );
}

export default App;