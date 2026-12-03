'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface AudioGraph {
  context: AudioContext;
  master: GainNode;
  sources: AudioScheduledSourceNode[];
  stop: () => void;
}

type Timer = ReturnType<typeof setTimeout>;

function makeNoiseBuffer(context: AudioContext): AudioBuffer {
  const length = Math.floor(context.sampleRate * 4);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.018 * white) / 1.018;
    data[i] = last * 3.4;
  }

  return buffer;
}

function makeReverbBuffer(context: AudioContext, seconds = 3): AudioBuffer {
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(2, length, context.sampleRate);

  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const decay = (1 - i / length) ** 2.4;
      data[i] = (Math.random() * 2 - 1) * decay;
    }
  }

  return buffer;
}

function startAmbientGraph(): AudioGraph | null {
  const AudioContextCtor =
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextCtor) return null;

  const context = new AudioContextCtor();
  const master = context.createGain();
  const reverb = context.createConvolver();
  const reverbGain = context.createGain();
  const sources: AudioScheduledSourceNode[] = [];
  const timers: Timer[] = [];

  master.gain.value = 0;
  master.connect(context.destination);

  reverb.buffer = makeReverbBuffer(context);
  reverbGain.gain.value = 0.42;
  reverb.connect(reverbGain).connect(master);

  function connectDryAndWet(node: AudioNode) {
    node.connect(master);
    node.connect(reverb);
  }

  // Deep, slowly breathing drone in D minor.
  const droneFilter = context.createBiquadFilter();
  droneFilter.type = 'lowpass';
  droneFilter.frequency.value = 240;
  droneFilter.Q.value = 0.7;
  const droneGain = context.createGain();
  droneGain.gain.value = 0.16;
  droneFilter.connect(droneGain);
  connectDryAndWet(droneGain);

  [73.42, 73.92, 110].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const voiceGain = context.createGain();
    oscillator.type = index === 2 ? 'triangle' : 'sine';
    oscillator.frequency.value = frequency;
    oscillator.detune.value = (index - 1) * 3;
    voiceGain.gain.value = index === 2 ? 0.22 : 0.42;
    oscillator.connect(voiceGain).connect(droneFilter);
    oscillator.start();
    sources.push(oscillator);
  });

  const droneLfo = context.createOscillator();
  const droneLfoGain = context.createGain();
  droneLfo.type = 'sine';
  droneLfo.frequency.value = 0.045;
  droneLfoGain.gain.value = 70;
  droneLfo.connect(droneLfoGain).connect(droneFilter.frequency);
  droneLfo.start();
  sources.push(droneLfo);

  // Soft, detuned pad: Dm7 spread across a wide stereo field.
  const padFilter = context.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 1250;
  padFilter.Q.value = 0.4;
  const padGain = context.createGain();
  padGain.gain.value = 0.055;
  padFilter.connect(padGain);
  connectDryAndWet(padGain);

  [146.83, 174.61, 220, 261.63].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const voiceGain = context.createGain();
    const voiceLfo = context.createOscillator();
    const voiceLfoGain = context.createGain();
    const panner = context.createStereoPanner();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    oscillator.detune.value = (index - 1.5) * 4;
    voiceGain.gain.value = 0.17;
    voiceLfo.type = 'sine';
    voiceLfo.frequency.value = 0.025 + index * 0.008;
    voiceLfoGain.gain.value = 0.07;
    panner.pan.value = (index / 3) * 1.1 - 0.55;

    voiceLfo.connect(voiceLfoGain).connect(voiceGain.gain);
    oscillator.connect(voiceGain).connect(panner).connect(padFilter);
    voiceLfo.start();
    oscillator.start();
    sources.push(oscillator, voiceLfo);
  });

  // Filtered wind moving through the background.
  const wind = context.createBufferSource();
  const windFilter = context.createBiquadFilter();
  const windGain = context.createGain();
  const windLfo = context.createOscillator();
  const windLfoGain = context.createGain();

  wind.buffer = makeNoiseBuffer(context);
  wind.loop = true;
  windFilter.type = 'bandpass';
  windFilter.frequency.value = 420;
  windFilter.Q.value = 0.55;
  windGain.gain.value = 0.04;
  windLfo.type = 'sine';
  windLfo.frequency.value = 0.032;
  windLfoGain.gain.value = 160;

  wind.connect(windFilter).connect(windGain);
  connectDryAndWet(windGain);
  windLfo.connect(windLfoGain).connect(windFilter.frequency);
  wind.start();
  windLfo.start();
  sources.push(wind, windLfo);

  // Sparse, music-box chimes that drift through the reverb.
  const chimeBus = context.createGain();
  const chimeDelay = context.createDelay(1.5);
  const chimeFeedback = context.createGain();
  const chimeWet = context.createGain();

  chimeBus.gain.value = 0.065;
  chimeDelay.delayTime.value = 0.44;
  chimeFeedback.gain.value = 0.32;
  chimeWet.gain.value = 0.5;

  chimeBus.connect(master);
  chimeBus.connect(reverb);
  chimeBus.connect(chimeDelay).connect(chimeFeedback).connect(chimeDelay);
  chimeDelay.connect(chimeWet).connect(master);

  const chimeNotes = [293.66, 349.23, 392, 440, 523.25, 587.33];
  let melodyTimer: Timer | null = null;

  function playChime() {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const panner = context.createStereoPanner();
    const now = context.currentTime;
    const duration = 2.8;

    oscillator.type = 'sine';
    oscillator.frequency.value = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
    panner.pan.value = Math.random() * 1.2 - 0.6;

    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.24, now + 0.018);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(envelope).connect(panner).connect(chimeBus);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.1);
  }

  function scheduleChime() {
    playChime();
    melodyTimer = setTimeout(scheduleChime, 4800 + Math.random() * 4200);
  }

  scheduleChime();

  // =====================================================
  // === NEW: Haunted Harp Sounds ===
  // =====================================================

  // A resonant plucked string decay, emulating a harp.
  function createHarpPluck(context: AudioContext, frequency: number, gain: number = 0.15) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    // Pluck envelope: quick attack, exponential decay
    envelope.gain.value = 0;
    envelope.gain.setValueAtTime(gain, context.currentTime);
    envelope.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.5);

    // Low-pass filter for warm tone
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    filter.Q.value = 3;

    oscillator.connect(filter).connect(envelope).connect(master);
    oscillator.start();
    oscillator.stop(context.currentTime + 1.5);

    sources.push(oscillator);
    return { oscillator, envelope, filter };
  }

  // Glissando-style harp slide from high to low
  function createHarpGlissando(context: AudioContext, startFreq: number, endFreq: number, duration = 3) {
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = startFreq;

    gainNode.gain.value = 0;
    gainNode.gain.setTargetAtTime(0.1, context.currentTime, 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);

    oscillator.connect(gainNode).connect(master);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);

    sources.push(oscillator);
    return { oscillator, gainNode };
  }

  // Schedule periodic harp plucks (simulating harp arpeggios)
  let harpTimer: Timer | null = null;

  function scheduleHarpPluck() {
    // Random pluck in a haunting range
    const frequencies = [261.63, 329.63, 392.00, 440.00, 523.25, 659.25]; // E4, G4, C5, E5, A5, B5
    const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
    createHarpPluck(context, freq, 0.08 + Math.random() * 0.07);

    harpTimer = setTimeout(scheduleHarpPluck, 3000 + Math.random() * 2000);
  }

  scheduleHarpPluck();

  // Schedule occasional glissandos
  let glissandoTimer: Timer | null = null;

  function scheduleGlissando() {
    const startFreq = 440 + Math.random() * 200; // A4-B5 range
    const endFreq = 200 + Math.random() * 100;   // A3-A4 range
    createHarpGlissando(context, startFreq, endFreq, 4 + Math.random() * 3);

    glissandoTimer = setTimeout(scheduleGlissando, 8000 + Math.random() * 4000);
  }

  scheduleGlissando();

  const stop = () => {
    if (melodyTimer) clearTimeout(melodyTimer);
    if (harpTimer) clearTimeout(harpTimer);
    if (glissandoTimer) clearTimeout(glissandoTimer);
    for (const timer of timers) clearTimeout(timer);

    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0, now, 0.28);

    window.setTimeout(() => {
      for (const source of sources) {
        try {
          source.stop();
        } catch {
          // The source may already have ended.
        }
      }
      void context.close();
    }, 900);
  };

  master.gain.setValueAtTime(0, context.currentTime);
  master.gain.linearRampToValueAtTime(0.22, context.currentTime + 2.4);

  if (context.state === 'suspended') {
    void context.resume();
  }

  return { context, master, sources, stop };
}

