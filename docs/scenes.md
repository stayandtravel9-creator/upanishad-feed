# Story scenes: the rules

Every text in the app can have story scenes: a small paper-cut stage at the bottom of a verse card that shows where the verse is happening. These rules keep every chapter and every book looking like one film.

## The look

- Shadow-puppet paper cut. Flat shapes, no faces, no outlines, no gradients.
- Three paper layers, each a little lighter than the one behind: `far`, `mid`, `near`. The tones are worked out from the palette in `src/theme.ts` (`tone`), so scenes follow whichever palette is chosen.
- One accent colour, used thinly, only for what the eye should find: a crown, a bow, a flag, the sun.
- The stage sits at the bottom of the card and stays quieter than the text. Nothing in a scene is brighter than the `near` tone except thin accent lines.

## The cast

- A character is drawn once, in `src/scenes/parts.tsx`, and reused. The same Arjuna and the same Krishna appear in every scene; only the pose changes.
- Katha Upanishad cast: Nachiketa is the small figure with the tuft; Yama has the horned crown and the staff; the father has the top-knot and beard.
- A character is recognised by one mark: Krishna by the tall crown with a peacock feather, Arjuna by the bow, a king by the spiked crown, a narrator by the raised hand. Keep that mark in every pose.
- New characters get one mark of their own before they are used anywhere.

## Scenes

- One scene per part of the story, not per verse. A chapter usually needs 5 to 8.
- Each scene has a `place` line in Hindi and English, shown above the verse, that says where we are in a few words.
- A scene is data: a list of actors, each with a part, a position, a layer, how it enters and how it moves. Scenes live in `src/scenes/gitaScenes.tsx` (one file per book).
- Verses are mapped to scenes by range in the same file.

## Motion

- Actors enter when the card comes into view (slide in from their side, 1.4 seconds), then idle.
- Idle motion is one of: `sway`, `bob`, `drift`, `pulse`, `flicker` (flames), `fall` (rain). Nothing loops faster than about 2.5 seconds, and nothing moves more than a few pixels except drifting clouds.
- Only the card in view moves. Reduce-motion on the phone shows the scene still.
- Characters do not act (no lip or face movement). A change of pose between scenes tells the story.

## Adding a scene

1. If a new shape is needed, add it to `parts.tsx` in the same style and units.
2. Add the scene to the book's scenes file and map its verses.
3. Build the web app, open the verses at phone size, take screenshots and look at them. Fix overlaps, anything hiding the text, and anything that reads as a blob.

## Long verses

When a verse is so long that its words would run into the picture, the picture fades back to about a quarter strength on that card (`crowded` in `VerseCard.tsx`). Do not move or shrink a scene to make room.

## Sound

One soft drone plays under the feed (`assets/sound/drone.wav`, made by `scripts/make_drone.py`, played by `src/sound.tsx`). It is quiet, loops without a seam, stops in the Meditate screen and when the app is put away, and the reader can mute it from the top bar or Settings. Scenes have no sound effects of their own.
