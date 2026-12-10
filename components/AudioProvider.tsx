'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { SanctuaryAudioEngine, type AudioBands } from '@/lib/sanctuary-audio';

type AudioContextValue = {
  soundOn: boolean;
  audioSupported: boolean;
  toggleSound: () => Promise<void>;
  sample: (t: number, dt: number) => AudioBands;
  setProximity: (walk: number, visibleInHero?: boolean) => void;
};

const ZERO_FRAME: AudioBands = {
  bass: 0,
  mid: 0,
  high: 0,
  amplitude: 0,
  active: false,
};

const SanctuaryAudioContext = createContext<AudioContextValue>({
  soundOn: false,
  audioSupported: false,
  toggleSound: async () => {},
  sample: () => ZERO_FRAME,
  setProximity: () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const engineRef = useRef<SanctuaryAudioEngine | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [audioSupported, setAudioSupported] = useState(true);

  const getEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = new SanctuaryAudioEngine();
    }
    return engineRef.current;
  }, []);

  useEffect(() => {
    const supported =
      typeof window !== 'undefined' &&
      Boolean(window.AudioContext || (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext);
    setAudioSupported(supported);
    if (supported) {
      getEngine();
    }
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [getEngine]);

  const toggleSound = useCallback(async () => {
    if (!audioSupported) return;
    try {
      const playing = await getEngine().toggle();
      setSoundOn(playing);
    } catch {
      setAudioSupported(false);
    }
  }, [audioSupported, getEngine]);

  const sample = useCallback((t: number, dt: number): AudioBands => {
    return engineRef.current ? engineRef.current.sample(t, dt) : ZERO_FRAME;
  }, []);

  const setProximity = useCallback((walk: number, visibleInHero = true) => {
    engineRef.current?.setProximity(walk, visibleInHero);
  }, []);

  return (
    <SanctuaryAudioContext.Provider value={{ soundOn, audioSupported, toggleSound, sample, setProximity }}>
      {children}
    </SanctuaryAudioContext.Provider>
  );
}

export function useSanctuaryAudio() {
  return useContext(SanctuaryAudioContext);
}
