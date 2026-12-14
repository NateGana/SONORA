# WIRED — Inside the Sound

CHECK IT HERE: https://nategana.github.io/SONORA/

An interactive educational website about how wired earphones work. It explains the signal path from device to ear, lets you explore earphone anatomy, and includes a listening simulator that generates test tones through the Web Audio API so you can test your own wired earphones.

## Features
- Animated landing page and explainer with clickable stages (source, signal, cable, driver, sound waves, ear) and a TRS jack diagram
- Anatomy diagram with six clickable hotspots
- Listening simulator: left/right/both test, stereo demo (left, right, alternating, both), frequency slider with presets (100 Hz to 8 kHz), bass test, live waveform, level meter, dominant frequency, L/R activity lights
- Frequency guide, wired vs. wireless comparison, 10-question quiz
- Light/dark theme (saved in localStorage), responsive layout, mobile menu

## Folder structure
```
WIRED/
├── index.html
├── css/style.css
├── js/ app.js, audio-simulator.js, waveform.js, quiz.js, theme.js
├── assets/images/earphones.svg
├── assets/icons/logo.svg
└── README.md
```

## How to run
Extract the ZIP, open the `WIRED` folder in VS Code and launch `index.html` with Live Server, or simply double-click `index.html`. The Inter font loads from Google Fonts when online and falls back to the system font offline.

## Using the audio simulator
1. Plug in your wired earphones and make sure your system output is set to them.
2. Keep the master volume low (default 20%), press **Start testing**, then try a test.
3. Use **Stop audio** at any time to silence everything.

## Browser notes
- Works in current Chrome, Edge, Firefox and Safari. Audio starts only after a click, as browsers require.
- A website cannot detect whether wired earphones are connected. Audio goes to the system or browser default output.
- Tones fade out in about 0.1 seconds after Stop.
- Very low tones (40 Hz) may be barely audible on small earphone drivers; this is a hardware limit.
- Hotspots on the anatomy diagram are positioned by percentage and can sit close together on very small screens.

On progress
