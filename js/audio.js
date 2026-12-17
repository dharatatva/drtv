/**
 * Dharatatva — Ambient Sound Engine
 * 1. Agar DT_CONFIG.ambientAudioUrl set ho, toh woh real MP3 smoothly loop + fade karega.
 * 2. Warna built-in Web Audio API se calm Sa–Pa tanpura drone + soft breeze synth bajega (zero broken link!).
 */
(function () {
  var ctx = null;
  var masterGain = null;
  var audioEl = null;
  var isPlaying = false;
  var initialized = false;
  var driftTimer = null;

  function useExternalMp3() {
    return !!(window.DT_CONFIG && window.DT_CONFIG.ambientAudioUrl && window.DT_CONFIG.ambientAudioUrl.trim());
  }

  function initSynth() {
    if (initialized) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // Gentle low-pass warm filter so sound feels organic & meditative
      var lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(420, ctx.currentTime);
      lp.Q.setValueAtTime(0.7, ctx.currentTime);
      lp.connect(masterGain);

      // Tanpura-inspired Sa (D3 ~146.83 Hz), Pa (A3 ~220 Hz), Upper Sa (D4 ~293.66 Hz)
      var freqs = [
        { f: 146.83, type: "sine", g: 0.14 },
        { f: 220.00, type: "triangle", g: 0.045 },
        { f: 293.66, type: "sine", g: 0.055 },
        { f: 73.42, type: "sine", g: 0.11 }
      ];
      freqs.forEach(function (spec, idx) {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = spec.type;
        osc.frequency.setValueAtTime(spec.f, ctx.currentTime);
        g.gain.setValueAtTime(spec.g, ctx.currentTime);
        // Subtle slow breathing LFO
        var lfo = ctx.createOscillator();
        var lfoG = ctx.createGain();
        lfo.frequency.setValueAtTime(0.09 + idx * 0.03, ctx.currentTime);
        lfoG.gain.setValueAtTime(spec.g * 0.35, ctx.currentTime);
        lfo.connect(lfoG);
        lfoG.connect(g.gain);
        lfo.start();
        osc.connect(g);
        g.connect(lp);
        osc.start();
      });

      // Soft forest breeze bed (filtered pink-like noise)
      var bufLen = ctx.sampleRate * 3;
      var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      var data = buf.getChannelData(0);
      var lastOut = 0.0;
      for (var i = 0; i < bufLen; i++) {
        var white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 0.85;
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      var nFilter = ctx.createBiquadFilter();
      nFilter.type = "bandpass";
      nFilter.frequency.setValueAtTime(340, ctx.currentTime);
      nFilter.Q.setValueAtTime(0.9, ctx.currentTime);
      var nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.055, ctx.currentTime);
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(masterGain);
      noise.start();

      // Gentle breeze filter movement
      driftTimer = setInterval(function () {
        if (!ctx || !isPlaying) return;
        var t = ctx.currentTime;
        var target = 280 + Math.random() * 220;
        nFilter.frequency.linearRampToValueAtTime(target, t + 2.8);
      }, 3000);

      initialized = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  function play() {
    if (useExternalMp3()) {
      if (!audioEl) {
        audioEl = new Audio(window.DT_CONFIG.ambientAudioUrl);
        audioEl.loop = true;
        audioEl.volume = 0.35;
      }
      audioEl.play().then(function () {
        isPlaying = true;
        emit();
      }).catch(function () {
        isPlaying = false;
        emit();
      });
      return;
    }

    if (!initSynth()) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    var now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.9);
    isPlaying = true;
    emit();
  }

  function pause() {
    if (audioEl) {
      audioEl.pause();
    }
    if (ctx && masterGain) {
      var now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
    isPlaying = false;
    emit();
  }

  function toggle() {
    if (isPlaying) pause();
    else play();
    return isPlaying;
  }

  function emit() {
    window.dispatchEvent(new CustomEvent("dt-audio-state", { detail: { playing: isPlaying } }));
  }

  window.DT_AUDIO = {
    play: play,
    pause: pause,
    toggle: toggle,
    isPlaying: function () { return isPlaying; }
  };
})();
