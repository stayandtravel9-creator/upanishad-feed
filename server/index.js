// Start: `npm start`. Reads settings from the environment (or a .env file).
try { process.loadEnvFile(); } catch {}
const { createApp } = require('./app');
const { memoryStore, mongoStore } = require('./store');

(async () => {
  const env = process.env;
  let store;
  if (env.MONGODB_URI) store = await mongoStore(env.MONGODB_URI);
  else {
    console.warn('MONGODB_URI is not set: using memory, so everything is lost on restart.');
    store = memoryStore();
  }
  const port = Number(env.PORT) || 4000;
  createApp({ store, env }).listen(port, () => console.log('upanishad-server on :' + port));
})().catch((e) => { console.error(e); process.exit(1); });
