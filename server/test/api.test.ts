// Testa as rotas com uma fonte de dados em memória (mesma interface Repository do Prisma).
// Rodar: pnpm test:api
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { digimonSeed, evolutionLines } from '../../prisma/seed-data'
import { createApp } from '../app'
import { normalize } from '../normalize'
import type { DigimonDetailDto, DigimonDto, Filters, Repository } from '../types'

// Dados de combate fictícios, só para exercitar os filtros.
const combat: Record<string, DigimonDto['combat']> = {
  Agumon: { strong: ['Planta'], weak: ['Água'], hp: 100, cc: true, skill1: ['Fogo'] },
  Gabumon: { weak: ['Fogo'], skill2: ['Gelo', 'Físico'], dot: true },
}
const all: DigimonDto[] = digimonSeed.map((item, index) => ({
  id: index + 1, number: `#${String(index + 1).padStart(3, '0')}`, name: item.name,
  ...(item.image ? { image: item.image } : {}), stage: item.stage, attribute: item.attribute, type: item.type,
  color: item.color, description: item.description, ...(combat[item.name] ? { combat: combat[item.name] } : {}),
}))
const SLOT = { skill1: 'skill1', skill2: 'skill2', skill3: 'skill3' } as const

const memory: Repository = {
  async list(f: Filters) {
    const term = normalize((f.q ?? '').trim())
    const out = all.filter(d =>
      (!f.stage || d.stage === f.stage) && (!f.attribute || d.attribute === f.attribute) &&
      (!f.weak || d.combat?.weak?.includes(f.weak)) && (!f.strong || d.combat?.strong?.includes(f.strong)) &&
      (!f.effect || d.combat?.[f.effect] === true) &&
      (!f.skillElement || (f.skillSlot ? d.combat?.[SLOT[f.skillSlot]]?.includes(f.skillElement) : Object.values(SLOT).some(s => d.combat?.[s]?.includes(f.skillElement!)))) &&
      normalize(`${d.name} ${d.image ?? ''} ${d.type}`).includes(term))
    if (f.sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    if (f.sort === 'reverse') out.sort((a, b) => b.name.localeCompare(a.name, 'pt-BR'))
    return out
  },
  async get(id): Promise<DigimonDetailDto | null> {
    const item = all.find(d => d.id === id)
    return item ? { ...item, evolutionLine: evolutionLines.find(l => l.includes(item.name)) ?? [] } : null
  },
  async meta() {
    return { stages: ['Novato', 'Campeão', 'Perfeito', 'Mega'], attributes: [{ name: 'Dados', code: 'Da' }, { name: 'Vacina', code: 'Va' }, { name: 'Vírus', code: 'Vi' }],
      elements: ['Água', 'Fogo', 'Terra', 'Luz', 'Trevas', 'Gelo', 'Vento', 'Metal', 'Planta', 'Físico', 'Trovão'] }
  },
}

let server: Server, base: string
before(() => new Promise<void>(resolve => { server = createApp(memory).listen(0, () => { base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`; resolve() }) }))
after(() => { server.close() })
const get = async (path: string) => { const res = await fetch(base + path); return { res, body: await res.json() as any } }

describe('API', () => {
  test('lista todos, ordem alfabética por padrão', async () => {
    const { res, body } = await get('/api/digimon')
    assert.equal(res.status, 200)
    assert.equal(body.total, 19)
    assert.equal(body.items[0].name, 'Agumon')
    assert.ok(res.headers.get('etag'))
    assert.equal(res.headers.get('cache-control'), 'public, max-age=60')
  })
  test('filtros de estágio e atributo', async () => {
    const { body } = await get('/api/digimon?stage=Mega&attribute=Dados')
    assert.deepEqual(body.items.map((d: DigimonDto) => d.name), ['MetalGarurumon'])
  })
  test('busca ignora acento e maiúsculas, inclui nome da imagem', async () => {
    assert.deepEqual((await get('/api/digimon?q=REPTIL')).body.items.map((d: DigimonDto) => d.name), ['Agumon', 'Gabumon', 'Guilmon'])
    assert.equal((await get('/api/digimon?q=tailmon')).body.items[0].name, 'Gatomon')
  })
  test('filtros de combate', async () => {
    assert.deepEqual((await get('/api/digimon?weak=Água')).body.items.map((d: DigimonDto) => d.name), ['Agumon'])
    assert.deepEqual((await get('/api/digimon?strong=Planta')).body.items.map((d: DigimonDto) => d.name), ['Agumon'])
    assert.deepEqual((await get('/api/digimon?skillElement=Gelo')).body.items.map((d: DigimonDto) => d.name), ['Gabumon'])
    assert.equal((await get('/api/digimon?skillElement=Gelo&skillSlot=skill1')).body.total, 0)
    assert.deepEqual((await get('/api/digimon?effect=cc')).body.items.map((d: DigimonDto) => d.name), ['Agumon'])
  })
  test('ordenações', async () => {
    assert.equal((await get('/api/digimon?sort=reverse')).body.items[0].name, 'WereGarurumon')
    assert.equal((await get('/api/digimon?sort=index')).body.items[0].name, 'Agumon')
  })
  test('validação devolve 400', async () => {
    const { res, body } = await get('/api/digimon?stage=Xablau&effect=nope')
    assert.equal(res.status, 400)
    assert.equal(body.errors.length, 2)
  })
  test('detalhe com linha evolutiva, 404 e 400', async () => {
    const { body } = await get('/api/digimon/2')
    assert.equal(body.name, 'Gabumon')
    assert.deepEqual(body.evolutionLine, ['Gabumon', 'Garurumon', 'WereGarurumon', 'MetalGarurumon'])
    assert.equal((await get('/api/digimon/999')).res.status, 404)
    assert.equal((await get('/api/digimon/abc')).res.status, 400)
    assert.equal((await get('/api/nada')).res.status, 404)
  })
  test('meta', async () => {
    const { body } = await get('/api/meta')
    assert.equal(body.elements.length, 11)
    assert.deepEqual(body.stages, ['Novato', 'Campeão', 'Perfeito', 'Mega'])
  })
})
