import { useState } from 'react'
import { ScoreBars } from './ScoreBars'
import type { ConstitutionName } from '../types/constitution'

interface DetailedScoresPanelProps {
  primary: ConstitutionName
  secondaries: ConstitutionName[]
  scores: Record<ConstitutionName, number>
}

export const DetailedScoresPanel = ({
  primary,
  secondaries,
  scores,
}: DetailedScoresPanelProps) => {
  const [open, setOpen] = useState(false)

  return (
    <section className="rounded-[26px] border border-white/80 bg-white/90 p-5 shadow-[0_14px_32px_rgba(76,143,100,0.08)]">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <div>
          <h2 className="font-title text-2xl font-semibold text-slate-900">
            查看九种体质详细分数
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            作为更细的专业参考，默认收起显示。
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
          {open ? '收起' : '展开'}
        </span>
      </button>

      {open ? (
        <div className="mt-5">
          <ScoreBars
            primary={primary}
            secondaries={secondaries}
            scores={scores}
          />
        </div>
      ) : null}
    </section>
  )
}
