import type { ConstitutionMeta } from '../types/constitution'

export const CONSTITUTIONS: ConstitutionMeta[] = [
  {
    key: 'pingHe',
    name: '平和质',
    subtitle: '气血调和，状态相对稳定',
    color: '#4c8f64',
    softColor: '#dcedde',
  },
  {
    key: 'qiXu',
    name: '气虚质',
    subtitle: '容易疲乏，元气略显不足',
    color: '#6aa36f',
    softColor: '#e5f2df',
  },
  {
    key: 'yangXu',
    name: '阳虚质',
    subtitle: '温煦不足，偏冷、偏虚寒',
    color: '#7fb16e',
    softColor: '#edf6de',
  },
  {
    key: 'yinXu',
    name: '阴虚质',
    subtitle: '津液偏少，偏干、偏热',
    color: '#9aae68',
    softColor: '#f3f1dd',
  },
  {
    key: 'tanShi',
    name: '痰湿质',
    subtitle: '运化偏慢，偏黏滞、偏沉重',
    color: '#86a881',
    softColor: '#e7f0e4',
  },
  {
    key: 'shiRe',
    name: '湿热质',
    subtitle: '湿与热交织，偏闷、偏黏',
    color: '#9f9f56',
    softColor: '#f5f0d6',
  },
  {
    key: 'xueYu',
    name: '血瘀质',
    subtitle: '运行不畅，偏刺痛、偏暗沉',
    color: '#927665',
    softColor: '#efe3dc',
  },
  {
    key: 'qiYu',
    name: '气郁质',
    subtitle: '情绪易郁滞，偏紧绷、偏敏感',
    color: '#7f8b62',
    softColor: '#ebeedf',
  },
  {
    key: 'teBing',
    name: '特禀质',
    subtitle: '体质偏敏感，需更留意外界刺激',
    color: '#7b9573',
    softColor: '#e8f3e8',
  },
]

export const CONSTITUTION_ORDER = CONSTITUTIONS.map((item) => item.name)

export const CONSTITUTION_NAME_TO_KEY = CONSTITUTIONS.reduce<
  Record<string, ConstitutionMeta['key']>
>((accumulator, item) => {
  accumulator[item.name] = item.key
  return accumulator
}, {})
