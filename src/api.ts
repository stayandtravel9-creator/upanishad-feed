import { config } from './config';
import { Bi, Flag, MedConfig, Overrides, Override, PaywallConfig, SettingKey, StopConfig, WelcomeConfig } from './types';
import { JyotishConfig } from './jyotish';

export type RemoteSettings = { paywall?: PaywallConfig; meditation?: MedConfig; stops?: StopConfig; opening?: Bi; welcome?: WelcomeConfig; jyotish?: JyotishConfig };

// All server calls live here. With config.apiUrl empty, `online` is false
// and the app never touches the network.
export const online = config.apiUrl.trim().length > 0;
const base = config.apiUrl.replace(/\/+$/, '');

async function call<T>(path: string, init: RequestInit = {}, adminKey?: string): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(base + path, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(adminKey ? { 'x-admin-key': adminKey } : {}),
        ...(init.headers || {}),
      },
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  bootstrap: () => call<{ overrides: Overrides; settings: RemoteSettings }>('/api/bootstrap'),
  verifyAdmin: (key: string) => call<{ ok: boolean }>('/api/admin/verify', { method: 'POST' }, key),
  saveItem: (key: string, id: string, fields: Override) =>
    call<{ ok: boolean }>('/api/items/' + encodeURIComponent(id), { method: 'PUT', body: JSON.stringify(fields) }, key),
  saveSetting: (key: string, name: SettingKey, value: unknown) =>
    call<{ ok: boolean }>('/api/config/' + name, { method: 'PUT', body: JSON.stringify({ value }) }, key),
  sendFlag: (flag: Flag, deviceId: string) =>
    call<{ ok: boolean }>('/api/flags', { method: 'POST', body: JSON.stringify({ ...flag, deviceId }) }),
  listFlags: (key: string) => call<{ flags: Flag[] }>('/api/flags', {}, key),
  resolveFlag: (key: string, id: string) =>
    call<{ ok: boolean }>('/api/flags/' + encodeURIComponent(id) + '/resolve', { method: 'POST' }, key),
  createSubscription: (deviceId: string) =>
    call<{ url: string }>('/api/subscriptions', { method: 'POST', body: JSON.stringify({ deviceId }) }),
  entitlement: (deviceId: string) =>
    call<{ active: boolean }>('/api/entitlement?deviceId=' + encodeURIComponent(deviceId)),
};
