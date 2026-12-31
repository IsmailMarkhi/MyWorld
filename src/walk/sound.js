// Short filtered noise for footsteps and a quiet courtyard fountain.
export function courtyard() {
  const ctx = new AudioContext();
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource(),
    water = ctx.createBiquadFilter(),
    gain = ctx.createGain();
  source.buffer = noise;
  source.loop = true;
  water.type = "bandpass";
  water.frequency.value = 1450;
  gain.gain.value = 0.018;
  source.connect(water).connect(gain).connect(ctx.destination);
  source.start();
  return {
    foot() {
      const filter = ctx.createBiquadFilter(),
        amp = ctx.createGain(),
        now = ctx.currentTime;
      filter.frequency.value = 310 + Math.random() * 150;
      const hit = ctx.createBufferSource();
      hit.buffer = noise;
      hit.connect(filter).connect(amp).connect(ctx.destination);
      amp.gain.setValueAtTime(0.55, now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      hit.start();
      hit.stop(now + 0.17);
    },
    pause(paused) {
      if (paused) ctx.suspend();
      else ctx.resume();
    },
    close() {
      ctx.close();
    },
  };
}
