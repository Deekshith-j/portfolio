const clips = {
  chapter: "page-turn",
  card: "card-slide",
  toolbox: "wood-tap",
  achievement: "paper-stamp",
  handshake: "sleeve-rustle",
  typing: "key-taps",
  resume: "envelope-slide",
} as const;

type Cue = keyof typeof clips;
type Voice = { source: AudioBufferSourceNode; gain: GainNode };
type Sound = {
  context: AudioContext;
  volume: GainNode;
  buffers: Map<Cue, Promise<AudioBuffer | undefined>>;
  playing?: Voice;
};

let sound: Sound | undefined;
let enabled = false;
let lastCue: { cue: Cue; time: number } | undefined;
let latestRequest = 0;

function createSound(): Sound {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = .65;
  volume.connect(context.destination);
  return { context, volume, buffers: new Map() };
}

function loadClip(sound: Sound, cue: Cue) {
  const existing = sound.buffers.get(cue);
  if (existing) return existing;

  const buffer = fetch(`/media/sound/${clips[cue]}.mp3`)
    .then(response => {
      if (!response.ok) throw new Error(`Unable to load ${clips[cue]}`);
      return response.arrayBuffer();
    })
    .then(bytes => sound.context.decodeAudioData(bytes))
    .catch(() => {
      sound.buffers.delete(cue);
      return undefined;
    });
  sound.buffers.set(cue, buffer);
  return buffer;
}

function fadeOut(sound: Sound) {
  const voice = sound.playing;
  if (!voice) return;
  sound.playing = undefined;
  const now = sound.context.currentTime;
  voice.gain.gain.setTargetAtTime(0, now, .009);
  voice.source.stop(now + .04);
}

export function playSound(cue: Cue) {
  const engine = sound;
  if (!enabled || !engine || engine.context.state !== "running" || document.hidden) return;

  const requestedAt = performance.now();
  if (lastCue) {
    const interval = cue === "chapter" ? 720 : lastCue.cue === "chapter" ? 0 : 200;
    if (requestedAt - lastCue.time < interval) return;
  }
  const request = ++latestRequest;
  void loadClip(engine, cue).then(buffer => {
    if (!buffer || !enabled || request !== latestRequest || document.hidden || engine.context.state !== "running") return;
    if (performance.now() - requestedAt > 180) return;

    fadeOut(engine);
    const source = engine.context.createBufferSource();
    const gain = engine.context.createGain();
    const voice = { source, gain };
    source.buffer = buffer;
    source.connect(gain).connect(engine.volume);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (engine.playing === voice) engine.playing = undefined;
    };
    engine.playing = voice;
    lastCue = { cue, time: performance.now() };
    source.start();
  });
}

export async function toggleSound() {
  if (enabled && sound) {
    enabled = false;
    latestRequest++;
    fadeOut(sound);
    return false;
  }

  try {
    sound ??= createSound();
    if (sound.context.state !== "running") await sound.context.resume();
  } catch {
    return false;
  }

  enabled = sound.context.state === "running";
  if (enabled) {
    lastCue = undefined;
    const engine = sound;
    for (const cue of Object.keys(clips) as Cue[]) void loadClip(engine, cue);
  }
  return enabled;
}
