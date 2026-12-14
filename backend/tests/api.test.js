const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');
const Task = require('../src/models/Task');

let mongoServer;
let userToken;
let adminToken;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Seed an admin user directly for RBAC tests
  await User.create({
    name: 'Admin Tester',
    email: 'admin@test.com',
    password: 'Password123',
    role: 'admin',
  });

  const adminLogin = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'admin@test.com', password: 'Password123' });

  adminToken = adminLogin.body.token;
}, 60000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('TaskFlow Pro API Integration Tests', () => {
  describe('1. POST /api/v1/auth/signup', () => {
    it('should register a new user and return 201 with JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/signup')
        .send({
          name: 'Jane Doe',
          email: 'jane@test.com',
          password: 'Password123',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.email).toBe('jane@test.com');
      expect(res.body.user.role).toBe('user');
    });

    it('should return 400 on validation failure (invalid email & short password)', async () => {
      const res = await request(app)
        .post('/api/v1/auth/signup')
        .send({
          name: '',
          email: 'not-an-email',
          password: '123',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('2. POST /api/v1/auth/login', () => {
    it('should authenticate valid user and return 200 with JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'jane@test.com',
          password: 'Password123',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      userToken = res.body.token;
    });

    it('should return 401 for invalid credentials', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'jane@test.com',
          password: 'WrongPassword',
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('3. POST /api/v1/tasks', () => {
    it('should create a task when authenticated (201)', async () => {
      const res = await request(app)
        .post('/api/v1/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Build REST API',
          description: 'Implement Express controllers and routes',
          status: 'in-progress',
          priority: 'high',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Build REST API');
      expect(res.body.data.status).toBe('in-progress');
    });

    it('should reject unauthenticated task creation (401)', async () => {
      const res = await request(app)
        .post('/api/v1/tasks')
        .send({
          title: 'Unauthorized Task',
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('4. GET /api/v1/tasks', () => {
    it('should fetch authenticated user tasks (200)', async () => {
      const res = await request(app)
        .get('/api/v1/tasks')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('5. GET /api/v1/users (RBAC)', () => {
    it('should return 403 Forbidden for standard user role', async () => {
      const res = await request(app)
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });

    it('should return 200 OK with user list for admin role', async () => {
      const res = await request(app)
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(2);
    });
  });
});
