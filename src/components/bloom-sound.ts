let ctx: AudioContext | null = null;

function audio(play: (c: AudioContext, at: number) => void) {
  try {
    if (!ctx) {
      const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
      if (session) session.type = "playback";
      ctx = new AudioContext();
    }
    const c = ctx;
    const go = () => play(c, c.currentTime + 0.02);
    if (c.state === "running") go();
    else c.resume().then(go, () => {});
  } catch {}
}

export function playBloom(toDark: boolean) {
  audio((ctx, now) => {
    const master = ctx.createGain();
    master.gain.value = 0.4;
    master.connect(ctx.destination);

    const up = [659.25, 783.99, 987.77, 1318.51];
    const notes = toDark ? [...up].reverse().map((f) => f / 1.5) : up;

    notes.forEach((freq, i) => {
      const start = now + i * 0.09;
      for (const [mult, level] of [
        [1, 1],
        [2.01, 0.25],
      ]) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq * mult;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(level * 0.5, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
        osc.connect(gain).connect(master);
        osc.start(start);
        osc.stop(start + 1.15);
      }
    });
  });
}

let tick: { buffer: AudioBuffer; filter: BiquadFilterNode; gain: GainNode } | null = null;

export function playTap(intensity = 0.7) {
  audio((ctx) => {
    if (!tick) {
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 8;
      const gain = ctx.createGain();
      filter.connect(gain).connect(ctx.destination);
      tick = { buffer: ctx.createBuffer(1, Math.round(0.004 * ctx.sampleRate), ctx.sampleRate), filter, gain };
    }
    const data = tick.buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / 25);
    tick.gain.gain.value = 0.5 * intensity;
    tick.filter.frequency.value = (2000 + 2000 * intensity) * (1 + (Math.random() - 0.5) * 0.3);
    const source = ctx.createBufferSource();
    source.buffer = tick.buffer;
    source.connect(tick.filter);
    source.onended = () => source.disconnect();
    source.start();
  });
}
