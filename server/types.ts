// Contrato da API. O formato de DigimonDto espelha `Entry` / `CombatData` de src/App.tsx,
// então o front pode trocar a lista fixa por fetch('/api/digimon') sem mudar a tabela.

export const SKILL_SLOTS = ['skill1', 'skill2', 'skill3'] as const
export const SKILL_EFFECTS = ['cc', 'dot', 'defBreak'] as const
export const SORTS = ['name', 'reverse', 'index'] as const

export type SkillSlot = (typeof SKILL_SLOTS)[number]
export type SkillEffect = (typeof SKILL_EFFECTS)[number]
export type Sort = (typeof SORTS)[number]

export type CombatDto = Partial<
  Record<'strong' | 'weak' | SkillSlot, string[]> &
    Record<SkillEffect, boolean> &
    Record<'field', string> &
    Record<'hp' | 'sp' | 'str' | 'int' | 'def' | 'res' | 'spd', number>
>

export type DigimonDto = {
  id: number
  number: string // "#001"
  name: string
  image?: string
  stage: string
  attribute: string
  type: string
  color: string
  description: string
  combat?: CombatDto
}

export type DigimonDetailDto = DigimonDto & { evolutionLine: string[] }

export type Filters = {
  q?: string
  stage?: string
  attribute?: string
  weak?: string
  strong?: string
  skillSlot?: SkillSlot
  skillElement?: string
  effect?: SkillEffect
  sort: Sort
}

export type MetaDto = { stages: string[]; attributes: { name: string; code: string }[]; elements: string[] }

export interface Repository {
  list(filters: Filters): Promise<DigimonDto[]>
  get(id: number): Promise<DigimonDetailDto | null>
  meta(): Promise<MetaDto>
}