export function AmbientMusic() {
  const [enabled, setEnabled] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const graphRef = useRef<AudioGraph | null>(null);

  const stop = useCallback(() => {
    const graph = graphRef.current;
    graphRef.current = null;
    graph?.stop();
    setEnabled(false);
  }, []);

  const start = useCallback(() => {
    const graph = startAmbientGraph();
    if (!graph) {
      setUnavailable(true);
      return;
    }
    graphRef.current = graph;
    setEnabled(true);
  }, []);

  function toggle() {
    if (enabled) stop();
    else start();
  }

  useEffect(() => {
    return () => {
      const graph = graphRef.current;
      graphRef.current = null;
      graph?.stop();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn haunted ambience off' : 'Turn haunted ambience on'}
      title={unavailable ? 'Audio is not supported in this browser' : undefined}
      className={cn(
        'group fixed bottom-4 right-4 z-[60] flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 sm:bottom-6 sm:right-6',
        enabled
          ? 'border-pumpkin-500/40 bg-midnight-900/90 text-pumpkin-200 shadow-[0_0_32px_rgba(255,122,24,0.18)]'
          : 'border-white/10 bg-midnight-900/85 text-white/55 hover:border-pumpkin-500/30 hover:text-bone',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'grid h-8 w-8 shrink-0 place-items-center rounded-xl border text-sm transition',
          enabled
            ? 'border-pumpkin-500/30 bg-pumpkin-500/15'
            : 'border-white/10 bg-white/[0.04]',
        )}
      >
        {enabled ? '🔊' : '🔇'}
      </span>

      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/40">
          Haunted ambience
        </span>
        <span className={cn('text-[11px] font-bold', enabled ? 'text-pumpkin-200' : 'text-white/65')}>
          {unavailable ? 'Audio unavailable' : enabled ? 'On · tap to silence' : 'Off · tap to play'}
        </span>
      </span>

      <span className="music-eq ml-0.5 flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={cn(
              'w-[2px] rounded-full transition-colors',
              enabled ? 'bg-pumpkin-400' : 'bg-white/25',
            )}
            style={{ animationDelay: `${bar * 140}ms` }}
          />
        ))}
      </span>
    </button>
  );
}