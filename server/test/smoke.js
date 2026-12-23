// Runs the API against the memory store with a fake Razorpay. `npm test`.
const assert = require('assert');
const crypto = require('crypto');
const { createApp } = require('../app');
const { memoryStore } = require('../store');

const env = {
  ADMIN_KEY: 'test-admin', RAZORPAY_KEY_ID: 'rzp_test_x', RAZORPAY_KEY_SECRET: 'secret',
  RAZORPAY_PLAN_ID: 'plan_x', RAZORPAY_WEBHOOK_SECRET: 'whsec', ANTHROPIC_API_KEY: 'test-ai',
};
const seen = { linkAmount: 0, ai: null };
const fakeRazorpay = async (url, init) => {
  const body = JSON.parse(init.body);
  if (url === 'https://api.razorpay.com/v1/payment_links') {
    seen.linkAmount = body.amount;
    return { ok: true, json: async () => ({ id: 'plink_1', short_url: 'https://rzp.io/i/link' }) };
  }
  if (url === 'https://api.anthropic.com/v1/messages') {
    seen.ai = body;
    return { ok: true, json: async () => ({ content: [{ type: 'text', text: 'A test answer.' }] }) };
  }
  assert.strictEqual(url, 'https://api.razorpay.com/v1/subscriptions');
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
    await j('/api/config/stops', { method: 'PUT', headers: adminH, body: JSON.stringify({ value: { every: 4, maxPushes: 2 } }) });
    const boot = (await j('/api/bootstrap')).body;
    assert.strictEqual(boot.overrides['k-1-3-3'].hi, 'नया अर्थ');
    assert.deepStrictEqual(boot.settings.paywall, { enabled: true, freeCards: 5, priceLabel: '₹499 / year' });
    assert.strictEqual(boot.settings.stops.every, 4);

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

    // ----- Jyotish chat sold by time -----
    const post = (path, body, headers) => j(path, { method: 'POST', body: JSON.stringify(body), headers });
    const ask = { deviceId: 'dev2', question: 'What about my work?', lang: 'en', context: 'RULE: 10th lord in the 2nd.' };
    assert.strictEqual((await post('/api/jyotish/chat', ask)).status, 402); // no session yet
    assert.strictEqual((await post('/api/jyotish/buy', { deviceId: 'dev2', packId: 'nope' })).status, 400);
    assert.strictEqual((await post('/api/jyotish/buy', { deviceId: 'dev2', packId: 'half' })).body.url, 'https://rzp.io/i/link');
    assert.strictEqual(seen.linkAmount, 19900); // default price, in paise
    assert.deepStrictEqual((await j('/api/jyotish/sessions?deviceId=dev2')).body, { until: 0, ready: [] }); // not paid yet
    await hook({ event: 'payment_link.paid', payload: { payment_link: { entity: { id: 'plink_1' } } } }, 'whsec');
    const ready = (await j('/api/jyotish/sessions?deviceId=dev2')).body.ready;
    assert.strictEqual(ready.length, 1);
    assert.strictEqual(ready[0].minutes, 30);
    assert.strictEqual((await post('/api/jyotish/start', { deviceId: 'other', sessionId: ready[0].id })).status, 404); // someone else's
    const started = (await post('/api/jyotish/start', { deviceId: 'dev2', sessionId: ready[0].id })).body;
    assert.ok(started.until > Date.now() + 29 * 60000 && started.until <= Date.now() + 30 * 60000);
    assert.strictEqual(started.ready.length, 0);
    const reply = await post('/api/jyotish/chat', ask);
    assert.strictEqual(reply.body.answer, 'A test answer.');
    assert.ok(seen.ai.system.includes('10th lord in the 2nd') && seen.ai.system.includes('LANGUAGE: English'));
    assert.strictEqual((await post('/api/jyotish/chat', { ...ask, deviceId: 'dev3' })).status, 402); // another phone has no session
    assert.strictEqual((await post('/api/jyotish/chat', { ...ask, deviceId: 'dev3' }, adminH)).status, 200); // the editor can test

    // The editor changes the price: the next purchase uses it.
    await j('/api/config/jyotish', { method: 'PUT', headers: adminH, body: JSON.stringify({ value: { enabled: true, paid: true, edits: {}, packs: [{ id: 'half', minutes: 20, price: 99, on: true }, { id: 'hour', minutes: 60, price: 349, on: false }] } }) });
    await post('/api/jyotish/buy', { deviceId: 'dev4', packId: 'half' });
    assert.strictEqual(seen.linkAmount, 9900);
    assert.strictEqual((await post('/api/jyotish/buy', { deviceId: 'dev4', packId: 'hour' })).status, 400); // switched off
    console.log('server smoke test: all checks passed');
  } finally {
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
