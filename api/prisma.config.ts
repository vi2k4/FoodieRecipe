import dotenv from 'dotenv';
import { defineConfig, env } from 'prisma/config';

// Development: đọc DATABASE_URL từ file .env.
// Production: sử dụng biến môi trường do hệ thống cung cấp.
if (process.env.NODE_ENV !== 'production') {
  dotenv.config();
}

export default defineConfig({
  schema: 'prisma/schema.prisma',

  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },

  datasource: {
    url: env('DATABASE_URL'),
  },
});
