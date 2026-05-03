import type { ConstitutionName } from './constitution'

export interface Question {
  id: string
  text: string
  type: 'choice'
  constitution: ConstitutionName
  reverse: boolean
}

export type AnswerMap = Record<string, number>

export type Gender = '男' | '女'
