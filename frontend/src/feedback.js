// Small effects that make clicks feel alive.

let audio

// A short, soft "pop" made by the browser, so there is no sound file.
function playPop() {
  audio ??= new AudioContext()
  const now = audio.currentTime
  const tone = audio.createOscillator()
  const volume = audio.createGain()

  tone.frequency.setValueAtTime(420, now)
  tone.frequency.exponentialRampToValueAtTime(840, now + 0.1)
  volume.gain.setValueAtTime(0.15, now)
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.18)

  tone.connect(volume).connect(audio.destination)
  tone.start(now)
  tone.stop(now + 0.18)
}

// Vibration only exists on some phones. The ?. skips it everywhere else.
export function tap() {
  navigator.vibrate?.(10)
}

export function celebrate() {
  navigator.vibrate?.([20, 40, 40]) // buzz, pause, longer buzz
  playPop()
}
