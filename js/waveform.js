// Draws the live scope and drives the meters from the analyser nodes in Sim.
(function () {
  const scope = document.getElementById('scope'), g = scope.getContext('2d');
  const $ = id => document.getElementById(id);
  const dpr = window.devicePixelRatio || 1;

  function fit() { scope.width = scope.clientWidth * dpr; scope.height = scope.clientHeight * dpr; }
  window.addEventListener('resize', fit); fit();

  function rms(a) {
    const d = new Uint8Array(a.fftSize); a.getByteTimeDomainData(d);
    let sum = 0; for (const v of d) { const x = (v - 128) / 128; sum += x * x; }
    return Math.sqrt(sum / d.length);
  }

  function frame() {
    const n = Sim.nodes, w = scope.width, h = scope.height;
    g.clearRect(0, 0, w, h);
    g.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ac2');
    g.lineWidth = 2 * dpr; g.beginPath();
    let level = 0, l = 0, r = 0, bass = 0, peak = 0;

    if (n) {
      const wave = new Uint8Array(n.analyser.fftSize); n.analyser.getByteTimeDomainData(wave);
      wave.forEach((v, i) => { const x = i / wave.length * w, y = v / 255 * h; i ? g.lineTo(x, y) : g.moveTo(x, y); });
      level = rms(n.analyser); l = rms(n.left); r = rms(n.right);

      const bins = new Uint8Array(n.analyser.frequencyBinCount); n.analyser.getByteFrequencyData(bins);
      const hzPerBin = n.rate / n.analyser.fftSize;
      let top = 0;
      bins.forEach((v, i) => { if (v > top) { top = v; peak = i * hzPerBin; } });
      if (top < 40) peak = 0;
      for (let i = 0; i < Math.ceil(250 / hzPerBin); i++) bass = Math.max(bass, bins[i] / 255);
    } else { g.moveTo(0, h / 2); g.lineTo(w, h / 2); }
    g.stroke();

    $('lvl').style.width = Math.min(100, level * 280) + '%';
    $('bassMeter').style.width = Math.min(100, bass * 100) + '%';
    $('peak').textContent = Math.round(peak) + ' Hz';
    $('ledL').classList.toggle('on', l > 0.02);
    $('ledR').classList.toggle('on', r > 0.02);
    requestAnimationFrame(frame);
  }
  frame();
})();
