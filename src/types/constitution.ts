export type ConstitutionKey =
  | 'pingHe'
  | 'qiXu'
  | 'yangXu'
  | 'yinXu'
  | 'tanShi'
  | 'shiRe'
  | 'xueYu'
  | 'qiYu'
  | 'teBing'

export type ConstitutionName =
  | '平和质'
  | '气虚质'
  | '阳虚质'
  | '阴虚质'
  | '痰湿质'
  | '湿热质'
  | '血瘀质'
  | '气郁质'
  | '特禀质'

export interface ConstitutionMeta {
  key: ConstitutionKey
  name: ConstitutionName
  subtitle: string
  color: string
  softColor: string
}

export interface ConstitutionSection {
  title: string
  content: string
}

export interface ConstitutionContent extends ConstitutionMeta {
  summary: string
  careFocus: string
  sections: ConstitutionSection[]
}
