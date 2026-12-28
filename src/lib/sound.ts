const FILE = "/media/machine.mp3";
const LEAD = 0.12;
const LENGTH = 9.4964;
const STITCHES = 47;
const PITCH = 1.15;
const EASE = 0.25;

export const STITCH_RATE = (STITCHES / LENGTH) * PITCH;

export function createSound() {
  let ctx: AudioContext | null = null;
  let buf: AudioBuffer | null = null;
  let src: AudioBufferSourceNode | null = null;
  let vol: GainNode | null = null;
  let live = false;
  let pace: () => { speed: number; turn: number } = () => ({ speed: 0.1, turn: 0 });

  const play = () => {
    if (!ctx || !buf || !live || src) return;
    const t = ctx.currentTime;
    const { speed, turn } = pace();
    src = ctx.createBufferSource();
    vol = ctx.createGain();
    src.buffer = buf;
    src.loop = true;
    src.loopStart = LEAD;
    src.loopEnd = LEAD + LENGTH;
    src.playbackRate.setValueAtTime(Math.max(0.1, speed) * PITCH, t);
    src.playbackRate.setTargetAtTime(PITCH, t, EASE);
    vol.gain.setValueAtTime(0, t);
    vol.gain.linearRampToValueAtTime(0.9, t + 0.05);
    src.connect(vol).connect(ctx.destination);
    src.start(t, LEAD + (((turn + 0.5) % 1) * LENGTH) / STITCHES);
  };

  const ready = fetch(FILE)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
    .then((b) => new OfflineAudioContext(1, 1, 48000).decodeAudioData(b))
    .then((b) => {
      buf = b;
      play();
    })
    .catch(() => {});

  const stop = () => {
    live = false;
    if (!ctx || !src || !vol) return;
    const t = ctx.currentTime;
    src.playbackRate.cancelScheduledValues(t);
    src.playbackRate.setTargetAtTime(0.1 * PITCH, t, EASE);
    vol.gain.cancelScheduledValues(t);
    vol.gain.setTargetAtTime(0, t + 0.12, 0.13);
    src.stop(t + 1.1);
    src = null;
    vol = null;
  };

  return {
    ready,
    start(read: typeof pace) {
      pace = read;
      live = true;
      ctx ??= new AudioContext();
      if (ctx.state === "running") play();
      else ctx.resume().then(play).catch(() => {});
    },
    resume: () => void (live && ctx?.resume().then(play).catch(() => {})),
    stop,
    dispose() {
      stop();
      ctx?.close();
      ctx = null;
    },
  };
}
