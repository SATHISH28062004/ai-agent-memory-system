import request from 'supertest';
import app from '../src/api/server.js';
import { resetMemory, saveVendorMemory, getVendorMemory } from '../src/memory/vendorMemory.js';

beforeEach(async () => {
  await resetMemory();
});

test('Invoice processing without memory should require review', async () => {
  const invoice = { vendor: 'TestVendor', fields: { serviceDate: null, invoiceNumber: 'T-1', amount: 10 } };
  const res = await request(app).post('/invoice').send(invoice);
  expect(res.status).toBe(200);
  expect(res.body).toHaveProperty('requiresHumanReview');
  expect(res.body.requiresHumanReview).toBe(true);
  expect(res.body.proposedCorrections).toBeInstanceOf(Array);
  expect(res.body.proposedCorrections.length).toBe(0);
});

test('Invoice processing with memory should autofill and not require review', async () => {
  // prepare memory
  await saveVendorMemory('TestVendor2', 'serviceDate', '2025-12-24');

  const invoice = { vendor: 'TestVendor2', fields: { serviceDate: null, invoiceNumber: 'T-2', amount: 20 } };
  const res = await request(app).post('/invoice').send(invoice);
  expect(res.status).toBe(200);
  expect(res.body.requiresHumanReview).toBe(false);
  expect(res.body.proposedCorrections).toContain('serviceDate auto-filled from memory');
  expect(res.body.confidenceScore).toBeGreaterThan(0.7);
});

test('Memory store read/write persists data', async () => {
  await resetMemory();
  await saveVendorMemory('PVendor', 'serviceDate', '2025-12-25');
  const mem = await getVendorMemory('PVendor');
  expect(Array.isArray(mem)).toBe(true);
  const found = mem.find((m:any) => m.key === 'serviceDate' && m.value === '2025-12-25');
  expect(found).toBeTruthy();
});
