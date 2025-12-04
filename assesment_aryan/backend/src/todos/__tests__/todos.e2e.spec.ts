import request from 'supertest';
import { createTestApp } from '../../../test/utils/test-app';

let app: any;

beforeAll(async () => {
  app = await createTestApp();
  await app.init();
});

afterAll(async () => {
  await app.close();
});

describe('Todos API e2e', () => {
  it('GET /todos without auth returns 401', async () => {
    await request(app.getHttpServer()).get('/todos').expect(401);
  });

  it('create and update todo flow', async () => {
    const login = await request(app.getHttpServer()).post('/auth/login').send({ username: 'test', password: 'test' }).expect(200);
    const token = login.body.token;
    const create = await request(app.getHttpServer())
      .post('/todos')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'e2e todo' })
      .expect(201);
    const id = create.body.id;
    await request(app.getHttpServer())
      .put(`/todos/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'updated', version: create.body.version })
      .expect(200);
  });
});
