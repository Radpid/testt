// Le lecteur reste l’horloge de référence, y compris au ralenti.
function demarrerSon(clips, button, state) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  let context, enabled = false, current;
  const buffers = new Map(), pending = new Set(), failed = new Set();

  function label() {
    button.textContent = enabled ? 'Son activé' : 'Son coupé';
    button.setAttribute('aria-pressed', String(enabled));
  }

  function stop() {
    if (!current) return;
    const {source, gain} = current;
    const now = context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0, now, .003);
    source.stop(now + .02);
    current = null;
  }

  async function decode(id) {
    if (pending.has(id)) return;
    pending.add(id);
    try {
      const bytes = Uint8Array.from(atob(clips[id]), ch => ch.charCodeAt(0));
      const buffer = await context.decodeAudioData(bytes.buffer);
      if (buffers.size >= 3) buffers.delete(buffers.keys().next().value);
      buffers.set(id, buffer);
    } catch {
      failed.add(id);
    }
    pending.delete(id);
    sync(); // Le dossier ou la position ont pu changer pendant le décodage.
  }

  function sync() {
    const {id, playing, time, speed} = state();
    button.hidden = !Audio || id === 'encre' || !clips?.[id] || failed.has(id);
    if (!enabled || button.hidden || !playing || document.hidden || !context) {
      stop();
      return;
    }
    const now = context.currentTime;
    if (current && current.id === id && current.speed === speed) {
      const delta = current.offset + (now - current.start)*speed - time;
      if (Math.abs(delta - 5*Math.round(delta/5)) < .085) return;
    }
    stop();
    const buffer = buffers.get(id);
    if (!buffer) return decode(id);
    const source = context.createBufferSource(), gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.playbackRate.value = speed * buffer.duration / 5;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + .009);
    source.connect(gain).connect(context.destination);
    source.onended = () => { source.disconnect(); gain.disconnect(); };
    source.start(now, (time % 5) * buffer.duration / 5);
    current = {id, speed, offset:time, start:now, source, gain};
  }

  button.addEventListener('click', async () => {
    enabled = !enabled;
    label();
    if (enabled) {
      try {
        context ??= new Audio();
        await context.resume();
      } catch {
        enabled = false;
        label();
      }
    }
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  setInterval(sync, 250);
  label();
  sync();
  return sync;
}
