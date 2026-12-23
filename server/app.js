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
    // A one-time payment for a timed Jyotish session.
    const link = event && event.event === 'payment_link.paid' && event.payload && event.payload.payment_link && event.payload.payment_link.entity;
    if (link && link.id) {
      const session = await store.getSessionByLink(link.id);
      if (session && session.status === 'created') await store.saveSession(session.id, { status: 'paid' });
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

  // ---------------------------------------------------------------------------------
  // Jyotish chat, sold by time. The packs (minutes and price) are whatever the editor
  // saved in the `jyotish` setting; the price is always read here, never from the phone.
  // ---------------------------------------------------------------------------------
  const DEFAULT_PACKS = [
    { id: 'half', minutes: 30, price: 199, on: true },
    { id: 'hour', minutes: 60, price: 349, on: true },
  ];
  const packs = async () => {
    const j = (await store.getSettings()).jyotish;
    return (j && Array.isArray(j.packs) ? j.packs : DEFAULT_PACKS).filter((p) => p && p.on !== false && p.minutes > 0 && p.price > 0);
  };
  const activeUntil = (list) => Math.max(0, ...list.filter((x) => x.status === 'started' && x.until > Date.now()).map((x) => x.until));
  const summary = (list) => ({ until: activeUntil(list), ready: list.filter((x) => x.status === 'paid').map((x) => ({ id: x.id, minutes: x.minutes })) });

  // Starts a one-time Razorpay payment for a pack and returns Razorpay's payment page.
  app.post('/api/jyotish/buy', wrap(async (req, res) => {
    const deviceId = str(req.body && req.body.deviceId, 80);
    const pack = (await packs()).find((p) => p.id === str(req.body && req.body.packId, 40));
    if (!deviceId || !pack) return res.status(400).json({ error: 'deviceId and a valid packId required' });
    if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) return res.status(503).json({ error: 'payments not configured' });
    const auth = Buffer.from(env.RAZORPAY_KEY_ID + ':' + env.RAZORPAY_KEY_SECRET).toString('base64');
    const r = await fetchImpl('https://api.razorpay.com/v1/payment_links', {
      method: 'POST',
      headers: { Authorization: 'Basic ' + auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: Math.round(pack.price * 100), currency: 'INR', description: `Jyotish session, ${pack.minutes} minutes`, notes: { deviceId, packId: pack.id } }),
    });
    const data = await r.json();
    if (!r.ok || !data.short_url) { console.error('razorpay', data); return res.status(502).json({ error: 'razorpay error' }); }
    await store.addSession({ id: crypto.randomUUID(), deviceId, packId: pack.id, minutes: pack.minutes, price: pack.price, linkId: data.id, url: data.short_url, status: 'created', until: 0, at: Date.now() });
    res.json({ url: data.short_url });
  }));

  // What this phone has: paid sessions waiting to be started, and when the running one ends.
  app.get('/api/jyotish/sessions', wrap(async (req, res) => {
    res.json(summary(await store.listSessions(str(req.query.deviceId, 80))));
  }));

  // Starts a paid session: the clock runs from now for the pack's minutes.
  app.post('/api/jyotish/start', wrap(async (req, res) => {
    const deviceId = str(req.body && req.body.deviceId, 80);
    const list = await store.listSessions(deviceId);
    const session = list.find((x) => x.id === str(req.body && req.body.sessionId, 80) && x.status === 'paid');
    if (!session) return res.status(404).json({ error: 'no paid session' });
    if (activeUntil(list) > 0) return res.status(409).json({ error: 'a session is already running' });
    const until = Date.now() + session.minutes * 60000;
    await store.saveSession(session.id, { status: 'started', until });
    res.json(summary(await store.listSessions(deviceId)));
  }));

  // One question. The phone sends the facts of the chart and the rules that apply to it;
  // the AI may use only those. Needs a running session (or the admin key, for testing).
  const SYSTEM = [
    'You answer questions inside a jyotish app, in the Parashari tradition.',
    'Use ONLY the chart facts and rules given under CONTEXT. Do not add placements, yogas or rules of your own. If the context does not cover the question, say so plainly.',
    'Say what the tradition associates with a placement. Never state that an event will happen, never give dates for events, and never predict death, illness, divorce or loss.',
    'Give conduct, not rituals: no gemstones, pujas, mantras-for-results or paid remedies.',
    'For questions about health, the law, money decisions, or whether to marry or separate, say that this needs people who know the situation, then offer what the rules say about conduct.',
    'If the person seems to be in crisis or mentions harming themselves, do not give a reading: tell them kindly to reach someone they trust or a local helpline now.',
    'Format: a short answer in the language given under LANGUAGE (Hindi in Devanagari, or English), under 170 words, as four short parts: what the chart shows, what the tradition says, what to do, what to avoid. Mention a verse only if one is listed in the context, by its reference.',
  ].join('\n');
  app.post('/api/jyotish/chat', wrap(async (req, res) => {
    const b = req.body || {};
    const deviceId = str(b.deviceId, 80);
    const isAdmin = !!env.ADMIN_KEY && safeEqual(env.ADMIN_KEY, req.get('x-admin-key') || '');
    const until = activeUntil(await store.listSessions(deviceId));
    if (!isAdmin && !until) return res.status(402).json({ error: 'no running session' });
    const question = str(b.question, 600).trim();
    if (!question) return res.status(400).json({ error: 'question required' });
    if (!env.ANTHROPIC_API_KEY) return res.status(503).json({ error: 'ai not configured' });
    const history = (Array.isArray(b.history) ? b.history : []).slice(-6)
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
      .map((m) => ({ role: m.role, content: str(m.text, 1500) }));
    while (history.length && history[0].role !== 'user') history.shift();
    const r = await fetchImpl('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: env.AI_MODEL || 'claude-haiku-5-5',
        max_tokens: 700,
        system: SYSTEM + '\n\nLANGUAGE: ' + (b.lang === 'hi' ? 'Hindi' : 'English') + '\n\nCONTEXT:\n' + str(b.context, 9000),
        messages: [...history, { role: 'user', content: question }],
      }),
    });
    const data = await r.json();
    const answer = r.ok && Array.isArray(data.content) ? data.content.filter((p) => p.type === 'text').map((p) => p.text).join('\n').trim() : '';
    if (!answer) { console.error('ai', data); return res.status(502).json({ error: 'ai error' }); }
    res.json({ answer, until });
  }));

  return app;
}

module.exports = { createApp, isActive };
