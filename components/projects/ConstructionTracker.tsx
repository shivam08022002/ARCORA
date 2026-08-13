import { ConstructionMilestone } from '@/types/project';
import { CheckCircle2, Clock } from 'lucide-react';

interface ConstructionTrackerProps {
  milestones?: ConstructionMilestone[];
}

export default function ConstructionTracker({ milestones }: ConstructionTrackerProps) {
  if (!milestones || milestones.length === 0) return null;

  const totalCompleteWeight = milestones.reduce(
    (acc, m) => acc + (m.complete ? m.weightPercent : 0),
    0
  );

  return (
    <div className="py-8 my-6 p-8 rounded-[24px] bg-forest-deep border border-gold/30">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-1">Status: Under Construction</p>
          <h3 className="font-display text-2xl font-bold text-cream">
            Construction Milestones
          </h3>
        </div>
        <div className="text-right">
          <span className="font-display text-3xl font-bold text-gold">
            {totalCompleteWeight}%
          </span>
          <p className="text-[10px] font-sans text-cream/50 uppercase tracking-widest">
            Overall Progress
          </p>
        </div>
      </div>

      {/* Segmented Progress Bar */}
      <div className="construction-bar mb-8">
        {milestones.map((m, i) => (
          <div
            key={i}
            className={`construction-segment ${m.complete ? 'complete' : 'incomplete'}`}
            style={{ width: `${m.weightPercent}%` }}
            title={`${m.label}: ${m.weightPercent}% (${m.complete ? 'Complete' : 'In Progress'})`}
          />
        ))}
      </div>

      {/* Ordered Milestones List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {milestones.map((m, i) => (
          <div
            key={i}
            className={`p-4 rounded-xl border flex items-center justify-between ${
              m.complete
                ? 'border-gold/30 bg-gold/5 text-cream'
                : 'border-cream/10 bg-forest/40 text-cream/60'
            }`}
          >
            <div className="flex items-center gap-3">
              {m.complete ? (
                <CheckCircle2 size={16} className="text-gold shrink-0" />
              ) : (
                <Clock size={16} className="text-cream/40 shrink-0" />
              )}
              <span className="text-xs font-sans font-medium">{m.label}</span>
            </div>
            <span className="text-[10px] font-sans font-semibold text-gold">
              {m.weightPercent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
