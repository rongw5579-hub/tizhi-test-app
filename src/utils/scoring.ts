import { CONSTITUTION_ORDER } from '../data/constitutions'
import type { ConstitutionName } from '../types/constitution'
import type { ConstitutionDecision } from '../types/result'
import type { AnswerMap, Question } from '../types/question'

export const SCORE_RULES = {
  balancedPrimaryMin: 60,
  balancedSecondaryMax: 30,
  secondaryMin: 30,
} as const

export const reverseScore = (score: number) => 6 - score

export const getQuestionCounts = (questionList: Question[]) => {
  const counts = {} as Record<ConstitutionName, number>

  CONSTITUTION_ORDER.forEach((constitution) => {
    counts[constitution] = 0
  })

  questionList.forEach((question) => {
    counts[question.constitution] += 1
  })

  return counts
}

export const calculateRawScores = (
  answers: AnswerMap,
  questionList: Question[],
) => {
  const rawScores = {} as Record<ConstitutionName, number>

  CONSTITUTION_ORDER.forEach((constitution) => {
    rawScores[constitution] = 0
  })

  questionList.forEach((question) => {
    const score = answers[question.id]

    if (!score) {
      return
    }

    rawScores[question.constitution] += question.reverse
      ? reverseScore(score)
      : score
  })

  return rawScores
}

export const calculateTransformedScores = (
  rawScores: Record<ConstitutionName, number>,
  questionCounts: Record<ConstitutionName, number>,
) => {
  const transformedScores = {} as Record<ConstitutionName, number>

  CONSTITUTION_ORDER.forEach((constitution) => {
    const itemCount = questionCounts[constitution]

    if (itemCount === 0) {
      transformedScores[constitution] = 0
      return
    }

    const transformed =
      ((rawScores[constitution] - itemCount) / (itemCount * 4)) * 100

    transformedScores[constitution] = Number(transformed.toFixed(1))
  })

  return transformedScores
}

export const determineConstitution = (
  transformedScores: Record<ConstitutionName, number>,
): ConstitutionDecision => {
  const balancedScore = transformedScores['平和质']
  const biasedEntries = CONSTITUTION_ORDER.filter(
    (constitution) => constitution !== '平和质',
  ).map((constitution) => ({
    constitution,
    score: transformedScores[constitution],
  }))

  const sortedBiased = [...biasedEntries].sort((left, right) => {
    if (right.score === left.score) {
      return CONSTITUTION_ORDER.indexOf(left.constitution) -
        CONSTITUTION_ORDER.indexOf(right.constitution)
    }

    return right.score - left.score
  })

  const highestBiased = sortedBiased[0]
  const isBalanced =
    balancedScore >= SCORE_RULES.balancedPrimaryMin &&
    highestBiased.score < SCORE_RULES.balancedSecondaryMax

  if (isBalanced) {
    return {
      primary: '平和质',
      secondaries: [],
      isBalanced: true,
    }
  }

  return {
    primary: highestBiased.constitution,
    secondaries: sortedBiased
      .filter(
        ({ constitution, score }) =>
          constitution !== highestBiased.constitution &&
          score >= SCORE_RULES.secondaryMin,
      )
      .map(({ constitution }) => constitution),
    isBalanced: false,
  }
}

/*
示例：
const rawScores = calculateRawScores(
  { q001: 5, q002: 4, q003: 5, q004: 4, q005: 5 },
  questions,
)
const questionCounts = getQuestionCounts(questions)
const transformed = calculateTransformedScores(rawScores, questionCounts)
const result = determineConstitution(transformed)
*/
