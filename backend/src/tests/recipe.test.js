import request from 'supertest';
import app from '../app.js';

describe('Backend basic tests', () => {
  it('GET / responds', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it('GET /api/recipes/search responds 200 or 500 if DB not connected', async () => {
    const res = await request(app).get('/api/recipes/search');
    expect([200,500]).toContain(res.statusCode);
  });
});