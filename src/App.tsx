import { useEffect, useMemo, useState } from 'react'
import { APP_VERSION } from './config/app'
import { ComplianceNotice } from './components/ComplianceNotice'
import { ConstitutionAccordion } from './components/ConstitutionAccordion'
import { ConstitutionMiniChart } from './components/ConstitutionMiniChart'
import { DetailedScoresPanel } from './components/DetailedScoresPanel'
import { OptionButton } from './components/OptionButton'
import { ResultSummaryCard } from './components/ResultSummaryCard'
import { constitutionContentMap } from './data/constitutionContent'
import { questions, QUESTION_OPTIONS } from './data/questions'
import {
  calculateRawScores,
  calculateTransformedScores,
  determineConstitution,
  getQuestionCounts,
} from './utils/scoring'
import {
  clearQuizDraft,
  loadLatestResult,
  loadQuizDraft,
  saveLatestResult,
  saveQuizDraft,
} from './utils/storage'
import type { Gender } from './types/question'
import type { QuizDraft, SavedResult } from './types/result'

type AppView = 'quiz' | 'result'
type QuestionnaireMode = 'single'

const QUESTIONNAIRE_MODE: QuestionnaireMode = 'single'
const TOTAL_QUESTIONS = questions.length
const AGE_MIN = 18
const AGE_MAX = 80

const emptyDraft: QuizDraft = {
  age: '',
  gender: '',
  currentIndex: 0,
  answers: {},
}

const createResultSummary = (result: SavedResult) => {
  const primaryContent = constitutionContentMap[result.primary]

  if (result.secondaries.length) {
    return `我的中医体质测试结果：当前体质倾向以【${result.primary}】为主，兼有【${result.secondaries.join(
      '、',
    )}】倾向。调养重点：${primaryContent.careFocus}。本测试仅作健康参考，不代表疾病诊断。`
  }

  return `我的中医体质测试结果：当前体质倾向以【${result.primary}】为主。调养重点：${primaryContent.careFocus}。本测试仅作健康参考，不代表疾病诊断。`
}

const getStoredDraft = (): QuizDraft => {
  const draft = loadQuizDraft()

  if (!draft) {
    return emptyDraft
  }

  return {
    age: draft.age ?? '',
    gender: draft.gender ?? '',
    currentIndex: Math.min(
      Math.max(draft.currentIndex ?? 0, 0),
      TOTAL_QUESTIONS - 1,
    ),
    answers: draft.answers ?? {},
  }
}

