const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { after, before, describe, it } = require('node:test');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');
const { createApp } = require('../src/app');
const User = require('../src/models/User');

let mongod;
let app;

function makeRandomPassword() {
  return `Test!${crypto.randomBytes(8).toString('hex')}`;
}

before(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
  process.env.JWT_EXPIRES_IN = '1h';

  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  app = createApp({ clientOrigins: ['http://localhost:5173'] });
});

after(async () => {
  await mongoose.disconnect();
  if (mongod) {
    await mongod.stop();
  }
});

describe('Divine Financial Services API', () => {
  let clientToken;
  let secondUserToken;
  let advisorToken;
  let createdTaskId;
  let createdInquiryId;
  let createdCalculationId;

  const clientEmail = `client.${crypto.randomBytes(4).toString('hex')}@example.com`;
  const clientPass = makeRandomPassword();
  const secondEmail = `other.${crypto.randomBytes(4).toString('hex')}@example.com`;
  const secondPass = makeRandomPassword();
  const advisorEmail = `advisor.${crypto.randomBytes(4).toString('hex')}@example.com`;
  const advisorPass = makeRandomPassword();

  it('GET /api/health returns service and database status', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.database, 'connected');
  });

  it('allows configured CORS origin http://localhost:5173', async () => {
    const res = await request(app)
      .get('/api/health')
      .set('Origin', 'http://localhost:5173');
    assert.equal(res.status, 200);
    assert.equal(res.headers['access-control-allow-origin'], 'http://localhost:5173');
  });

  it('registers a user with hashed password, ignores client-supplied role, and returns JWT', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Aarav Sharma',
      email: clientEmail,
      phone: '+91 9876543210',
      password: clientPass,
      role: 'admin',
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token);
    assert.equal(res.body.data.user.role, 'client');
    assert.equal(res.body.data.user.password, undefined);

    const dbUser = await User.findOne({ email: clientEmail }).select('+password');
    assert.ok(dbUser);
    assert.notEqual(dbUser.password, clientPass);
    clientToken = res.body.data.token;
  });

  it('rejects duplicate registration and invalid login credentials', async () => {
    const dupRes = await request(app).post('/api/auth/register').send({
      name: 'Duplicate User',
      email: clientEmail,
      password: clientPass,
    });
    assert.equal(dupRes.status, 409);

    const badLogin = await request(app).post('/api/auth/login').send({
      email: clientEmail,
      password: makeRandomPassword(),
    });
    assert.equal(badLogin.status, 401);
  });

  it('logs in registered user and retrieves/updates profile', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({
      email: clientEmail,
      password: clientPass,
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.data.token);
    clientToken = loginRes.body.data.token;

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.data.user.email, clientEmail);

    const patchRes = await request(app)
      .patch('/api/auth/me')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({ name: 'Aarav R. Sharma' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.data.user.name, 'Aarav R. Sharma');
  });

  it('rejects unauthenticated access to protected /api/tasks', async () => {
    const res = await request(app).get('/api/tasks');
    assert.equal(res.status, 401);
  });

  it('supports full Task CRUD with validation and ownership authorization', async () => {
    const invalidTask = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({ title: 'A', priority: 'urgent' });
    assert.equal(invalidTask.status, 400);

    const createRes = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        title: 'Submit income tax returns for Home Loan',
        description: 'Upload last 2 assessment years ITR.',
        category: 'Documentation',
        priority: 'high',
        status: 'pending',
        dueDate: '2026-12-20',
      });
    assert.equal(createRes.status, 201);
    createdTaskId = createRes.body.data.task._id;

    const listRes = await request(app)
      .get('/api/tasks?priority=high&search=income')
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.count, 1);

    const updateRes = await request(app)
      .patch(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${clientToken}`)
      .send({ status: 'completed' });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.task.status, 'completed');

    const secondUserRes = await request(app).post('/api/auth/register').send({
      name: 'Second Client',
      email: secondEmail,
      password: secondPass,
    });
    secondUserToken = secondUserRes.body.data.token;

    const forbiddenGet = await request(app)
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${secondUserToken}`);
    assert.equal(forbiddenGet.status, 403);

    const forbiddenDelete = await request(app)
      .delete(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${secondUserToken}`);
    assert.equal(forbiddenDelete.status, 403);

    const deleteRes = await request(app)
      .delete(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(deleteRes.status, 200);

    const afterDelete = await request(app)
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(afterDelete.status, 404);
  });

  it('handles loan inquiries, role-based status updates, and validation', async () => {
    const badInquiry = await request(app).post('/api/inquiries').send({
      fullName: 'X',
      mobile: '123',
      email: 'bad',
      loanType: 'Unknown',
      amount: 100,
    });
    assert.equal(badInquiry.status, 400);

    const createRes = await request(app)
      .post('/api/inquiries')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        fullName: 'Aarav Sharma',
        mobile: '+91 98765 43210',
        email: clientEmail,
        loanType: 'Home Loan',
        amount: 3500000,
        employmentType: 'Salaried',
        city: 'Pune',
        contactPreference: 'Phone Call',
        message: 'Looking for 20 year tenure.',
      });
    assert.equal(createRes.status, 201);
    assert.ok(createRes.body.data.inquiry.referenceCode.startsWith('DFS-'));
    createdInquiryId = createRes.body.data.inquiry._id;

    const listRes = await request(app)
      .get('/api/inquiries')
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.count, 1);

    const clientStatusAttempt = await request(app)
      .patch(`/api/inquiries/${createdInquiryId}`)
      .set('Authorization', `Bearer ${clientToken}`)
      .send({ status: 'approved' });
    assert.equal(clientStatusAttempt.status, 403);

    const advisorUser = await User.create({
      name: 'Senior Advisor',
      email: advisorEmail,
      password: advisorPass,
      role: 'advisor',
    });
    const advisorLogin = await request(app).post('/api/auth/login').send({
      email: advisorUser.email,
      password: advisorPass,
    });
    advisorToken = advisorLogin.body.data.token;

    const advisorUpdate = await request(app)
      .patch(`/api/inquiries/${createdInquiryId}`)
      .set('Authorization', `Bearer ${advisorToken}`)
      .send({ status: 'in_review', advisorNotes: 'Documents requested.' });
    assert.equal(advisorUpdate.status, 200);
    assert.equal(advisorUpdate.body.data.inquiry.status, 'in_review');
  });

  it('handles contact messages, testimonials, and saved EMI calculations', async () => {
    const contactRes = await request(app).post('/api/contacts').send({
      name: 'Meera Nair',
      contactInfo: 'meera@example.com',
      subject: 'MSME Partnership',
      message: 'Please share documentation checklist for working capital.',
    });
    assert.equal(contactRes.status, 201);
    const contactId = contactRes.body.data.contactMessage._id;

    const contactStatusRes = await request(app)
      .patch(`/api/contacts/${contactId}`)
      .set('Authorization', `Bearer ${advisorToken}`)
      .send({ status: 'resolved' });
    assert.equal(contactStatusRes.status, 200);
    assert.equal(contactStatusRes.body.data.contactMessage.status, 'resolved');

    const reviewRes = await request(app)
      .post('/api/testimonials')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        authorRole: 'Homeowner · Home Loan',
        rating: 5,
        quote: 'Very clear guidance from application through disbursement.',
      });
    assert.equal(reviewRes.status, 201);

    const publicTestimonials = await request(app).get('/api/testimonials');
    assert.equal(publicTestimonials.status, 200);
    assert.equal(publicTestimonials.body.count, 1);

    const calcRes = await request(app)
      .post('/api/calculations')
      .set('Authorization', `Bearer ${clientToken}`)
      .send({
        loanType: 'Home Loan',
        amount: 2500000,
        interestRate: 8.5,
        tenureYears: 15,
      });
    assert.equal(calcRes.status, 201);
    assert.equal(calcRes.body.data.calculation.monthlyEmi, 24618);
    createdCalculationId = calcRes.body.data.calculation._id;

    const delCalc = await request(app)
      .delete(`/api/calculations/${createdCalculationId}`)
      .set('Authorization', `Bearer ${clientToken}`);
    assert.equal(delCalc.status, 200);

    const notFoundRes = await request(app).get('/api/does-not-exist');
    assert.equal(notFoundRes.status, 404);
  });
});
