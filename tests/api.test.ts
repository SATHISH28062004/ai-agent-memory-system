import request from 'supertest';
import app from '../src/api/server.js';
import { resetMemory } from '../src/memory/vendorMemory.js';

beforeEach(async ()=>{
  await resetMemory();
});

test('POST /invoice validates and processes', async ()=>{
  const invoice = { vendor: 'T1', fields: { serviceDate: null, invoiceNumber: 'X1', amount: 10 } };
  const res = await request(app).post('/invoice').send(invoice);
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('normalizedInvoice');
});

test('memory reset and retrieval', async ()=>{
  const invoice = { vendor: 'T2', fields: { serviceDate: null } };
  await request(app).post('/invoice').send(invoice);
  const mem = await request(app).get('/memory/T2');
  expect(mem.status).toBe(200);
});
