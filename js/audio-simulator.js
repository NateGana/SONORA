// Tone generator built on the Web Audio API.
// Graph: oscillator -> envelope -> stereo panner -> master gain -> speakers
// The master gain also feeds analysers (mix, left, right) used by waveform.js.
const Sim = (() => {
  let ctx, master, mix, left, right, voices = [], stopTimer, altTimer;
  const sliderVolume = () => Number(document.getElementById('vol').value) / 100 * 0.5;

  // Browsers only allow audio after a user gesture, so this is called from click handlers.
  function ready() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      mix = ctx.createAnalyser(); mix.fftSize = 2048;
      left = ctx.createAnalyser(); right = ctx.createAnalyser();
      const split = ctx.createChannelSplitter(2);
      master.connect(ctx.destination); master.connect(mix); master.connect(split);
      split.connect(left, 0); split.connect(right, 1);
    }
    if (ctx.state === 'suspended') ctx.resume();
    master.gain.value = sliderVolume();
  }

  function tone(freq, pan = 0, seconds = 3) {
    ready(); stop();
    const osc = ctx.createOscillator(), env = ctx.createGain(), panner = ctx.createStereoPanner();
    osc.frequency.value = freq;
    panner.pan.value = pan;
    env.gain.setValueAtTime(0, ctx.currentTime);
    env.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.05); // short fade-in avoids clicks
    osc.connect(env); env.connect(panner); panner.connect(master);
    osc.start();
    voices.push({ osc, env });
    stopTimer = setTimeout(stop, seconds * 1000);
    return panner;
  }

  function alternate(freq = 440) {
    const panner = tone(freq, -1, 8);
    let side = -1;
    altTimer = setInterval(() => {
      side = -side;
      panner.pan.setTargetAtTime(side, ctx.currentTime, 0.01);
    }, 600);
  }

  function stop() {
    clearTimeout(stopTimer); clearInterval(altTimer);
    if (!ctx) return;
    const t = ctx.currentTime;
    voices.forEach(({ osc, env }) => {
      env.gain.cancelScheduledValues(t);
      env.gain.setTargetAtTime(0, t, 0.015);
      osc.stop(t + 0.1);
    });
    voices = [];
    const s = document.getElementById('status');
    if (s) s.textContent = 'Audio is off.';
  }

  function setVolume() { if (ctx) master.gain.setTargetAtTime(sliderVolume(), ctx.currentTime, 0.02); }

  return { ready, tone, alternate, stop, setVolume,
    get nodes() { return ctx ? { analyser: mix, left, right, rate: ctx.sampleRate } : null; } };
})();

// Wiring for the simulator controls
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const say = msg => { $('status').textContent = msg; };
  const sides = { '-1': 'left earphone', '0': 'both earphones', '1': 'right earphone' };

  const hzFromSlider = v => Math.round(20 * Math.pow(500, v / 100)); // 20 Hz to 10 kHz, log scale
  const sliderFromHz = f => 100 * Math.log(f / 20) / Math.log(500);
  const hints = [
    [0, 'Very low. You may feel this more than hear it, and small drivers play it quietly.'],
    [100, 'Low bass: a deep rumble, like a bass drum or a big speaker.'],
    [250, 'Low-mid: warm and full, the body of male voices and cellos.'],
    [500, 'Mid: clear and natural, the core of the human voice.'],
    [1000, 'Reference tone: a steady, easily recognised pitch used for testing.'],
    [2000, 'Upper-mid: bright and forward. Our ears are very sensitive here.'],
    [4000, 'High-mid: sharp and piercing, adds clarity to speech and cymbals.'],
    [8000, 'High: thin and airy, like a whistle. Keep the volume low.']
  ];
  const hintFor = f => hints.filter(h => f >= h[0]).pop()[1];

  const freq = $('freq');
  const showFreq = () => {
    const f = hzFromSlider(freq.value);
    $('freqOut').textContent = f.toLocaleString() + ' Hz';
    $('freqHint').textContent = hintFor(f);
    return f;
  };
  freq.value = sliderFromHz(1000); showFreq();
  freq.addEventListener('input', showFreq);

  [100, 250, 500, 1000, 2000, 4000, 8000].forEach(f => {
    const b = document.createElement('button');
    b.className = 'btn ghost'; b.textContent = f.toLocaleString() + ' Hz';
    b.onclick = () => { freq.value = sliderFromHz(f); showFreq(); Sim.tone(f, 0); say(`Playing ${f} Hz on both earphones.`); };
    $('presets').append(b);
  });

  $('startBtn').onclick = () => { Sim.ready(); say('Audio is ready. Pick a test below.'); };
  $('stopBtn').onclick = Sim.stop;
  $('vol').addEventListener('input', () => { $('volOut').textContent = $('vol').value + '%'; Sim.setVolume(); });
  $('freqPlay').onclick = () => { const f = showFreq(); Sim.tone(f, 0, 4); say(`Playing ${f} Hz on both earphones.`); };

  document.querySelectorAll('.ch').forEach(b => b.onclick = () => {
    Sim.tone(440, Number(b.dataset.pan)); say(`Playing 440 Hz on the ${sides[b.dataset.pan]}.`);
  });
  document.querySelectorAll('.bass').forEach(b => b.onclick = () => {
    Sim.tone(Number(b.dataset.f), 0); say(`Playing ${b.dataset.f} Hz bass on both earphones.`);
  });
  document.querySelectorAll('.st').forEach(b => b.onclick = () => {
    const m = b.dataset.mode;
    if (m === 'alt') { Sim.alternate(); say('Alternating left and right.'); return; }
    Sim.tone(440, { left: -1, right: 1, both: 0 }[m]); say(`Playing ${m === 'both' ? 'both channels' : m + ' channel only'}.`);
  });
});
