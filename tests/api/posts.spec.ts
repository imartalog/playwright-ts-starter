import { test, expect } from '@playwright/test';

/**
 * API tests against https://jsonplaceholder.typicode.com (a free fake REST API).
 * The `request` fixture uses baseURL from the "api" project in playwright.config.ts.
 */
type Post = { userId: number; id: number; title: string; body: string };

test.describe('Posts API', () => {
  test('GET /posts returns a list @smoke', async ({ request }) => {
    const response = await request.get('/posts');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const posts: Post[] = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    // Schema-style check on the first item
    expect(posts[0]).toEqual(
      expect.objectContaining({
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      }),
    );
  });

  test('GET /posts/1 returns a single post', async ({ request }) => {
    const response = await request.get('/posts/1');
    expect(response.ok()).toBeTruthy();

    const post: Post = await response.json();
    expect(post.id).toBe(1);
  });

  test('GET with query param filters by user', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 2 } });
    const posts: Post[] = await response.json();

    expect(posts.length).toBeGreaterThan(0);
    for (const p of posts) expect(p.userId).toBe(2);
  });

  test('POST /posts creates a post', async ({ request }) => {
    const newPost = { title: 'Playwright', body: 'API testing with TypeScript', userId: 1 };
    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created).toMatchObject(newPost);
    expect(created.id).toBeDefined();
  });

  test('PATCH /posts/1 updates the title', async ({ request }) => {
    const response = await request.patch('/posts/1', { data: { title: 'Updated title' } });
    expect(response.status()).toBe(200);
    expect((await response.json()).title).toBe('Updated title');
  });

  test('DELETE /posts/1 succeeds', async ({ request }) => {
    const response = await request.delete('/posts/1');
    expect(response.status()).toBe(200);
  });

  test('GET unknown post returns 404', async ({ request }) => {
    const response = await request.get('/posts/999999');
    expect(response.status()).toBe(404);
  });
});
