// Page behaviour: navigation, explainer steps, anatomy hotspots, frequency guide.
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);

  // Mobile menu
  const links = $('links'), menuBtn = $('menuBtn');
  menuBtn.onclick = () => menuBtn.setAttribute('aria-expanded', links.classList.toggle('open'));
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

  // Hero bars
  for (let i = 0; i < 48; i++) {
    const s = document.createElement('span');
    s.style.animationDelay = (i * 0.07) + 's';
    s.style.animationDuration = (1 + (i % 5) * 0.25) + 's';
    $('heroWave').append(s);
  }

  // How it works
  const STEPS = [
    ['Audio source', 'Phone, laptop, player', 'Your device stores sound as numbers. A digital-to-analog converter (DAC) turns them into a small electrical voltage, and an amplifier makes it strong enough to drive earphones.'],
    ['Audio signal', 'Sound as voltage', 'The voltage rises and falls in the same pattern as the original sound. Bigger swings are louder, faster swings are higher in pitch.'],
    ['Cable', '3.5mm jack and copper', 'The jack has three contacts: tip (left), ring (right) and sleeve (ground). Thin copper wires carry each signal to its earbud.'],
    ['Audio driver', 'Signal becomes motion', 'Current flows through a voice coil in a magnetic field. The changing current pushes and pulls the coil, which moves a thin diaphragm in step with the signal.'],
    ['Sound waves', 'Vibration in air', 'The moving diaphragm squeezes and stretches the air in front of it, creating pressure waves that travel to your ear canal.'],
    ['Human ear', 'Waves become sound', 'Your eardrum vibrates with the waves, tiny bones pass the motion to the cochlea, and nerves send signals to your brain.']
  ];
  const stepBox = $('steps');
  function pickStep(i) {
    [...stepBox.children].forEach((b, j) => b.classList.toggle('on', i === j));
    $('stepInfo').innerHTML = `<h3>${STEPS[i][0]}</h3><p>${STEPS[i][2]}</p>`;
  }
  STEPS.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'step'; b.innerHTML = `<span>${i + 1}</span><b>${s[0]}</b><small>${s[1]}</small>`;
    b.onclick = () => pickStep(i); stepBox.append(b);
  });
  pickStep(0);

  // Anatomy hotspots: [name, x%, y%, what, how, why]
  const PARTS = [
    ['3.5mm audio jack', 10, 50, 'Plugs into the source device.', 'Its tip, ring and sleeve contacts pick up the left signal, right signal and ground.', 'Without a solid connection, one channel can drop out or crackle.'],
    ['Cable', 42, 50, 'Carries the signals from the jack to both earbuds.', 'Copper conductors, insulated from each other, carry left and right signals plus a shared ground.', 'Good insulation and strain relief keep the signal clean and the cable durable.'],
    ['Left earbud', 83, 23, 'Houses the left driver and sits in or near your ear.', 'It receives only the left channel and turns it into sound.', 'Stereo imaging depends on left and right earbuds playing different signals.'],
    ['Right earbud', 75, 77, 'The outer housing of the right earphone.', 'The shell holds the driver, shapes the sound and channels it into your ear canal.', 'Its fit affects how much bass you hear and how much outside noise gets in.'],
    ['Speaker driver', 78.5, 77, 'The tiny speaker that converts electricity into motion.', 'A voice coil in a magnetic field moves when current flows through it.', 'The driver largely determines the earphone’s loudness and tone.'],
    ['Diaphragm', 83.3, 77, 'A thin, light membrane attached to the voice coil.', 'It vibrates back and forth and pushes air, producing sound waves.', 'Its stiffness and mass affect how accurately it follows the signal.']
  ];
  PARTS.forEach(([name, x, y, what, how, why]) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.style.left = x + '%'; d.style.top = y + '%'; d.setAttribute('aria-label', name); d.title = name;
    d.onclick = () => {
      document.querySelectorAll('.dot').forEach(o => o.classList.toggle('on', o === d));
      $('partInfo').innerHTML = `<h3>${name}</h3><p><b>What it does:</b> ${what}</p><p><b>How it works:</b> ${how}</p><p><b>Why it matters:</b> ${why}</p>`;
    };
    $('dots').append(d);
    if (name === 'Cable') d.click(); // show something on load
  });

  // Frequency guide: [name, range, test frequency, text, example, flex weight]
  const BANDS = [
    ['Sub-bass', '20–60 Hz', 40, 'Felt as much as heard: the rumble of thunder or a big speaker.', 'Deep synth drops, the lowest organ notes.', 1],
    ['Bass', '60–250 Hz', 100, 'Gives music its weight and punch.', 'Bass drum, bass guitar, low piano notes.', 1.5],
    ['Low-mid', '250–500 Hz', 400, 'Warmth and body. Too much sounds muddy.', 'Male speaking voice, cello, the piano around middle C (262 Hz).', 1.2],
    ['Mid', '500 Hz–2 kHz', 1000, 'The heart of speech. We hear this range very clearly.', 'Human voice, most instruments’ main tones.', 2],
    ['Upper-mid', '2–4 kHz', 3000, 'Detail and presence. Our ears are most sensitive here.', 'Consonants in speech, a baby’s cry, telephone ring.', 1.2],
    ['High', '4–20 kHz', 8000, 'Brightness and air. Hearing for this range fades with age.', 'Cymbals, electronic beeps, whistles.', 2.2]
  ];
  BANDS.forEach(([name, range, f, text, example, w]) => {
    const b = document.createElement('button');
    b.className = 'band'; b.style.setProperty('--w', w); b.innerHTML = `${name}<br><small>${range}</small>`;
    b.onclick = () => {
      document.querySelectorAll('.band').forEach(o => o.classList.toggle('on', o === b));
      $('bandInfo').innerHTML = `<h3>${name} (${range})</h3><p>${text}</p><p><b>Real-world examples:</b> ${example}</p><button class="btn ghost" id="hear">Hear ${f.toLocaleString()} Hz</button>`;
      $('hear').onclick = () => { Sim.tone(f, 0, 2.5); $('status').textContent = `Playing ${f} Hz.`; };
    };
    $('bands').append(b);
    if (name === 'Bass') b.click();
  });
});
