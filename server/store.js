// Two stores with the same methods: MongoDB for real use, memory for tests
// and for trying the server without a database.
const mongoose = require('mongoose');

function memoryStore() {
  const overrides = {};
  const settings = {};
  const flags = [];
  const subs = {}; // by deviceId
  const sessions = []; // timed Jyotish chat sessions
  return {
    async getOverrides() { return { ...overrides }; },
    async setOverride(id, fields) { overrides[id] = { ...overrides[id], ...fields }; },
    async getSettings() { return { ...settings }; },
    async setSetting(key, value) { settings[key] = value; },
    async addFlag(f) { flags.unshift(f); },
    async listFlags() { return flags.filter((f) => !f.resolved); },
    async resolveFlag(id) { const f = flags.find((x) => x.id === id); if (f) f.resolved = true; },
    async getSub(deviceId) { return subs[deviceId] || null; },
    async getSubBySubscriptionId(sid) { return Object.values(subs).find((s) => s.subscriptionId === sid) || null; },
    async saveSub(s) { subs[s.deviceId] = { ...subs[s.deviceId], ...s }; },
    async addSession(s) { sessions.push({ ...s }); },
    async listSessions(deviceId) { return sessions.filter((s) => s.deviceId === deviceId).map((s) => ({ ...s })); },
    async getSessionByLink(linkId) { const s = sessions.find((x) => x.linkId === linkId); return s ? { ...s } : null; },
    async saveSession(id, patch) { const s = sessions.find((x) => x.id === id); if (s) Object.assign(s, patch); },
  };
}

async function mongoStore(uri) {
  await mongoose.connect(uri);
  const opts = { versionKey: false };
  const Override = mongoose.model('Override', new mongoose.Schema({ _id: String, sloka: String, translit: String, hi: String, en: String, words: String }, opts));
  const Setting = mongoose.model('Setting', new mongoose.Schema({ _id: String, value: mongoose.Schema.Types.Mixed }, opts));
  const Flag = mongoose.model('Flag', new mongoose.Schema({
    id: { type: String, index: true }, itemId: String, ref: String, reason: String, note: String,
    at: Number, deviceId: String, resolved: { type: Boolean, default: false },
  }, opts));
  const Sub = mongoose.model('Subscription', new mongoose.Schema({
    deviceId: { type: String, unique: true }, subscriptionId: { type: String, index: true },
    status: String, currentEnd: Number, url: String,
  }, opts));
  const Session = mongoose.model('JyotishSession', new mongoose.Schema({
    id: { type: String, unique: true }, deviceId: { type: String, index: true }, packId: String, minutes: Number, price: Number,
    linkId: { type: String, index: true }, url: String, status: String, until: Number, at: Number,
  }, opts));
  const clean = (d) => { if (!d) return null; const o = { ...d }; delete o._id; return o; };
  return {
    async getOverrides() {
      const out = {};
      for (const d of await Override.find().lean()) { const { _id, ...rest } = d; out[_id] = rest; }
      return out;
    },
    async setOverride(id, fields) { await Override.updateOne({ _id: id }, { $set: fields }, { upsert: true }); },
    async getSettings() {
      const out = {};
      for (const d of await Setting.find().lean()) out[d._id] = d.value;
      return out;
    },
    async setSetting(key, value) { await Setting.updateOne({ _id: key }, { $set: { value } }, { upsert: true }); },
    async addFlag(f) { await Flag.create(f); },
    async listFlags() { return (await Flag.find({ resolved: false }).sort({ at: -1 }).limit(500).lean()).map(clean); },
    async resolveFlag(id) { await Flag.updateOne({ id }, { $set: { resolved: true } }); },
    async getSub(deviceId) { return clean(await Sub.findOne({ deviceId }).lean()); },
    async getSubBySubscriptionId(sid) { return clean(await Sub.findOne({ subscriptionId: sid }).lean()); },
    async saveSub(s) { await Sub.updateOne({ deviceId: s.deviceId }, { $set: s }, { upsert: true }); },
    async addSession(s) { await Session.create(s); },
    async listSessions(deviceId) { return (await Session.find({ deviceId }).sort({ at: -1 }).limit(50).lean()).map(clean); },
    async getSessionByLink(linkId) { return clean(await Session.findOne({ linkId }).lean()); },
    async saveSession(id, patch) { await Session.updateOne({ id }, { $set: patch }); },
  };
}

module.exports = { memoryStore, mongoStore };
