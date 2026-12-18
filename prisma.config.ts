import { defineConfig } from 'prisma/config'

// Carrega o .env da raiz (Node 22+); sem o arquivo, valem os padrões do código.
try { process.loadEnvFile() } catch {}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'tsx prisma/seed.ts' },
  datasource: { url: process.env.DATABASE_URL ?? 'file:./prisma/dev.db' },
})
