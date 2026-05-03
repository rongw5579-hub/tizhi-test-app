import type { QuizDraft, SavedResult } from '../types/result'

const RESULT_KEY = 'tizhi:last-result'
const DRAFT_KEY = 'tizhi:quiz-draft'

const safeRead = <T>(key: string): T | null => {
  if (typeof window === 'undefined') {
    return null
  }

  const rawValue = window.localStorage.getItem(key)

  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(rawValue) as T
  } catch {
    return null
  }
}

export const loadLatestResult = () => safeRead<SavedResult>(RESULT_KEY)

export const saveLatestResult = (result: SavedResult) => {
  window.localStorage.setItem(RESULT_KEY, JSON.stringify(result))
}

export const loadQuizDraft = () => safeRead<QuizDraft>(DRAFT_KEY)

export const saveQuizDraft = (draft: QuizDraft) => {
  window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
}

export const clearQuizDraft = () => {
  window.localStorage.removeItem(DRAFT_KEY)
}
