import { describe, expect, it } from 'vitest'
import {
  calculateRawScores,
  calculateTransformedScores,
  determineConstitution,
  getQuestionCounts,
} from './scoring'
import type { Question } from '../types/question'

const sampleQuestions: Question[] = [
  {
    id: 'p1',
    text: '平和题 1',
    type: 'choice',
    constitution: '平和质',
    reverse: false,
  },
  {
    id: 'p2',
    text: '平和题 2',
    type: 'choice',
    constitution: '平和质',
    reverse: false,
  },
  {
    id: 'q1',
    text: '气虚题 1',
    type: 'choice',
    constitution: '气虚质',
    reverse: false,
  },
  {
    id: 'q2',
    text: '气虚题 2',
    type: 'choice',
    constitution: '气虚质',
    reverse: false,
  },
  {
    id: 'y1',
    text: '阳虚题 1',
    type: 'choice',
    constitution: '阳虚质',
    reverse: false,
  },
  {
    id: 'y2',
    text: '阳虚题 2',
    type: 'choice',
    constitution: '阳虚质',
    reverse: false,
  },
]

describe('scoring utilities', () => {
  it('calculates raw and transformed scores', () => {
    const answers = {
      p1: 5,
      p2: 4,
      q1: 2,
      q2: 1,
      y1: 4,
      y2: 5,
    }

    const rawScores = calculateRawScores(answers, sampleQuestions)
    const counts = getQuestionCounts(sampleQuestions)
    const transformed = calculateTransformedScores(rawScores, counts)

    expect(rawScores['平和质']).toBe(9)
    expect(rawScores['阳虚质']).toBe(9)
    expect(transformed['平和质']).toBe(87.5)
    expect(transformed['气虚质']).toBe(12.5)
    expect(transformed['阳虚质']).toBe(87.5)
  })

  it('prefers balanced constitution when balanced score is high and others are low', () => {
    const decision = determineConstitution({
      平和质: 75,
      气虚质: 20,
      阳虚质: 18,
      阴虚质: 12,
      痰湿质: 15,
      湿热质: 10,
      血瘀质: 8,
      气郁质: 22,
      特禀质: 16,
    })

    expect(decision.primary).toBe('平和质')
    expect(decision.secondaries).toEqual([])
    expect(decision.isBalanced).toBe(true)
  })

  it('returns highest biased constitution and secondary constitutions above threshold', () => {
    const decision = determineConstitution({
      平和质: 45,
      气虚质: 34,
      阳虚质: 51,
      阴虚质: 28,
      痰湿质: 35,
      湿热质: 22,
      血瘀质: 31,
      气郁质: 29,
      特禀质: 18,
    })

    expect(decision.primary).toBe('阳虚质')
    expect(decision.secondaries).toEqual(['痰湿质', '气虚质', '血瘀质'])
    expect(decision.isBalanced).toBe(false)
  })
})
