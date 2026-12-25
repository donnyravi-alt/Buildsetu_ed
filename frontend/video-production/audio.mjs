import fs from "node:fs";

/**
 * Generates an original 30.00-second, 48 kHz 16-bit stereo cinematic instrumental WAV soundtrack
 * featuring sub-bass impacts, filtered atmospheric risers, progressive rhythmic plucks, and a warm Dmaj9 resolution.
 * License: Original programmatic synthesis created for BuildSetu / ASCENDARY (royalty-free).
 */
export function generateSoundtrack(outputWavPath, durationSec = 30) {
  const sampleRate = 48000;
  const totalSamples = Math.round(sampleRate * durationSec);
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = totalSamples * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  const smoothstep = (e0, e1, x) => {
    const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  // Cinematic sub-bass impact helper (pitch drops 110Hz -> 42Hz)
  const impact = (t, hitTime, amp = 0.28) => {
    const dt = t - hitTime;
    if (dt < 0 || dt > 1.4) return 0;
    const freq = 42 + 68 * Math.exp(-dt * 12);
    return amp * Math.exp(-dt * 3.8) * Math.sin(2 * Math.PI * freq * dt);
  };

  // Soft filtered noise riser state
  let lpNoise = 0;
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };

  const D2 = 73.42, A2 = 110.0, D3 = 146.83, E3 = 164.81, F3 = 174.61;
  const Fs3 = 185.0, G3 = 196.0, A3 = 220.0, Bb3 = 233.08, B3 = 246.94;
  const Cs4 = 277.18, D4 = 293.66, E4 = 329.63, Fs4 = 369.99, A4 = 440.0;
  const D5 = 587.33, E5 = 659.25;
  const arpNotes = [D4, A3, E4, Fs4, A4, E4, Fs4, D5];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const masterEnv = smoothstep(0, 0.45, t) * (1 - smoothstep(28.6, 30.0, t));

    // Act envelopes
    const wPain = 1 - smoothstep(6.4, 7.6, t);
    const wSol = smoothstep(6.4, 7.4, t) * (1 - smoothstep(10.5, 11.4, t));
    const wStages = smoothstep(10.5, 11.4, t) * (1 - smoothstep(22.5, 23.6, t));
    const wSuccess = smoothstep(22.5, 23.6, t);

    // Subtle atmospheric noise riser into Act 2 (5.4s->7.0s) and Act 4 (21.5s->23.0s)
    const r1 = smoothstep(5.3, 6.95, t) * (1 - smoothstep(6.95, 7.3, t));
    const r2 = smoothstep(21.4, 22.95, t) * (1 - smoothstep(22.95, 23.4, t));
    const white = nextRand();
    const cutoff = 0.015 + 0.09 * Math.max(r1, r2);
    lpNoise += cutoff * (white - lpNoise);
    const riser = 0.16 * (r1 + r2) * lpNoise;

    // Cinematic transition impacts
    const hits =
      impact(t, 0.05, 0.22) +
      impact(t, 7.0, 0.34) +
      impact(t, 11.0, 0.22) +
      impact(t, 14.0, 0.18) +
      impact(t, 17.0, 0.22) +
      impact(t, 20.0, 0.25) +
      impact(t, 23.0, 0.32) +
      impact(t, 27.6, 0.30);

    // Warm bass foundation
    const bass =
      0.24 * Math.sin(2 * Math.PI * D2 * t) +
      0.14 * Math.sin(2 * Math.PI * A2 * t) +
      0.06 * Math.sin(2 * Math.PI * D3 * t);

    // Act 1: restrained tense pulse
    const painPad =
      wPain *
      (0.12 * Math.sin(2 * Math.PI * F3 * t + 0.25 * Math.sin(0.6 * t)) +
        0.08 * Math.sin(2 * Math.PI * Bb3 * t));
    const painBeat = t % 1.0;
    const painPulse =
      wPain * 0.1 * Math.exp(-painBeat * 8.5) * Math.sin(2 * Math.PI * D3 * t);

    // Act 2: warm harmonic swell
    const solPad =
      wSol *
      (0.17 * Math.sin(2 * Math.PI * E3 * t) +
        0.16 * Math.sin(2 * Math.PI * Fs3 * t) +
        0.15 * Math.sin(2 * Math.PI * A3 * t));

    // Act 3: progressive momentum across the 4 stages
    const stageIdx = Math.min(3, Math.max(0, Math.floor((t - 11.0) / 3.0)));
    const stageRoot = [D3, E3, G3, A3][stageIdx];
    const stepTime = 0.375;
    const stepIdx = Math.floor(t / stepTime);
    const stepFrac = (t % stepTime) / stepTime;
    const arpFreq = arpNotes[stepIdx % arpNotes.length];
    const arpEnv = Math.exp(-stepFrac * 5.0);
    const stagesSound =
      wStages *
      (0.15 * Math.sin(2 * Math.PI * stageRoot * t) +
        0.12 * Math.sin(2 * Math.PI * Fs4 * t) +
        0.16 * arpEnv * (Math.sin(2 * Math.PI * arpFreq * t) + 0.25 * Math.sin(4 * Math.PI * arpFreq * t)));

    // Act 4: uplifting major-9th resolution
    const successPad =
      wSuccess *
      (0.18 * Math.sin(2 * Math.PI * D3 * t) +
        0.15 * Math.sin(2 * Math.PI * Fs3 * t) +
        0.14 * Math.sin(2 * Math.PI * A3 * t) +
        0.13 * Math.sin(2 * Math.PI * Cs4 * t) +
        0.11 * Math.sin(2 * Math.PI * E4 * t) +
        0.10 * Math.sin(2 * Math.PI * E5 * t) * (0.55 + 0.45 * Math.sin(0.7 * t)));

    const mono = bass + painPad + painPulse + solPad + stagesSound + successPad + hits + riser;
    const stereo = 0.045 * (wSol + wStages + wSuccess) * Math.sin(2 * Math.PI * B3 * t);

    const left = Math.max(-0.92, Math.min(0.92, masterEnv * (mono + stereo)));
    const right = Math.max(-0.92, Math.min(0.92, masterEnv * (mono - stereo)));

    const offset = 44 + i * 4;
    buffer.writeInt16LE(Math.round(left * 32767), offset);
    buffer.writeInt16LE(Math.round(right * 32767), offset + 2);
  }

  fs.writeFileSync(outputWavPath, buffer);
}
