// Plays the example conversation once, and offers a Replay button.
// Without JavaScript, or with reduced motion, the conversation is simply shown in full.
const chat = document.getElementById('chat');
const replay = document.querySelector('.replay');
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)');

function play() {
  chat.classList.remove('play');
  void chat.offsetWidth; // restart the CSS animations
  chat.classList.add('play');
}

function sync() {
  replay.hidden = !motionOK.matches; // nothing to replay when motion is reduced
}

if (chat && replay) {
  sync();
  motionOK.addEventListener('change', sync);
  replay.addEventListener('click', play);
  play();
}

// Theme toggle: two states, "follow the device" and "the opposite of what you see now".
// Choosing the device's own scheme removes the override instead of pinning it.
const toggle = document.querySelector('.theme-toggle');
const meta = document.querySelector('meta[name="color-scheme"]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function stored() {
  try { return localStorage.getItem('color-scheme'); } catch { return null; }
}

function apply(value) {
  meta.content = value ?? 'light dark';
}

if (toggle && meta) {
  toggle.hidden = false; // the button only works with JavaScript, so it only appears with it
  toggle.addEventListener('click', () => {
    const system = systemDark.matches ? 'dark' : 'light';
    const shown = meta.content === 'light' || meta.content === 'dark' ? meta.content : system;
    const target = shown === 'dark' ? 'light' : 'dark';
    try {
      if (target === system) localStorage.removeItem('color-scheme');
      else localStorage.setItem('color-scheme', target);
    } catch { /* storage blocked: still switch for this page view */ }
    apply(target === system ? null : target);
  });
  // Another tab changed the theme: follow it.
  addEventListener('storage', (event) => {
    if (event.key === 'color-scheme' || event.key === null) apply(stored());
  });
}
