import { useState } from 'react'
import { constitutionContentMap } from '../data/constitutionContent'
import type { ConstitutionName } from '../types/constitution'

interface ConstitutionAccordionProps {
  constitution: ConstitutionName
  variant: 'primary' | 'secondary'
}

const SECTION_TITLES = [
  '这个体质是什么意思？',
  '为什么会形成这种体质？',
  '这种体质常见困扰',
  '这种体质容易被什么影响？',
  '日常养护建议',
]

export const ConstitutionAccordion = ({
  constitution,
  variant,
}: ConstitutionAccordionProps) => {
  const content = constitutionContentMap[constitution]
  const [expanded, setExpanded] = useState(variant === 'primary')
  const [openIndexes, setOpenIndexes] = useState<number[]>(
    variant === 'primary' ? [0, 1] : [],
  )

  const toggleSection = (index: number) => {
    setOpenIndexes((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    )
  }

  if (variant === 'secondary' && !expanded) {
    return (
      <section className="rounded-[24px] border border-white/80 bg-white/90 p-5 shadow-[0_14px_32px_rgba(76,143,100,0.08)]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
          兼夹体质解读
        </p>
        <h3 className="mt-3 font-title text-2xl font-semibold text-slate-900">
          {content.name}
        </h3>
        <p className="mt-2 text-sm text-slate-500">{content.subtitle}</p>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          {content.summary}
        </p>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-4 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
        >
          点击展开
        </button>
      </section>
    )
  }

  return (
    <section className="rounded-[26px] border border-white/80 bg-white/92 p-5 shadow-[0_16px_34px_rgba(76,143,100,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            {variant === 'primary' ? '主要体质解读' : '兼夹体质解读'}
          </span>
          <h3 className="mt-3 font-title text-2xl font-semibold text-slate-900">
            {content.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{content.subtitle}</p>
        </div>
        {variant === 'secondary' ? (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="rounded-full border border-emerald-100 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            收起
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-sm leading-7 text-slate-700">{content.summary}</p>

      <div className="mt-5 space-y-3">
        {content.sections.map((section, index) => {
          const isOpen = openIndexes.includes(index)

          return (
            <div
              key={`${content.key}-${section.title}`}
              className="overflow-hidden rounded-[20px] border border-emerald-100 bg-[rgba(241,248,241,0.8)]"
            >
              <button
                type="button"
                onClick={() => toggleSection(index)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="text-sm font-semibold text-slate-800">
                  {SECTION_TITLES[index] ?? section.title}
                </span>
                <span className="text-lg leading-none text-emerald-700">
                  {isOpen ? '×' : '+'}
                </span>
              </button>
              {isOpen ? (
                <div className="border-t border-emerald-100 px-4 py-4 text-sm leading-7 text-slate-700">
                  {section.content}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}
