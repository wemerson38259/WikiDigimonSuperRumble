import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../generated/prisma/client'
import { digimonSeed, evolutionLines } from './seed-data'

// Carrega o .env da raiz (Node 22+); sem o arquivo, valem os padrões do código.
try { process.loadEnvFile() } catch {}

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? 'file:./prisma/dev.db' })
const prisma = new PrismaClient({ adapter })

const stages = ['Novato', 'Campeão', 'Perfeito', 'Mega']
const attributes = [['Dados', 'Da'], ['Vacina', 'Va'], ['Vírus', 'Vi']] as const
const elements = ['Água', 'Fogo', 'Terra', 'Luz', 'Trevas', 'Gelo', 'Vento', 'Metal', 'Planta', 'Físico', 'Trovão']

async function main() {
  // Tabelas de referência
  for (const [index, name] of stages.entries())
    await prisma.stage.upsert({ where: { name }, update: { rank: index + 1 }, create: { name, rank: index + 1 } })
  for (const [name, code] of attributes)
    await prisma.attribute.upsert({ where: { name }, update: { code }, create: { name, code } })
  for (const name of elements)
    await prisma.element.upsert({ where: { name }, update: {}, create: { name } })

  const stageId = Object.fromEntries((await prisma.stage.findMany()).map(item => [item.name, item.id]))
  const attributeId = Object.fromEntries((await prisma.attribute.findMany()).map(item => [item.name, item.id]))

  // Digimon (ids seguem a ordem da lista = nº do catálogo)
  for (const [index, entry] of digimonSeed.entries()) {
    const data = {
      image: entry.image ?? null,
      species: entry.type,
      color: entry.color,
      description: entry.description,
      stageId: stageId[entry.stage],
      attributeId: attributeId[entry.attribute],
    }
    await prisma.digimon.upsert({ where: { name: entry.name }, update: data, create: { id: index + 1, name: entry.name, ...data } })
  }

  // Linhas evolutivas
  const digimonId = Object.fromEntries((await prisma.digimon.findMany()).map(item => [item.name, item.id]))
  for (const names of evolutionLines) {
    const name = names.join(' > ')
    await prisma.evolutionLine.upsert({
      where: { name },
      update: {},
      create: { name, steps: { create: names.map((digimon, position) => ({ position, digimonId: digimonId[digimon] })) } },
    })
  }

  console.log(`Seed ok: ${await prisma.digimon.count()} digimon, ${await prisma.evolutionLine.count()} linhas evolutivas`)
}

main().catch(error => { console.error(error); process.exit(1) }).finally(() => prisma.$disconnect())
