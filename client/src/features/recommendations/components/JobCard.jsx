import React from 'react';

export const JobCard = ({ job }) => {
  const isPerfectMatch = job.matchPercentage === 100;
  const isHighMatch = job.matchPercentage >= 65;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-slate-900">{job.title}</h2>
        <span className={`w-fit rounded-full px-3 py-1 text-sm font-bold ${job.matchPercentage >= 75 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
          {job.matchPercentage}% Match
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-500">
        📍 {job.location} | 💼 {job.level} | {job.remote ? '🌐 Remote' : '🏢 On-site'}
      </p>

      <div className="mt-4">
        <strong className="text-sm text-slate-800">Matched Skills:</strong>
        <div className="mt-2 flex flex-wrap gap-2">
          {job.matchedSkillsList.map((skill, index) => (
            <span key={index} className="rounded bg-blue-50 px-2.5 py-1 text-sm font-medium text-blue-700">
              ✓ {skill}
            </span>
          ))}
        </div>
      </div>

      {/* UX Feedback Box */}
      <div className={`mt-4 rounded-lg border px-3 py-2.5 text-sm ${isPerfectMatch ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : isHighMatch ? 'border-blue-200 bg-blue-50 text-blue-800' : 'border-rose-200 bg-rose-50 text-rose-800'}`}>
        {isPerfectMatch ? (
          <p>🎉 <strong>Great Match!</strong> You have all the required skills for this role.</p>
        ) : isHighMatch ? (
          <p>💡 <strong>Almost there!</strong> You match most skills for this position.</p>
        ) : (
          <p>⚠️ <strong>Skills Gap Alert:</strong> Significant skill gap for this role.</p>
        )}
      </div>
    </article>
  );
};