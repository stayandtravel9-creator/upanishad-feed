// Runs the API against the memory store with a fake Razorpay. `npm test`.
const assert = require('assert');
const crypto = require('crypto');
const { createApp } = require('../app');
const { memoryStore } = require('../store');

const env = {
  ADMIN_KEY: 'test-admin', RAZORPAY_KEY_ID: 'rzp_test_x', RAZORPAY_KEY_SECRET: 'secret',
  RAZORPAY_PLAN_ID: 'plan_x', RAZORPAY_WEBHOOK_SECRET: 'whsec',
};
const fakeRazorpay = async (url, init) => {
  assert.strictEqual(url, 'https://api.razorpay.com/v1/subscriptions');
  const body = JSON.parse(init.body);
  assert.strictEqual(body.plan_id, 'plan_x');
  return { ok: true, json: async () => ({ id: 'sub_1', status: 'created', short_url: 'https://rzp.io/i/test', notes: body.notes }) };
};

(async () => {
  const server = createApp({ store: memoryStore(), env, fetchImpl: fakeRazorpay }).listen(0);
  const base = 'http://127.0.0.1:' + server.address().port;
  const j = async (path, init = {}) => {
    const r = await fetch(base + path, { ...init, headers: { 'Content-Type': 'application/json', ...(init.headers || {}) } });
    return { status: r.status, body: await r.json() };
  };
  const adminH = { 'x-admin-key': 'test-admin' };
  try {
    assert.strictEqual((await j('/api/admin/verify', { method: 'POST' })).status, 401);
    assert.strictEqual((await j('/api/admin/verify', { method: 'POST', headers: adminH })).status, 200);

    assert.strictEqual((await j('/api/items/k-1-3-3', { method: 'PUT', body: JSON.stringify({ hi: 'x' }) })).status, 401);
    await j('/api/items/k-1-3-3', { method: 'PUT', headers: adminH, body: JSON.stringify({ hi: 'नया अर्थ' }) });
    await j('/api/config/paywall', { method: 'PUT', headers: adminH, body: JSON.stringify({ value: { enabled: true, freeCards: 5, priceLabel: '₹499 / year' } }) });
    assert.strictEqual((await j('/api/config/nope', { method: 'PUT', headers: adminH, body: JSON.stringify({ value: {} }) })).status, 404);
    await j('/api/config/gate', { method: 'PUT', headers: adminH, body: JSON.stringify({ value: { enabled: true, initialCards: 6, cardsPerSitting: 4 } }) });
    const boot = (await j('/api/bootstrap')).body;
    assert.strictEqual(boot.overrides['k-1-3-3'].hi, 'नया अर्थ');
    assert.deepStrictEqual(boot.settings.paywall, { enabled: true, freeCards: 5, priceLabel: '₹499 / year' });
    assert.strictEqual(boot.settings.gate.cardsPerSitting, 4);

    await j('/api/flags', { method: 'POST', body: JSON.stringify({ id: 'f1', itemId: 'k-1-3-3', ref: '1.3.3', reason: 'hi', note: 'typo' }) });
    assert.strictEqual((await j('/api/flags')).status, 401);
    assert.strictEqual((await j('/api/flags', { headers: adminH })).body.flags.length, 1);
    await j('/api/flags/f1/resolve', { method: 'POST', headers: adminH });
    assert.strictEqual((await j('/api/flags', { headers: adminH })).body.flags.length, 0);

    assert.strictEqual((await j('/api/entitlement?deviceId=dev1')).body.active, false);
    assert.strictEqual((await j('/api/subscriptions', { method: 'POST', body: JSON.stringify({ deviceId: 'dev1' }) })).body.url, 'https://rzp.io/i/test');
    assert.strictEqual((await j('/api/entitlement?deviceId=dev1')).body.active, false);

    const hook = (payload, secret) => {
      const raw = JSON.stringify(payload);
      const sig = crypto.createHmac('sha256', secret).update(raw).digest('hex');
      return fetch(base + '/api/razorpay/webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-razorpay-signature': sig }, body: raw });
    };
    const activated = { event: 'subscription.activated', payload: { subscription: { entity: { id: 'sub_1', status: 'active', current_end: Math.floor(Date.now() / 1000) + 86400, notes: { deviceId: 'dev1' } } } } };
    assert.strictEqual((await hook(activated, 'wrong-secret')).status, 400);
    assert.strictEqual((await j('/api/entitlement?deviceId=dev1')).body.active, false);
    assert.strictEqual((await hook(activated, 'whsec')).status, 200);
    assert.strictEqual((await j('/api/entitlement?deviceId=dev1')).body.active, true);

    const halted = { event: 'subscription.halted', payload: { subscription: { entity: { id: 'sub_1', status: 'halted', current_end: 0 } } } };
    await hook(halted, 'whsec');
    assert.strictEqual((await j('/api/entitlement?deviceId=dev1')).body.active, false);
    console.log('server smoke test: all checks passed');
  } finally {
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
