import { useEffect, useRef, useState } from 'react';

const clips = import.meta.glob('./clips/*.mp3', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
const cues = {
  dodge: [15, 12, 2, 3, 10],
  infoComplete: [11],
  preferencesComplete: [10],
  infoBlocked: [16],
  preferencesBlocked: [3],
  help: [13],
  helpReply: [0],
  stamp: [14],
  approval: [9],
  sample: [1],
  club: [13],
  role: [6],
  dismiss: [14],
  back: [8],
  confirmToReview: [7],
} as const;

export function useAudio() {
  const current = useRef<HTMLAudioElement>();
  const lastCue = useRef(-Infinity);
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolume] = useState(0.35);
  useEffect(() => () => current.current?.pause(), []);

  function toggle() {
    if (enabled) current.current?.pause();
    setEnabled(!enabled);
  }

  function changeVolume(value: number) {
    setVolume(value);
    if (current.current) {
      current.current.volume = value * 0.65;
      if (value === 0) current.current.pause();
    }
  }

  function play(effect: keyof typeof cues, dodgeIndex = 0) {
    if (!enabled || !volume) return;
    const now = performance.now();
    const priority = effect === 'dodge' || effect === 'approval';
    if (!priority && now - lastCue.current < 1200) return;
    lastCue.current = now;
    const pool = cues[effect];
    const clipId = pool[dodgeIndex] ?? pool[0];
    current.current?.pause();
    const clip = new Audio(clips['./clips/clip-' + clipId + '.mp3']);
    clip.volume = volume * 0.65;
    current.current = clip;
    void clip.play().catch(() => {});
  }

  return { enabled, volume, setVolume: changeVolume, toggle, play };
}
