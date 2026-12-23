# Upanishad feed

A scroll feed for the Katha Upanishad: one Sanskrit verse per card, tap to see the meaning in Hindi or English, with question and practice pauses in between. One codebase (React Native with Expo) gives both the Android app and the web app.

## What is in the app

- **Feed**: full-screen cards, swipe up for the next one. Verse cards open on tap.
- **Language** (Settings): Hindi, English, or "Switch on the card", which shows Hindi / English buttons on every verse.
- **Pauses**: question cards (with a private note) and practice cards (30-second timer that starts by itself).
- **Save and share** a verse. **Report** a mistake from any verse card.
- **Editor mode** (Settings): correct any verse or meaning from the pencil on its card, change the paywall, read reports.
- **Paywall**: off by default. When on, readers see a set number of free cards, then a subscribe card.
- **English letters**: under each verse, the same Sanskrit spelled in plain English letters (aa, ee, oo, sh, ch), for readers who do not read Devanagari. On by default in English, off in Hindi; there is a switch in Settings.
- **Word by word** (verses 1.1.1 to 1.1.29 so far): tap any word for its meaning and grammar, see the verse in plain sentence order, and read a short note on how it is built.
- **Opening question**: asked once on first launch, before anything is shown. The answer stays on the phone.
- **Meditate**: the reader picks a reason and experience level, gets a plan, chooses daily times, reads the day's instruction and sits with a timer and an end alarm.
- **Verses open with practice**: on by default. A few cards are open at the start; each completed sitting opens more. Paying does not skip it.

Everything in the last three is edited in the app: Settings > Editor mode > Meditation and progress.

## Where things are

| What | File |
|---|---|
| Sanskrit text of all 119 verses (generated, do not edit by hand) | `src/data/kathaText.ts` |
| Hindi and English meanings, and who is speaking | `src/data/kathaMeanings.ts` |
| Word-by-word layer | `src/data/kathaWords.ts` |
| Pause cards and where they sit | `src/data/kathaPauses.ts` |
| Grammar codes and their labels | `src/grammar.ts` |
| Meditation plans, daily instructions, opening question (starting values) | `src/data/meditation.ts` |
| Reminders and the end alarm (phone / browser) | `src/notify.ts`, `src/notify.web.ts` |
| Server address, editor PIN, paywall defaults | `src/config.ts` |
| Every label in Hindi and English | `src/strings.ts` |
| Colours and fonts | `src/theme.ts` |
| Install-to-home-screen files for the web app | `pwa/`, `scripts/make-pwa.mjs` |
| Server (edits, reports, Razorpay) | `server/` |

## Colours

`src/theme.ts` holds four themes the reader chooses between in Settings: `peacock` (the default), `kashi`, `ember` and `sandstone`. See the 0.8.0 section below.

1. `python3 scripts/make_icons.py "<ground>" "<accent>"` with that palette's two colours.
2. Replace the ground colour in `app.json`, `pwa/manifest.json` and `scripts/make-pwa.mjs`.

The verse background is a slow ripple of rings (`src/components/LivingRings.tsx`). It runs only on the card in view and stays still when the phone is set to reduce motion.

## Where the Sanskrit comes from

