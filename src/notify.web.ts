// Browser version of notify.ts. Websites cannot schedule reliable reminders,
// so those calls do nothing here; the end-of-sitting ring is a soft tone made
// in the page, which works while the page is open.
export async function allowNotifications(): Promise<boolean> {
  return false;
}
export async function setDailyReminders(_times: string[], _title: string, _body: string): Promise<void> {}
export async function scheduleEndAlarm(_seconds: number, _title: string, _body: string): Promise<string | null> {
  return null;
}
export async function cancelAlarm(_id: string | null): Promise<void> {}

export const remindersSupported = false;

let ctx: AudioContext | null = null;
let timer: ReturnType<typeof setInterval> | null = null;

// Call from a tap (Sit now), so the browser allows sound later.
export function prepareRing(): void {
  try {
    const Ctor = (globalThis as any).AudioContext || (globalThis as any).webkitAudioContext;
    if (!ctx && Ctor) ctx = new Ctor();
    ctx?.resume();
  } catch {}
}

function bell() {
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = 528;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.5, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 2.3);
}

export function startRing(): void {
  stopRing();
  try {
    bell();
    (globalThis as any).navigator?.vibrate?.([800, 500, 800]);
  } catch {}
  timer = setInterval(() => {
    try {
      bell();
      (globalThis as any).navigator?.vibrate?.([800]);
    } catch {}
  }, 3000);
}

export function stopRing(): void {
  if (timer) clearInterval(timer);
  timer = null;
  try {
    (globalThis as any).navigator?.vibrate?.(0);
  } catch {}
}
