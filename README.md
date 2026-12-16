# Upanishad feed

A scroll feed for the Katha Upanishad: one Sanskrit verse per card, tap to see the meaning in Hindi or English, with question and practice pauses in between. Built with React Native (Expo).

## What is in the app

- **Feed**: full-screen cards, swipe up for the next one. Verse cards open on tap.
- **Language** (Settings): Hindi, English, or "Switch on the card", which shows Hindi / English buttons on every verse.
- **Pauses**: question cards (with a private note) and practice cards (30-second timer that starts by itself).
- **Save and share** a verse. **Report** a mistake from any verse card.
- **Editor mode** (Settings): correct any verse or meaning from the pencil on its card, change the paywall, read reports.
- **Paywall**: off by default. When on, readers see a set number of free cards, then a subscribe card.
- **Opening question**: asked once on first launch, before anything is shown. The answer stays on the phone.
- **Meditate**: the reader picks a reason and experience level, gets a plan, chooses daily times, reads the day's instruction and sits with a timer and an end alarm.
- **Verses open with practice**: on by default. A few cards are open at the start; each completed sitting opens more. Paying does not skip it.

Everything in the last three is edited in the app: Settings > Editor mode > Meditation and progress.

## Where things are

| What | File |
|---|---|
| Verses, meanings, pause cards | `src/data/katha.ts` |
| Meditation plans, daily instructions, opening question (starting values) | `src/data/meditation.ts` |
| Reminders and the end alarm | `src/notify.ts` |
| Server address, editor PIN, paywall defaults | `src/config.ts` |
| Every label in Hindi and English | `src/strings.ts` |
| Colours and fonts | `src/theme.ts` |
| Server (edits, reports, Razorpay) | `server/` |

The feed currently has 40 of the 119 verses: all 29 of the first section (1.1) in order, then 11 selected verses from the later sections. Add the rest in `src/data/katha.ts`.

## Getting an APK

Every push to `main` builds an APK on GitHub. Download it from **Releases > Latest build** (`Upanishad.apk`). This APK is signed with a test key. It installs fine on your phone but cannot go on the Play Store; that needs your own signing key.

To run it on your laptop instead: `npm install`, then `npx expo start`.

## Without a server (how it ships now)

`apiUrl` in `src/config.ts` is empty, so the app never uses the network:

- Editor mode opens with the PIN in `src/config.ts` (`1008`). Your edits and paywall settings stay on your phone only.
- Reports are stored on the phone that made them.
- Meditation edits also stay on your phone only. Reminders, the timer and the alarm work without a server.
- The Subscribe button says payments are not connected yet.

## With the server

1. Deploy `server/` (for example on Render: root directory `server`, start command `npm start`).
2. Set the values listed in `server/.env.example`. `MONGODB_URI` and `ADMIN_KEY` are enough to begin.
3. Put the server's address in `apiUrl` in `src/config.ts` and push, so a new APK is built.

Then your edits and paywall settings reach every reader, reports from all readers appear in Editor, and the editor key is your `ADMIN_KEY` (the PIN stops working).

## Razorpay subscriptions

1. In the Razorpay dashboard create a **Plan** (for example yearly, Rs 499) and copy its id into `RAZORPAY_PLAN_ID`.
2. Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.
3. Add a webhook pointing to `https://YOUR-SERVER/api/razorpay/webhook`, choose a secret, tick the `subscription.*` events, and put the same secret in `RAZORPAY_WEBHOOK_SECRET`.
4. In the app: Editor > turn the paywall on and set the number of free cards.

How it works: Subscribe asks the server to create a subscription, the app opens Razorpay's own payment page, Razorpay tells the server through the webhook, and the app unlocks when the reader returns and taps "Already paid? Check" (it also checks on every start).

Use Razorpay **test mode** first. The server logic is covered by `npm test` in `server/` with a stand-in for Razorpay; it has not been run against the real Razorpay API or a real MongoDB yet.

Known limit: a subscription is tied to the phone, because there is no login yet. A reader who changes phones would need a login to get it back.

## About the alarm

The timer keeps the screen awake and vibrates until Stop is tapped. A phone notification with sound is also scheduled for the end time, so it rings if the screen was locked. Some phones delay or mute notifications in battery-saver mode.

## Content note

The Hindi and English meanings and the meditation instructions were drafted for this app and should be reviewed before public release. The Sanskrit lines are split at the pada breaks, with sandhi opened at the break where needed.
