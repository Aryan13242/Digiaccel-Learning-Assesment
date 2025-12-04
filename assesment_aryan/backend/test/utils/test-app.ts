import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../src/app.module';

export async function createTestApp() {
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_TYPE = 'sqlite';
  process.env.DATABASE_SQLITE = process.env.TEST_DB_PATH || '/tmp/assessment-test-db/test.sqlite';
  const app = await NestFactory.create(AppModule, { logger: false });
  app.setGlobalPrefix('');
  return app;
}
