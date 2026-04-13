import { useCallback, useRef } from 'react';

export function useAlarm() {
  const audioCtxRef = useRef(null);

  const playAlarm = useCallback(() => {
    // Only create audio context on user interaction/play
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;

    // Soft fun noise: A quick major chord arpeggio or chime
    const playNote = (freq, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // soft sine wave
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      // Amplitude envelope
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.3, startTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const now = ctx.currentTime;
    // C5, E5, G5, C6 chime
    playNote(523.25, now, 0.5);
    playNote(659.25, now + 0.1, 0.5);
    playNote(783.99, now + 0.2, 0.5);
    playNote(1046.50, now + 0.3, 1.0);
  }, []);

  return playAlarm;
}
