// Quiz: one question at a time, instant feedback, score at the end.
const QUESTIONS = [
  ['What kind of signal travels down a wired earphone cable?', ['A radio wave', 'A varying electrical voltage', 'A beam of light', 'A stream of air'], 1, 'The source device sends a voltage that rises and falls in the pattern of the sound.'],
  ['Which part of a 3.5mm TRS jack is the ground connection?', ['Tip', 'Ring', 'Sleeve', 'Cable'], 2, 'The sleeve is the shared return path. Tip is left and ring is right.'],
  ['On a stereo TRS plug, the tip normally carries…', ['Ground', 'The left channel', 'The right channel', 'Battery power'], 1, 'The tip carries left, the ring carries right.'],
  ['Why are copper wires used in earphone cables?', ['They are magnetic', 'They conduct electricity with low resistance', 'They make sound louder by themselves', 'They are transparent'], 1, 'Copper is an excellent, affordable conductor, so little signal is lost.'],
  ['What does the diaphragm in a speaker driver do?', ['Stores music', 'Vibrates to move the air', 'Converts audio to digital', 'Charges the battery'], 1, 'The voice coil moves the diaphragm, which pushes and pulls the air to make sound.'],
  ['Sound waves from an earphone travel to your ear as…', ['Pressure changes in the air', 'Electrical current', 'Light', 'Magnetic fields'], 0, 'The diaphragm alternately compresses and thins the air, creating pressure waves.'],
  ['What does one hertz (Hz) mean?', ['One decibel', 'One cycle per second', 'One watt', 'One metre'], 1, 'Frequency is how many wave cycles occur each second.'],
  ['Which tone has the highest pitch?', ['100 Hz', '500 Hz', '2,000 Hz', '8,000 Hz'], 3, 'A higher frequency means a higher pitch.'],
  ['Bass sounds are…', ['Low-frequency sounds', 'Mid-frequency sounds', 'Only above 10 kHz', 'Always very loud'], 0, 'Bass is roughly below 250 Hz, like a kick drum.'],
  ['Which statement about wired vs. wireless earphones is accurate?', ['Wired is always better sounding', 'Wireless has no latency', 'Wired needs no battery of its own, but quality still depends on the whole audio chain', 'Wireless uses copper wire between the ears only'], 2, 'Sound quality depends on the earphones, the source and the codec, not just the connection type.']
];

document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('quizBox');
  let n = 0, score = 0;

  function show() {
    if (n >= QUESTIONS.length) return finish();
    const [q, opts, answer, why] = QUESTIONS[n];
    box.innerHTML = `<div class="bar"><i style="width:${n / QUESTIONS.length * 100}%"></i></div>
      <p class="mut">Question ${n + 1} of ${QUESTIONS.length} · Score ${score}</p><h3>${q}</h3>
      <div class="opts">${opts.map((t, i) => `<button data-i="${i}">${t}</button>`).join('')}</div>
      <p id="fb" aria-live="polite"></p><button id="next" class="btn" hidden>${n === QUESTIONS.length - 1 ? 'See results' : 'Next question'}</button>`;
    const buttons = [...box.querySelectorAll('.opts button')];
    buttons.forEach(b => b.onclick = () => {
      const pick = Number(b.dataset.i), right = pick === answer;
      if (right) score++;
      buttons.forEach((x, i) => { x.disabled = true; if (i === answer) x.classList.add('right'); });
      if (!right) b.classList.add('wrong');
      box.querySelector('#fb').innerHTML = `<b>${right ? 'Correct.' : 'Not quite.'}</b> ${why}`;
      box.querySelector('#next').hidden = false;
    });
    box.querySelector('#next').onclick = () => { n++; show(); };
  }

  function finish() {
    const pct = Math.round(score / QUESTIONS.length * 100);
    box.innerHTML = `<div class="bar"><i style="width:100%"></i></div><h3>You scored ${score} / ${QUESTIONS.length} (${pct}%)</h3>
      <p class="mut">${pct >= 80 ? 'Excellent. You understand how sound travels through wired earphones.' : pct >= 50 ? 'Good start. Revisit the sections above and try again.' : 'Explore the sections above, then retake the quiz.'}</p>
      <div class="row"><button id="retake" class="btn">Retake quiz</button></div>`;
    document.getElementById('retake').onclick = () => { n = 0; score = 0; show(); };
  }
  show();
});
