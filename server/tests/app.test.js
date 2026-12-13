process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

const app = require('../src/app');
const { disconnectDB } = require('../src/config/db');
const { calculateCouponDiscount } = require('../src/utils/couponCalculator');

test.after(async () => {
  await disconnectDB();
});

test('calculateCouponDiscount handles percentage and fixed coupons accurately', () => {
  const pctCoupon = {
    isActive: true,
    discountType: 'percentage',
    discountValue: 15,
    minOrderAmount: 300,
    maxDiscountAmount: 100,
    usageLimit: null,
    usedCount: 0,
    expiresAt: null,
  };
  assert.equal(calculateCouponDiscount(pctCoupon, 500), 75);
  assert.equal(calculateCouponDiscount(pctCoupon, 1000), 100);

  const fixedCoupon = {
    isActive: true,
    discountType: 'fixed',
    discountValue: 120,
    minOrderAmount: 100,
    maxDiscountAmount: null,
    usageLimit: 10,
    usedCount: 2,
    expiresAt: null,
  };
  assert.equal(calculateCouponDiscount(fixedCoupon, 500), 120);
  assert.equal(calculateCouponDiscount(fixedCoupon, 100), 100);
});

test('GET /api/health returns 200 OK', async () => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.service, 'nastea-api');
  } finally {
    server.close();
  }
});

test('POST /api/auth/register rejects invalid payload with 400 validation error', async () => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'not-an-email', password: '123' }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.ok(Array.isArray(body.details));
  } finally {
    server.close();
  }
});
