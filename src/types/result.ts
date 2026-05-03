import type { AnswerMap, Gender } from './question'
import type { ConstitutionName } from './constitution'

export interface ConstitutionScores {
  rawScores: Record<ConstitutionName, number>
  transformedScores: Record<ConstitutionName, number>
  questionCounts: Record<ConstitutionName, number>
}

export interface ConstitutionDecision {
  primary: ConstitutionName
  secondaries: ConstitutionName[]
  isBalanced: boolean
}

export interface SavedResult extends ConstitutionScores, ConstitutionDecision {
  age: number
  gender: Gender
  answers: AnswerMap
  completedAt: string
}

export interface QuizDraft {
  age: string
  gender: Gender | ''
  currentIndex: number
  answers: AnswerMap
}
