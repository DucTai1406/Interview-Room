// Bộ tạo âm thanh 8-bit bằng Web Audio API thuần (không cần file nhạc rời)

window.AudioFX = (() => {
  const MUTE_KEY = "pixel_interview_mute_v1";
  let ctx = null;
  let muted = localStorage.getItem(MUTE_KEY) === "1";

  function ensureCtx() {
    if (muted) return null;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      if (!ctx) ctx = new AudioContextClass();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  }

  function tone(freq, durationSec, type = "square", gainPeak = 0.05, delaySec = 0) {
    const ac = ensureCtx();
    if (!ac) return;
    try {
      const start = ac.currentTime + delaySec;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(start);
      osc.stop(start + durationSec + 0.01);
    } catch {
      // Bỏ qua nếu trình duyệt chặn tự phát âm thanh
    }
  }

  return {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      try {
        localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
      } catch {}
      if (!muted) tone(660, 0.07, "square", 0.04);
      return muted;
    },
    playBlip() {
      tone(520 + Math.random() * 90, 0.032, "square", 0.018);
    },
    playClick() {
      tone(587, 0.055, "square", 0.045, 0);
      tone(784, 0.075, "square", 0.045, 0.05);
    },
    playTickWarning() {
      tone(880, 0.045, "square", 0.03);
    },
    playTimeout() {
      tone(330, 0.14, "sawtooth", 0.055, 0);
      tone(247, 0.24, "sawtooth", 0.055, 0.13);
    },
    playResult(tier) {
      if (tier === "pass") {
        [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.12, "square", 0.05, i * 0.1));
      } else if (tier === "consider") {
        [440, 523, 587].forEach((f, i) => tone(f, 0.13, "triangle", 0.06, i * 0.11));
      } else {
        [392, 349, 294].forEach((f, i) => tone(f, 0.16, "sawtooth", 0.045, i * 0.13));
      }
    }
  };
})();
