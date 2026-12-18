import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../generated/prisma/client'
import { normalize } from './normalize'
import { SKILL_SLOTS, type CombatDto, type DigimonDetailDto, type DigimonDto, type Filters, type MetaDto, type Repository } from './types'


// Colunas de combate numéricas do banco, na ordem da tabela da Digidex.
const NUMERIC = ['hp', 'sp', 'str', 'int', 'def', 'res', 'spd'] as const

const include = {
  stage: true,
  attribute: true,
  affinities: { include: { element: true } },
  skills: { include: { elements: { include: { element: true } } } },
} as const

type Row = {
  id: number
  name: string
  image: string | null
  species: string
  color: string
  description: string
  stage: { name: string }
  attribute: { name: string }
  field: string | null
  cc: boolean | null
  dot: boolean | null
  defBreak: boolean | null
  affinities: { kind: string; element: { name: string } }[]
  skills: { slot: number; elements: { element: { name: string } }[] }[]
} & Record<(typeof NUMERIC)[number], number | null>

// null no banco = dado ainda não confirmado → a chave simplesmente não vai no JSON (a tabela mostra "—").
function toDto(row: Row): DigimonDto {
  const combat: CombatDto = {}
  const strong = row.affinities.filter(item => item.kind === 'STRONG').map(item => item.element.name)
  const weak = row.affinities.filter(item => item.kind === 'WEAK').map(item => item.element.name)
  if (strong.length) combat.strong = strong
  if (weak.length) combat.weak = weak
  if (row.field !== null) combat.field = row.field
  for (const key of NUMERIC) if (row[key] !== null) combat[key] = row[key]
  for (const key of ['cc', 'dot', 'defBreak'] as const) if (row[key] !== null) combat[key] = row[key]
  for (const skill of row.skills) combat[SKILL_SLOTS[skill.slot - 1]] = skill.elements.map(item => item.element.name)

  return {
    id: row.id,
    number: `#${String(row.id).padStart(3, '0')}`,
    name: row.name,
    ...(row.image ? { image: row.image } : {}),
    stage: row.stage.name,
    attribute: row.attribute.name,
    type: row.species,
    color: row.color,
    description: row.description,
    ...(Object.keys(combat).length ? { combat } : {}),
  }
}

export function createPrismaRepository(url = process.env.DATABASE_URL ?? 'file:./prisma/dev.db'): Repository & { close(): Promise<void> } {
  const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) })

  return {
    async list(filters: Filters) {
      const skillWhere = filters.skillElement
        ? { skills: { some: { ...(filters.skillSlot ? { slot: SKILL_SLOTS.indexOf(filters.skillSlot) + 1 } : {}), elements: { some: { element: { name: filters.skillElement } } } } } }
        : {}
      const rows = (await prisma.digimon.findMany({
        where: {
          ...(filters.stage ? { stage: { name: filters.stage } } : {}),
          ...(filters.attribute ? { attribute: { name: filters.attribute } } : {}),
          ...(filters.weak ? { affinities: { some: { kind: 'WEAK', element: { name: filters.weak } } } } : {}),
          ...(filters.strong ? { AND: [{ affinities: { some: { kind: 'STRONG', element: { name: filters.strong } } } }] } : {}),
          ...(filters.effect ? { [filters.effect]: true } : {}),
          ...skillWhere,
        },
        include,
        orderBy: { id: 'asc' },
      })) as Row[]

      // A busca por texto ignora acentos (SQLite só ignora maiúsculas em ASCII), igual ao front.
      const term = normalize((filters.q ?? '').trim())
      const matching = term ? rows.filter(row => normalize(`${row.name} ${row.image ?? ''} ${row.species}`).includes(term)) : rows
      const dtos = matching.map(toDto)
      if (filters.sort === 'name') dtos.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
      if (filters.sort === 'reverse') dtos.sort((a, b) => b.name.localeCompare(a.name, 'pt-BR'))
      return dtos
    },

    async get(id: number): Promise<DigimonDetailDto | null> {
      const row = (await prisma.digimon.findUnique({ where: { id }, include })) as Row | null
      if (!row) return null
      const step = await prisma.evolutionStep.findFirst({ where: { digimonId: id }, select: { lineId: true } })
      const line = step
        ? await prisma.evolutionStep.findMany({ where: { lineId: step.lineId }, orderBy: { position: 'asc' }, include: { digimon: { select: { name: true } } } })
        : []
      return { ...toDto(row), evolutionLine: line.map(item => item.digimon.name) }
    },

    async meta(): Promise<MetaDto> {
      const [stages, attributes, elements] = await Promise.all([
        prisma.stage.findMany({ orderBy: { rank: 'asc' } }),
        prisma.attribute.findMany({ orderBy: { id: 'asc' } }),
        prisma.element.findMany({ orderBy: { id: 'asc' } }),
      ])
      return { stages: stages.map(item => item.name), attributes: attributes.map(({ name, code }) => ({ name, code })), elements: elements.map(item => item.name) }
    },

    close: () => prisma.$disconnect(),
  }
}
