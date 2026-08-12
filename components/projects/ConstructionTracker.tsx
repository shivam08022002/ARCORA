import { ConstructionMilestone } from '@/types/project';

interface ConstructionTrackerProps {
  milestones?: ConstructionMilestone[];
}

export default function ConstructionTracker({ milestones }: ConstructionTrackerProps) {
  if (!milestones || milestones.length === 0) return null;

  const totalComplete = milestones.reduce(
    (acc, m) => (m.complete ? acc + m.weightPercent : acc),
    0
  );

  return (
    <div className="border border-grey-200 p-8 md:p-12 my-12 bg-grey-100/50">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] bg-black text-white px-2.5 py-1 inline-block mb-3">
            Status: Under Construction
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-black">
            Construction Progress Tracker
          </h3>
        </div>
        <div className="text-right">
          <span className="font-serif text-4xl md:text-5xl text-black">
            {totalComplete}%
          </span>
          <p className="text-[10px] font-mono uppercase tracking-[0.15em] text-grey-400">
            Overall Completion
          </p>
        </div>
      </div>

      {/* Segmented Progress Bar */}
      <div className="construction-bar mb-8 rounded-none overflow-hidden">
        {milestones.map((milestone, idx) => (
          <div
            key={idx}
            style={{ width: `${milestone.weightPercent}%` }}
            className={`construction-segment ${
              milestone.complete ? 'complete' : 'incomplete'
            }`}
            title={`${milestone.label}: ${milestone.complete ? 'Complete' : 'In Progress'} (${milestone.weightPercent}%)`}
          />
        ))}
      </div>

      {/* Milestone List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-grey-200">
        {milestones.map((m, idx) => (
          <div key={idx} className="flex items-start gap-3 text-xs">
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[9px] font-mono ${
                m.complete ? 'bg-black text-white' : 'border border-grey-300 text-grey-400'
              }`}
            >
              {m.complete ? '✓' : idx + 1}
            </span>
            <div>
              <p className={`font-medium ${m.complete ? 'text-black' : 'text-grey-400'}`}>
                {m.label}
              </p>
              <p className="text-[10px] font-mono text-grey-400">
                Weight: {m.weightPercent}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