The Sanskrit is not typed by hand. `scripts/build_katha.py` reads the GRETIL e-text of the Katha Upanishad (`sa_kathopaniSad.xml` in https://github.com/ambuda-org/gretil, folder `1_sanskr/tei`), converts it from Roman letters to Devanagari by rule, and writes `src/data/kathaText.ts`. The plain-English spelling of each verse is made by rule from the same source in the same file. Five plain typing slips in the source are corrected in `scripts/katha_source.py` (`CORRECTIONS`), so each fix is on record.

To regenerate: `pip install indic_transliteration`, then `python3 scripts/build_katha.py /path/to/sa_kathopaniSad.xml`.

That e-text is distributed under CC BY-NC-SA 4.0 (non-commercial). The verses themselves are ancient, but before charging for the app, either confirm the text against an edition you own (for example Gita Press) or get advice on that licence. The source file is not kept in this repo.

## Getting an APK

Every push to `main` builds an APK on GitHub. Download it from **Releases > Latest build** (`Upanishad.apk`). This APK is signed with a test key. It installs fine on your phone but cannot go on the Play Store; that needs your own signing key.

To run it on your laptop instead: `npm install`, then `npx expo start`.

## The web app

`npm run build:web` writes the site to `dist/`. It can be added to a phone's home screen and works offline after the first visit.

To put it online with Vercel: New Project > import this repo > Deploy. `vercel.json` already sets the build command and output folder.

Two things differ from the Android app: daily reminders are not available in a browser, and the end-of-sitting tone plays only while the page is open.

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

The Hindi and English meanings, the word-by-word layer (especially the grammar tags) and the meditation instructions were drafted for this app and should be reviewed by someone who knows Sanskrit before public release. The Sanskrit lines are split at the pada breaks, with sandhi opened at the break where needed.

## Texts and story scenes (0.4.0)

- The app now holds more than one text. `src/data/books.ts` lists them; the Texts screen (book icon) switches between them.
- Bhagavad Gita, chapters 1 and 2 (119 of 701 verses): Sanskrit from the `gita/gita` dataset (Unlicense) through `scripts/build_gita.py <verse.json> 1 2`; Hindi and English meanings in `src/data/gitaMeanings.ts` are our own drafts; pause cards in `gitaPauses.ts`. To add chapters, run the script with more chapter numbers and add meanings.
- Story scenes: animated paper-cut scenes under the Gita verses. Rules in `docs/scenes.md`; parts in `src/scenes/parts.tsx`; the stage in `src/scenes/Stage.tsx`; the Gita's 11 scenes and their verse ranges in `src/scenes/gitaScenes.tsx`. Readers can turn them off in Settings.

## 0.5.0: Katha scenes, background sound, first-time questions

- Katha Upanishad now has 21 story scenes for all 119 verses (`src/scenes/kathaScenes.tsx`). Nachiketa is the small figure with the tuft; Yama has the horned crown and the staff.
- Background sound: a soft looping drone (`assets/sound/drone.wav`, made by `python3 scripts/make_drone.py`, played by `src/sound.tsx` with `expo-audio`). Mute from the speaker icon in the top bar or in Settings. It stops in the Meditate screen and when the app is put away.
- First-time questions: a new reader is asked what they are looking for; each answer suggests a text and one daily practice, and the reader can still pick any text. Defaults in `src/data/welcome.ts`; everything is editable in Editor > First-time questions (server setting name: `welcome`). This replaces the old single opening question.

## 0.6.0: Just read, or read and meditate

- Each text is read in one of two ways, chosen at first opening and changeable on the Texts page: "Just read" (no stops) or "Read and meditate" (a stop to sit after every few verses).
- The stop card offers "Sit now" and "One more verse". "One more verse" moves that stop, and so every later one, a verse on; after it has been used twice in a row the choice becomes "Not today". Both numbers are in Editor > Meditation and progress (server setting name: `stops`; default 5 verses, 2 pushes).
- This replaces the old practice gate (verses locked until a sitting) and the short practice cards, which are no longer shown. Question cards stay in both modes.
- Total time sat is recorded: a full sitting adds its length, a sitting ended early adds the time actually sat. A sitting of a minute or more moves the next stop past where the reader is. The total shows on the stop card, the Meditate page and the Texts page.
- Each text reopens at the card the reader was last on.

## 0.7.0: Jyotish (career and relationships)

A birth chart calculated on the phone, and readings from a rule library. Hidden from readers until the editor turns it on (Editor > Jyotish readings); in editor mode the star icon is always there.

- **Chart** (`src/jyotish/astro.ts`): planet positions from the `astronomy-engine` library (MIT), sidereal zodiac with Lahiri ayanamsa, whole-sign houses from the lagna (from the Moon when the birth time is unknown), mean node for Rahu, Vimshottari mahadasha and antardasha. No AI, no network. `python3 scripts/check_chart.py` compares 300 random charts with the Swiss Ephemeris (needs `pip install pyswisseph`, used for checking only): the largest difference is under 0.01 degree.
- **Places** (`src/jyotish/places.ts`): about 7,100 places in India from GeoNames via the `cities.json` package (CC BY 4.0), rebuilt with `scripts/build_places.py`. Births outside India enter latitude, longitude and the UTC offset by hand. Indian births use UTC+5:30, which is not right for some dates before 1947.
- **Rules** (`src/jyotish/rules.ts`): 60 rules in six groups: the 10th lord by house, grahas in the 10th, the 7th lord by house, grahas in the 7th, and the running mahadasha for each topic. Each rule has the chart condition, what the tradition says, do, avoid, and sometimes a verse from the texts in the app on the same theme.
- **The rules are drafts.** They were written from general knowledge of the Parashari tradition and have not been checked against the Sanskrit texts. Every rule shows "Not yet reviewed by a jyotishi" until it is marked reviewed in the editor, where each can also be corrected or hidden. Get them reviewed before charging.
- **Wording rules** are at the top of `rules.ts`: associations, not predictions; no divorce, death or illness forecasts; steps are conduct, not rituals or gems; verses are linked by theme only.
- **Paid**: with "Readings need a subscription" on (the default), a reader without a subscription sees the chart and which rules apply, and the Subscribe button. Server setting name: `jyotish`.
- Birth details are stored on the phone only and are not sent to the server.

## 0.8.0: Four themes the reader chooses, and new fonts

- **Themes**: Peacock (dark green and marigold), Kashi morning (ivory and saffron orange), Ember (warm black and orange) and Sandstone (sand and indigo). The reader picks one at the top of Settings; it is saved on the phone and applied at once. To change the default, set `DEFAULT_THEME` in `src/theme.ts`; to add a theme, add a palette to `palettes` and a name to `themeLabels`.
- **How it works**: `c` and `tone` are refilled in place when the theme changes, and the app redraws. Style sheets must be made with `themed(() => StyleSheet.create({...}))` so they pick up the new colours. Never copy a colour out of `c` at the top level of a file.
- **Fonts**: Eczar for titles and large numbers, Anek Devanagari for all other text (both cover Hindi and English), Tiro Devanagari Sanskrit for the verses. All three are under the SIL Open Font License. Mukta is no longer used.
- The older `gold`, `maroon` and `night` palettes and the `EXPO_PUBLIC_PALETTE` build option are gone.

## 0.9.0: New layout, and Jyotish chat sold by time

**Layout**
- A floating bottom bar with the four places: Read, Sit, Jyotish (when the section is on, or in editor mode) and You (Settings). It steps away while a sitting is running.
- The feed header is now a pill with the text's name (opens Texts), the sound switch and Saved.
- Texts: each text is a cover card with its scene as art (`coverOf` in `src/scenes/index.ts`) and a progress ring.
- Sit: the total time sat is the hero, with sittings, today and day of the plan as cards and the week as seven dots.
- Jyotish: a drawn North Indian kundli (`src/components/Kundli.tsx`), stat cards, and the mahadashas as a timeline. The table of positions sits behind "Positions".
- The stop card: a large "Now sit." over the faded cover scene.

**Ask a question (Jyotish chat)**
- The reader buys a session by time, starts it, and asks until the clock runs out. The clock runs from the start and does not pause.
- Sessions and prices are the editor's: Editor > Jyotish readings > "Ask a question · sessions and prices". Change the name, minutes or price, switch a session off, add or delete one. Defaults: half an hour ₹199, one hour ₹349. The server reads the price from this setting, never from the phone.
- Server: `POST /api/jyotish/buy` (Razorpay payment link), the webhook event `payment_link.paid`, `GET /api/jyotish/sessions`, `POST /api/jyotish/start`, `POST /api/jyotish/chat`. Turn on `payment_link.paid` for the Razorpay webhook.
- Answers: the phone sends the chart facts and the rules that apply (`src/jyotish/answer.ts`); the server's AI (Anthropic API, `ANTHROPIC_API_KEY`, optional `AI_MODEL`) may use only those, under the wording rules in `server/app.js`. The editor's key lets you test the chat without paying.
- With no server or no AI key, the answer is built straight from the rules on the phone and is labelled as such. Questions about illness, death, the law or money get a "this needs a person" reply, not a reading.
- The conversation is kept on the phone only.
- Not tested against the real Razorpay or the real AI: the server test uses stand-ins for both.
