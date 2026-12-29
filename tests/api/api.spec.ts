
import {test,expect} from '@playwright/test';

const BASE = 'https://jsonplaceholder.typicode.com';

//GET Call
test('GET a single post', async ({request}) => {
const response = await request.get(`${BASE}/posts/1`);

expect(response.status()).toBe(200);
expect(response.ok()).toBeTruthy();

const body = await response.json();
expect(body.id).toBe(1);
expect(body).toHaveProperty('title');
});

test('GET all posts retruns 100 items', async ({request}) => {
const response = await request.get(`${BASE}/posts`);
const body = await response.json();

expect(response.status()).toBe(200);
expect(body).toHaveLength(100);
});

//POST Call
test('POST creates a post',async ({request}) => {
const response = await request.post(`${BASE}/posts`,{
data: {title: 'My title', body: 'My body', userId: 1 },
});

expect(response.status()).toBe(201);

const body = await response.json();
expect(body.title).toBe('My title');
expect(body.id).toBeDefined();
});

//PUT Call
test('PUT call',async({request}) => {
const response = await request.put(`${BASE}/posts/1`,{
data:{title:'Updated Title',body: 'My body', userId:1},
});
expect(response.status()).toBe(200);

const body = await response.json();
expect(body.title).toBe('Updated Title');
});

// DELETE Call
test('DELETE call',async({request}) => {
const response = await request.delete(`${BASE}/posts/1`);

expect(response.status()).toBe(200);
});