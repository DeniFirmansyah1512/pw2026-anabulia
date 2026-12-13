import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'node prisma/seed.js' },
  datasource: {
    // DIRECT_URL dipakai untuk migration. Cadangan palsu supaya `prisma generate`
    // (postinstall) tidak error di laptop yang .env-nya belum diisi.
    url: process.env.DIRECT_URL || 'postgresql://user:password@localhost:5432/placeholder',
  },
});
