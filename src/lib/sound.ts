const notes = [293.66, 329.63, 369.99, 440, 493.88];
const volumeLevel = .105;

type Cue = "enabled" | "chapter" | "index" | "toolbox" | "handshake";
type Sound = { context: AudioContext; volume: GainNode; wave: PeriodicWave };

let sound: Sound | undefined;
let enabled = false;
let lastCue = -Infinity;

function createSound(): Sound {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  const wave = context.createPeriodicWave(
    new Float32Array([0, 0, 0, 0]),
    new Float32Array([0, 1, .16, .035]),
  );
  return { context, volume, wave };
}

function pluck({ context, volume, wave }: Sound, frequency: number, start: number, duration: number, level: number) {
  const note = context.createOscillator();
  const envelope = context.createGain();
  note.setPeriodicWave(wave);
  note.frequency.value = frequency;
  envelope.gain.setValueAtTime(.001, start);
  envelope.gain.exponentialRampToValueAtTime(level, start + .035);
  envelope.gain.exponentialRampToValueAtTime(.001, start + duration);
  note.connect(envelope).connect(volume);
  note.onended = () => { note.disconnect(); envelope.disconnect(); };
  note.start(start);
  note.stop(start + duration);
}

export function playSound(cue: Cue, chapter = 0) {
  if (!enabled || !sound || sound.context.state !== "running" || document.hidden) return;
  const now = sound.context.currentTime;
  if (now - lastCue < (cue === "chapter" ? .65 : .25)) return;
  lastCue = now;

  switch (cue) {
    case "enabled":
      pluck(sound, notes[0], now, .38, .42);
      pluck(sound, notes[2], now + .09, .42, .33);
      break;
    case "chapter":
      pluck(sound, notes[chapter % notes.length], now, .32, .29);
      break;
    case "index":
      pluck(sound, notes[1], now, .22, .26);
      break;
    case "toolbox":
      pluck(sound, notes[2], now, .32, .32);
      pluck(sound, notes[4], now + .065, .36, .21);
      break;
    case "handshake":
      pluck(sound, notes[0], now, .54, .43);
      pluck(sound, notes[3], now + .09, .58, .34);
      break;
  }
}

export async function toggleSound() {
  if (enabled && sound) {
    enabled = false;
    sound.volume.gain.setTargetAtTime(0, sound.context.currentTime, .012);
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
    sound.volume.gain.setTargetAtTime(volumeLevel, sound.context.currentTime, .016);
    lastCue = -Infinity;
    playSound("enabled");
  }
  return enabled;
}
