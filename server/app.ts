import express from 'express'
import { SKILL_EFFECTS, SKILL_SLOTS, SORTS, type Filters, type Repository } from './types'

const one = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : undefined)

export function createApp(repo: Repository) {
  const app = express()
  app.disable('x-powered-by')

  // Catálogo muda raramente: o navegador reaproveita por 60 s; ETag (padrão do Express) cobre o resto.
  app.use('/api', (_req, res, next) => { res.set('Cache-Control', 'public, max-age=60'); next() })

  app.get('/api/health', (_req, res) => { res.set('Cache-Control', 'no-store').json({ ok: true }) })

  app.get('/api/meta', async (_req, res) => { res.json(await repo.meta()) })

  app.get('/api/digimon', async (req, res) => {
    const { q, stage, attribute, weak, strong, skillSlot, skillElement, effect, sort } = req.query
    const meta = await repo.meta()
    const errors: string[] = []
    const oneOf = (name: string, value: unknown, allowed: readonly string[]) => {
      const text = one(value)
      if (text !== undefined && !allowed.includes(text)) errors.push(`${name} inválido: "${text}" (use ${allowed.join(', ')})`)
      return text
    }

    const filters: Filters = {
      q: one(q),
      stage: oneOf('stage', stage, meta.stages),
      attribute: oneOf('attribute', attribute, meta.attributes.map(item => item.name)),
      weak: oneOf('weak', weak, meta.elements),
      strong: oneOf('strong', strong, meta.elements),
      skillSlot: oneOf('skillSlot', skillSlot, SKILL_SLOTS) as Filters['skillSlot'],
      skillElement: oneOf('skillElement', skillElement, meta.elements),
      effect: oneOf('effect', effect, SKILL_EFFECTS) as Filters['effect'],
      sort: (oneOf('sort', sort, SORTS) ?? 'name') as Filters['sort'],
    }
    if (errors.length) { res.status(400).json({ errors }); return }

    const items = await repo.list(filters)
    res.json({ total: items.length, items })
  })

  app.get('/api/digimon/:id', async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id < 1) { res.status(400).json({ errors: ['id inválido'] }); return }
    const item = await repo.get(id)
    if (!item) { res.status(404).json({ errors: ['Digimon não encontrado'] }); return }
    res.json(item)
  })

  app.use('/api', (_req, res) => { res.status(404).json({ errors: ['Rota não encontrada'] }) })

  // Express 5 repassa erros de handlers async para cá.
  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(error)
    res.status(500).json({ errors: ['Erro interno'] })
  })

  return app
}
