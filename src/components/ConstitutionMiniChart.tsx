import { CONSTITUTIONS } from '../data/constitutions'
import type { ConstitutionName } from '../types/constitution'

interface ConstitutionMiniChartProps {
  primary: ConstitutionName
  secondaries: ConstitutionName[]
  scores: Record<ConstitutionName, number>
}

export const ConstitutionMiniChart = ({
  primary,
  secondaries,
  scores,
}: ConstitutionMiniChartProps) => (
  <section className="rounded-[26px] border border-white/80 bg-white/90 p-5 shadow-[0_14px_32px_rgba(76,143,100,0.08)]">
    <div className="flex items-center justify-between gap-3">
      <div>
        <h2 className="font-title text-2xl font-semibold text-slate-900">
          九种体质分布
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          主体质与兼夹体质会用更深的绿色强调显示。
        </p>
      </div>
    </div>

    <div className="mt-6 grid grid-cols-9 items-end gap-2">
      {CONSTITUTIONS.map((constitution) => {
        const score = scores[constitution.name]
        const isPrimary = primary === constitution.name
        const isSecondary = secondaries.includes(constitution.name)

        return (
          <div key={constitution.key} className="flex flex-col items-center gap-2">
            <span
              className={`text-[10px] font-semibold ${
                isPrimary
                  ? 'text-emerald-800'
                  : isSecondary
                    ? 'text-emerald-700'
                    : 'text-slate-400'
              }`}
            >
              {Math.round(score)}
            </span>
            <div className="flex h-28 items-end">
              <div
                className={`w-7 rounded-t-[14px] transition-all duration-500 ${
                  isPrimary
                    ? 'bg-[linear-gradient(180deg,_#5c9467,_#77ad76)] shadow-[0_10px_20px_rgba(92,148,103,0.16)]'
                    : isSecondary
                      ? 'bg-[linear-gradient(180deg,_#84af7c,_#b8d5b3)]'
                      : 'bg-[linear-gradient(180deg,_#d7e2d8,_#edf2ed)]'
                }`}
                style={{
                  height: `${Math.max(score, 10)}%`,
                }}
              />
            </div>
            <span
              className={`text-center text-[11px] leading-4 ${
                isPrimary
                  ? 'font-semibold text-emerald-800'
                  : isSecondary
                    ? 'font-medium text-emerald-700'
                    : 'text-slate-500'
              }`}
            >
              {constitution.name}
            </span>
          </div>
        )
      })}
    </div>
  </section>
)
