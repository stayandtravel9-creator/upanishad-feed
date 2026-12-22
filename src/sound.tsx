import { useEffect, useRef } from 'react';
import { AppState, Platform } from 'react-native';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';

// The background drone (assets/sound/drone.wav, made by scripts/make_drone.py).
// It plays softly while the reader is in the feed and stops when the app is put away.
const VOLUME = 0.3;

// Browsers allow sound only after the reader has touched the page once. We note that
// first touch from the moment the app loads, so the sound can start as soon as it is wanted.
let touched = Platform.OS !== 'web';
const waiting = new Set<() => void>();
if (!touched) {
  const doc: any = (globalThis as any).document;
  const first = () => {
    touched = true;
    doc?.removeEventListener('pointerdown', first);
    waiting.forEach((fn) => fn());
    waiting.clear();
  };
  doc?.addEventListener('pointerdown', first);
}

export function Ambience({ on }: { on: boolean }) {
  const player = useAudioPlayer(require('../assets/sound/drone.wav'));
  const wanted = useRef(on);
  wanted.current = on;

  useEffect(() => {
    const apply = () => {
      try {
        player.loop = true;
        player.volume = VOLUME;
        if (wanted.current && touched && AppState.currentState === 'active') player.play();
        else player.pause();
      } catch {}
    };
    apply();
    const sub = AppState.addEventListener('change', apply);
    if (!touched) waiting.add(apply);
    return () => {
      sub.remove();
      waiting.delete(apply);
    };
  }, [player, on]);

  useEffect(() => {
    // Let the phone's other sound (a call, music) take over, and do not play in the background.
    setAudioModeAsync({ playsInSilentMode: false, shouldPlayInBackground: false }).catch(() => {});
  }, []);

  return null;
}