const App = () => {
  const [view, setView] = useState<AppView>('quiz')
  const [age, setAge] = useState(() => getStoredDraft().age)
  const [gender, setGender] = useState<Gender | ''>(() => getStoredDraft().gender)
  const [currentIndex, setCurrentIndex] = useState(
    () => getStoredDraft().currentIndex,
  )
  const [answers, setAnswers] = useState(() => getStoredDraft().answers)
  const [result, setResult] = useState<SavedResult | null>(null)
  const [lastResult, setLastResult] = useState<SavedResult | null>(() =>
    loadLatestResult(),
  )
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!statusMessage) {
      return undefined
    }

    const timer = window.setTimeout(() => setStatusMessage(''), 2400)

    return () => window.clearTimeout(timer)
  }, [statusMessage])

  useEffect(() => {
    saveQuizDraft({
      age,
      gender,
      currentIndex,
      answers,
    })
  }, [age, gender, currentIndex, answers])

  const questionCounts = useMemo(() => getQuestionCounts(questions), [])
  const currentQuestion = questions[currentIndex]
  const currentAnswer = answers[currentQuestion.id]
  const answeredCount = Object.keys(answers).length
  const numericAge = Number(age)
  const ageIsValid =
    age.trim() !== '' &&
    Number.isInteger(numericAge) &&
    numericAge >= AGE_MIN &&
    numericAge <= AGE_MAX
  const profileIsValid = ageIsValid && gender !== ''
  const isLastQuestion = currentIndex === TOTAL_QUESTIONS - 1
  const questionAnswered = typeof currentAnswer === 'number'
  const canAdvance = profileIsValid && questionAnswered
  const canSubmit = profileIsValid && answeredCount === TOTAL_QUESTIONS

  const progressPercent = ((currentIndex + 1) / TOTAL_QUESTIONS) * 100
  const questionHint = !profileIsValid
    ? '请先完善年龄与性别信息，再开始作答。'
    : !questionAnswered
      ? '选择一个最符合你近期状态的选项后，才可以继续。'
      : isLastQuestion && !canSubmit
        ? '完成全部题目后，就可以查看体质结果。'
        : isLastQuestion
          ? '你已完成全部题目，可以生成体质结果。'
          : '根据最近一段时间的真实感受作答即可。'

  const saveResultState = (nextResult: SavedResult) => {
    setResult(nextResult)
    setLastResult(nextResult)
    saveLatestResult(nextResult)
  }

  const handleAnswer = (value: number) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: value,
    }))
  }

  const handleGenerateResult = () => {
    const rawScores = calculateRawScores(answers, questions)
    const transformedScores = calculateTransformedScores(rawScores, questionCounts)
    const decision = determineConstitution(transformedScores)
    const nextResult: SavedResult = {
      age: numericAge,
      gender: gender as Gender,
      answers,
      completedAt: new Date().toISOString(),
      rawScores,
      transformedScores,
      questionCounts,
      ...decision,
    }

    saveResultState(nextResult)
    clearQuizDraft()
    setView('result')
    setStatusMessage('')
  }

  const handleNext = () => {
    if (!profileIsValid || !questionAnswered) {
      setStatusMessage(questionHint)
      return
    }

    if (isLastQuestion) {
      handleGenerateResult()
      return
    }

    setCurrentIndex((previous) => previous + 1)
  }

  const handleSubmit = () => {
    if (!canSubmit) {
      setStatusMessage('还有题目未完成，请继续作答后再查看结果。')
      return
    }

    handleGenerateResult()
  }

  const handleReset = () => {
    setAge(emptyDraft.age)
    setGender(emptyDraft.gender)
    setCurrentIndex(emptyDraft.currentIndex)
    setAnswers(emptyDraft.answers)
    setResult(null)
    setView('quiz')
    clearQuizDraft()
    setStatusMessage('')
  }

  const handleSaveCurrent = () => {
    if (!result) {
      return
    }

    saveLatestResult(result)
    setLastResult(result)
    setStatusMessage('本次结果已保存到本地。')
  }

  const handleCopySummary = async () => {
    if (!result) {
      return
    }

    try {
      await navigator.clipboard.writeText(createResultSummary(result))
      setStatusMessage('结果摘要已复制。')
    } catch {
      setStatusMessage('复制失败，请检查浏览器剪贴板权限。')
    }
  }

  const handleViewLastResult = () => {
    if (!lastResult) {
      return
    }

    setResult(lastResult)
    setView('result')
    setStatusMessage('')
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(226,241,224,0.96),_rgba(247,243,232,0.9)_42%,_#f6f2e7_100%)] px-4 py-4 text-slate-800">
      <div className="mx-auto max-w-[430px]">
        <div className="overflow-hidden rounded-[30px] border border-white/70 bg-white/55 shadow-[0_24px_60px_rgba(74,107,78,0.12)] backdrop-blur">
          {view === 'quiz' ? (
            <section className="px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-4">
              <div className="rounded-[28px] border border-white/80 bg-[linear-gradient(160deg,_rgba(229,243,227,0.98),_rgba(248,244,236,0.98))] p-5 shadow-[0_14px_34px_rgba(76,143,100,0.08)]">
                <p className="text-sm font-semibold text-emerald-700">
                  中医体质测试
                </p>
                <h1 className="mt-2 font-title text-[34px] font-semibold leading-tight text-slate-900">
                  根据你近期的身体感受，了解当前体质倾向
                </h1>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  体质会随季节、作息、饮食和压力变化，本测试仅作健康参考。
                </p>
                {lastResult ? (
                  <button
                    type="button"
                    onClick={handleViewLastResult}
                    className="mt-4 inline-flex items-center rounded-full border border-emerald-200 bg-white/90 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
                  >
                    查看上次结果
                  </button>
                ) : null}
              </div>

              <div className="mt-4 rounded-[26px] border border-white/80 bg-white/92 p-5 shadow-[0_14px_30px_rgba(76,143,100,0.07)]">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-title text-2xl font-semibold text-slate-900">
                    基本信息
                  </h2>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    当前模式：{QUESTIONNAIRE_MODE === 'single' ? '逐题作答' : '整页滚动'}
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label
                      htmlFor="age"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      年龄
                    </label>
                    <input
                      id="age"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={age}
                      onChange={(event) =>
                        setAge(
                          event.target.value.replace(/[^\d]/g, '').slice(0, 2),
                        )
                      }
                      placeholder="请输入 18-80 岁"
                      className="h-12 w-full rounded-[18px] border border-emerald-200 bg-[rgba(244,249,243,0.96)] px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500"
                    />
                    {!ageIsValid && age !== '' ? (
                      <p className="mt-2 text-xs text-amber-700">
                        年龄需为 {AGE_MIN}-{AGE_MAX} 岁的整数。
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-slate-700">
                      性别
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {(['男', '女'] as Gender[]).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setGender(item)}
                          className={`h-12 rounded-full border text-sm font-semibold transition ${
                            gender === item
                              ? 'border-transparent bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] text-white shadow-[0_12px_24px_rgba(92,148,103,0.18)]'
                              : 'border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-50'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-[28px] border border-white/80 bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(241,247,240,0.96))] p-5 shadow-[0_16px_34px_rgba(76,143,100,0.08)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    第 {currentIndex + 1} 题
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {currentIndex + 1} / {TOTAL_QUESTIONS}
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-full bg-emerald-100/90">
                  <div
                    className="h-2 rounded-full bg-[linear-gradient(90deg,_#6b9f71,_#8abd7e)] transition-[width] duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <p className="mt-3 text-xs leading-6 text-slate-500">
                  已完成 {answeredCount} 题，请根据近期真实感受作答。
                </p>

                <h2 className="mt-5 text-[28px] font-semibold leading-[1.55] text-slate-900">
                  {currentQuestion.text}
                </h2>

                <div className="mt-6 grid gap-3">
                  {QUESTION_OPTIONS.map((option) => (
                    <OptionButton
                      key={option.value}
                      label={option.label}
                      selected={currentAnswer === option.value}
                      onClick={() => handleAnswer(option.value)}
                    />
                  ))}
                </div>
              </div>

              <div className="sticky bottom-0 mt-4 rounded-[26px] border border-white/80 bg-white/92 p-4 shadow-[0_18px_34px_rgba(76,143,100,0.1)] backdrop-blur">
                <p className="text-sm leading-6 text-slate-600">
                  {statusMessage || questionHint}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() =>
                      setCurrentIndex((previous) => Math.max(previous - 1, 0))
                    }
                    className="h-12 rounded-full border border-emerald-200 bg-white text-sm font-semibold text-emerald-900 transition disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    上一题
                  </button>
                  {isLastQuestion ? (
                    <button
                      type="button"
                      disabled={!canSubmit}
                      onClick={handleSubmit}
                      className="h-12 rounded-full bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] text-sm font-semibold text-white shadow-[0_14px_28px_rgba(92,148,103,0.22)] transition disabled:cursor-not-allowed disabled:bg-emerald-300 disabled:shadow-none"
                    >
                      生成结果
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAdvance}
                      onClick={handleNext}
                      className="h-12 rounded-full bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] text-sm font-semibold text-white shadow-[0_14px_28px_rgba(92,148,103,0.22)] transition disabled:cursor-not-allowed disabled:bg-emerald-300 disabled:shadow-none"
                    >
                      下一题
                    </button>
                  )}
                </div>
                <p className="mt-4 text-center text-xs text-slate-400">
                  版本：{APP_VERSION}
                </p>
              </div>
            </section>
          ) : result ? (
            <section className="px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-4">
              <div className="space-y-4">
                <ResultSummaryCard result={result} />
                <ConstitutionMiniChart
                  primary={result.primary}
                  secondaries={result.secondaries}
                  scores={result.transformedScores}
                />
                <ConstitutionAccordion
                  constitution={result.primary}
                  variant="primary"
                />
                {result.secondaries.map((constitution) => (
                  <ConstitutionAccordion
                    key={constitution}
                    constitution={constitution}
                    variant="secondary"
                  />
                ))}
                <DetailedScoresPanel
                  primary={result.primary}
                  secondaries={result.secondaries}
                  scores={result.transformedScores}
                />
                <ComplianceNotice />

                <section className="rounded-[26px] border border-white/80 bg-white/92 p-5 shadow-[0_14px_32px_rgba(76,143,100,0.08)]">
                  <h2 className="font-title text-2xl font-semibold text-slate-900">
                    本页操作
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {statusMessage || '可以重新测试、保存本次结果，或复制结果摘要后发送给客户。'}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-12 rounded-full border border-emerald-200 bg-white text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
                    >
                      重新测试
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveCurrent}
                      className="h-12 rounded-full bg-[linear-gradient(135deg,_#5c9467,_#77ad76)] text-sm font-semibold text-white shadow-[0_14px_28px_rgba(92,148,103,0.22)] transition hover:brightness-105"
                    >
                      保存本次结果
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="h-12 rounded-full border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
                    >
                      复制结果摘要
                    </button>
                  </div>
                  <p className="mt-4 text-center text-xs text-slate-400">
                    版本：{APP_VERSION}
                  </p>
                </section>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </main>
  )
}

export default App
