import { CONSTITUTIONS } from '../data/constitutions'
import type { ConstitutionName } from '../types/constitution'

interface ScoreBarsProps {
  primary: ConstitutionName
  secondaries: ConstitutionName[]
  scores: Record<ConstitutionName, number>
}

export const ScoreBars = ({ primary, secondaries, scores }: ScoreBarsProps) => (
  <div className="space-y-3">
    {CONSTITUTIONS.map((constitution) => {
      const score = scores[constitution.name]
      const isPrimary = primary === constitution.name
      const isSecondary = secondaries.includes(constitution.name)

      return (
        <div
          key={constitution.key}
          className={`rounded-[22px] border px-4 py-3 shadow-[0_12px_26px_rgba(76,143,100,0.08)] backdrop-blur ${
            isPrimary
              ? 'border-emerald-100 bg-white/96'
              : isSecondary
                ? 'border-emerald-50 bg-white/92'
                : 'border-white/80 bg-white/88'
          }`}
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {constitution.name}
              </p>
              <p className="text-xs text-slate-500">{constitution.subtitle}</p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                isPrimary
                  ? 'bg-emerald-100 text-emerald-800'
                  : isSecondary
                    ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {Math.round(score)} 分
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-[width] duration-500"
              style={{
                width: `${Math.min(Math.max(score, 0), 100)}%`,
                background: isPrimary
                  ? `linear-gradient(90deg, ${constitution.color}, #9fd089)`
                  : isSecondary
                    ? `linear-gradient(90deg, ${constitution.color}, ${constitution.softColor})`
                    : `linear-gradient(90deg, #b8c7bb, #dde6de)`,
              }}
            />
          </div>
        </div>
      )
    })}
  </div>
)
