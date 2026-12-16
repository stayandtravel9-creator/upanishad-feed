import { Platform, Vibration } from 'react-native';
import * as Notifications from 'expo-notifications';

// Daily reminders and the end-of-sitting alarm. Every call is wrapped so a
// phone that blocks notifications never breaks the app.
const REMINDER = 'reminder';
const ALARM = 'alarm';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

export async function allowNotifications(): Promise<boolean> {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(REMINDER, { name: 'Sitting reminders', importance: Notifications.AndroidImportance.HIGH });
      await Notifications.setNotificationChannelAsync(ALARM, {
        name: 'End of sitting', importance: Notifications.AndroidImportance.MAX, vibrationPattern: [0, 800, 400, 800, 400, 800],
      });
    }
    const now = await Notifications.getPermissionsAsync();
    if (now.granted) return true;
    return (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

// Replaces every daily reminder with one per chosen time ("06:30").
export async function setDailyReminders(times: string[], title: string, body: string): Promise<void> {
  try {
    const all = await Notifications.getAllScheduledNotificationsAsync();
    await Promise.all(
      all.filter((n) => n.content.data?.kind === REMINDER).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
    );
    if (!times.length || !(await allowNotifications())) return;
    for (const t of times) {
      const [hour, minute] = t.split(':').map(Number);
      await Notifications.scheduleNotificationAsync({
        content: { title, body, sound: true, data: { kind: REMINDER } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: REMINDER },
      });
    }
  } catch {}
}

// Rings when the sitting ends, even if the screen is locked. Returns an id to cancel with.
export async function scheduleEndAlarm(seconds: number, title: string, body: string): Promise<string | null> {
  try {
    if (!(await allowNotifications())) return null;
    return await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true, data: { kind: ALARM } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: Math.max(1, Math.round(seconds)), channelId: ALARM },
    });
  } catch {
    return null;
  }
}

export async function cancelAlarm(id: string | null): Promise<void> {
  if (!id) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch {}
}

export const remindersSupported = true;

// The in-app ring at the end of a sitting: the phone vibrates until stopped.
// (The sound comes from the scheduled notification above.)
export function prepareRing(): void {}
export function startRing(): void {
  Vibration.vibrate([0, 800, 500], true);
}
export function stopRing(): void {
  Vibration.cancel();
}
