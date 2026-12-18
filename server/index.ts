import { createApp } from './app'
import { createPrismaRepository } from './prisma-repository'

// Carrega o .env da raiz (Node 22+); sem o arquivo, valem os padrões do código.
try { process.loadEnvFile() } catch {}

const repo = createPrismaRepository()
const port = Number(process.env.API_PORT ?? 3001)
const server = createApp(repo).listen(port, () => console.log(`API em http://localhost:${port}/api`))

for (const signal of ['SIGINT', 'SIGTERM'] as const)
  process.on(signal, () => { server.close(() => repo.close().finally(() => process.exit(0))) })
