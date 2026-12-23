// The whole API. `createApp` takes a store and settings so tests can run it
// without MongoDB or Razorpay.
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const safeEqual = (a, b) => {
  const x = Buffer.from(String(a)); const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// A subscription counts as active while Razorpay says so, or until the paid
// period ends after a cancellation.
function isActive(sub) {
  if (!sub) return false;
  if (sub.status === 'active') return true;
  const paidUntil = (sub.currentEnd || 0) * 1000;
  return ['cancelled', 'completed', 'pending'].includes(sub.status) && paidUntil > Date.now();
}

function createApp({ store, env, fetchImpl = fetch }) {
  const app = express();
  app.use(cors());

  // Razorpay signs the exact bytes it sends, so this route reads the raw body
  // and must be registered before express.json().
  app.post('/api/razorpay/webhook', express.raw({ type: '*/*', limit: '1mb' }), async (req, res) => {
    if (!env.RAZORPAY_WEBHOOK_SECRET) return res.status(503).json({ error: 'webhook not configured' });
    const expected = crypto.createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET).update(req.body).digest('hex');
    if (!safeEqual(expected, req.get('x-razorpay-signature') || '')) return res.status(400).json({ error: 'bad signature' });
    let event;
    try { event = JSON.parse(req.body.toString('utf8')); } catch { return res.status(400).json({ error: 'bad json' }); }
    const entity = event && event.payload && event.payload.subscription && event.payload.subscription.entity;
    if (entity && entity.id) {
      const known = await store.getSubBySubscriptionId(entity.id);
      const deviceId = (known && known.deviceId) || (entity.notes && entity.notes.deviceId);
      if (deviceId) {
        await store.saveSub({ deviceId, subscriptionId: entity.id, status: entity.status, currentEnd: entity.current_end || 0 });
      }
    }
    res.json({ ok: true });
  });

  app.use(express.json({ limit: '1mb' }));

  const admin = (req, res, next) => {
    if (!env.ADMIN_KEY || !safeEqual(env.ADMIN_KEY, req.get('x-admin-key') || '')) return res.status(401).json({ error: 'unauthorized' });
    next();
  };
  const wrap = (fn) => (req, res) => fn(req, res).catch((e) => { console.error(e); res.status(500).json({ error: 'server error' }); });

  app.get('/', (_req, res) => res.json({ ok: true, name: 'upanishad-server' }));

  // What the app loads on start: your corrections and the paywall settings.
  app.get('/api/bootstrap', wrap(async (_req, res) => {
    res.json({ overrides: await store.getOverrides(), settings: await store.getSettings() });
  }));

  app.post('/api/admin/verify', admin, (_req, res) => res.json({ ok: true }));

  app.put('/api/items/:id', admin, wrap(async (req, res) => {
    const fields = {};
    for (const k of ['sloka', 'translit', 'hi', 'en']) if (typeof req.body[k] === 'string') fields[k] = str(req.body[k], 4000);
    if (typeof req.body.words === 'string') fields.words = str(req.body.words, 40000); // word layer, as JSON
    await store.setOverride(str(req.params.id, 80), fields);
    res.json({ ok: true });
  }));

  // Settings you change from Editor: paywall, meditation plans and texts,
  // the meditation stops and the first-time questions.
  const SETTINGS = ['paywall', 'meditation', 'stops', 'opening', 'welcome', 'jyotish'];
  app.put('/api/config/:name', admin, wrap(async (req, res) => {
    if (!SETTINGS.includes(req.params.name)) return res.status(404).json({ error: 'unknown setting' });
    const value = req.body && req.body.value;
    if (!value || typeof value !== 'object') return res.status(400).json({ error: 'value required' });
    await store.setSetting(req.params.name, value);
    res.json({ ok: true });
  }));

  app.post('/api/flags', wrap(async (req, res) => {
    const b = req.body || {};
    if (!b.itemId) return res.status(400).json({ error: 'itemId required' });
    await store.addFlag({
      id: str(b.id, 40) || crypto.randomUUID(), itemId: str(b.itemId, 80), ref: str(b.ref, 40),
      reason: ['sloka', 'hi', 'en', 'other'].includes(b.reason) ? b.reason : 'other',
      note: str(b.note, 1000), at: Date.now(), deviceId: str(b.deviceId, 80), resolved: false,
    });
    res.json({ ok: true });
  }));
  app.get('/api/flags', admin, wrap(async (_req, res) => res.json({ flags: await store.listFlags() })));
  app.post('/api/flags/:id/resolve', admin, wrap(async (req, res) => { await store.resolveFlag(req.params.id); res.json({ ok: true }); }));

  // Starts a Razorpay subscription for this phone and returns Razorpay's own
  // payment page. The app opens that page; the webhook above records the result.
  app.post('/api/subscriptions', wrap(async (req, res) => {
    const deviceId = str(req.body && req.body.deviceId, 80);
    if (!deviceId) return res.status(400).json({ error: 'deviceId required' });
    if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET || !env.RAZORPAY_PLAN_ID) {
      return res.status(503).json({ error: 'payments not configured' });
    }
    const existing = await store.getSub(deviceId);
    if (existing && existing.status === 'created' && existing.url) return res.json({ url: existing.url });
    const auth = Buffer.from(env.RAZORPAY_KEY_ID + ':' + env.RAZORPAY_KEY_SECRET).toString('base64');
    const r = await fetchImpl('https://api.razorpay.com/v1/subscriptions', {
      method: 'POST',
      headers: { Authorization: 'Basic ' + auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        plan_id: env.RAZORPAY_PLAN_ID,
        total_count: Number(env.RAZORPAY_TOTAL_COUNT) || 10,
        customer_notify: 1,
        notes: { deviceId },
      }),
    });
    const data = await r.json();
    if (!r.ok || !data.short_url) { console.error('razorpay', data); return res.status(502).json({ error: 'razorpay error' }); }
    await store.saveSub({ deviceId, subscriptionId: data.id, status: data.status || 'created', currentEnd: 0, url: data.short_url });
    res.json({ url: data.short_url });
  }));

  app.get('/api/entitlement', wrap(async (req, res) => {
    const sub = await store.getSub(str(req.query.deviceId, 80));
    res.json({ active: isActive(sub) });
  }));

  return app;
}

module.exports = { createApp, isActive };
