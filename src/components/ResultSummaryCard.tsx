import { constitutionContentMap } from '../data/constitutionContent'
import type { SavedResult } from '../types/result'

interface ResultSummaryCardProps {
  result: SavedResult
}

export const ResultSummaryCard = ({ result }: ResultSummaryCardProps) => {
  const primaryContent = constitutionContentMap[result.primary]
  const secondaryText = result.secondaries.length
    ? `兼有：${result.secondaries.join('、')}`
    : '当前未见明显兼夹体质'
  const overview = result.secondaries.length
    ? `你的体质倾向以${result.primary}为主，同时兼有${result.secondaries.join(
        '、',
      )}倾向。调养重点是${primaryContent.careFocus}。`
    : `你的当前体质倾向以${result.primary}为主。调养重点是${primaryContent.careFocus}。`

  return (
    <section className="rounded-[28px] border border-white/80 bg-[linear-gradient(160deg,_rgba(233,244,231,0.98),_rgba(250,246,238,0.96))] p-5 shadow-[0_16px_36px_rgba(76,143,100,0.1)]">
      <p className="text-sm font-semibold text-emerald-700">你的体质结果</p>
      <div className="mt-4 rounded-[24px] bg-white/90 p-5 shadow-[0_10px_24px_rgba(76,143,100,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">
          主体质
        </p>
        <div className="mt-3 inline-flex rounded-full bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] px-5 py-2 font-title text-3xl font-semibold text-white shadow-[0_16px_32px_rgba(92,148,103,0.22)]">
          {result.primary}
        </div>
        <p className="mt-3 text-sm text-slate-500">{primaryContent.subtitle}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            主体质转化分 {Math.round(result.transformedScores[result.primary])} 分
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {secondaryText}
          </span>
        </div>
        <p className="mt-4 text-sm leading-7 text-slate-700">{overview}</p>
      </div>
    </section>
  )
}
