// The example session: pick a thought, or play all 20 minutes in 18 seconds.
document.documentElement.classList.add('js');
const session = document.getElementById('session');
const play = document.getElementById('play');
const tabs = [...session.querySelectorAll('[role=tab]')];
const lines = [...session.querySelectorAll('.spoken p')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const LENGTH = 18000;
let frame = 0;

const show = (id) => {
  lines.forEach((p) => p.classList.toggle('on', p.id === id));
  tabs.forEach((t) => t.setAttribute('aria-selected', t.getAttribute('aria-controls') === id));
};
const rove = (tab) => tabs.forEach((t) => { t.tabIndex = t === tab ? 0 : -1; });

const stop = () => {
  cancelAnimationFrame(frame);
  frame = 0;
  session.classList.remove('playing');
  play.textContent = play.dataset.play;
};
const pick = (tab) => { stop(); rove(tab); show(tab.getAttribute('aria-controls')); };

const start = () => {
  const began = performance.now();
  session.classList.add('playing');
  play.textContent = play.dataset.stop;
  session.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'auto' : 'smooth' });
  let current;
  const step = (now) => {
    const at = Math.min(100, Math.max(0, (now - began) / LENGTH * 100));
    // Without motion, the marker jumps from thought to thought.
    const spoken = tabs.findLast((t) => at >= +t.dataset.at && at < +t.dataset.at + 14);
    session.style.setProperty('--at', `${reduced.matches ? (spoken ? spoken.dataset.at : at < 21 ? 0 : 100) : at}%`);
    const next = at >= 100 ? 'end' : spoken ? spoken.getAttribute('aria-controls') : 'quiet';
    if (next !== current) show(current = next);
    if (at < 100) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
};

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => pick(tab));
  tab.addEventListener('keydown', (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    pick(next);
    next.focus();
  });
});
rove(tabs[0]);
play.hidden = false;
play.addEventListener('click', () => {
  if (!frame) return start();
  stop();
  if (!lines.some((p) => p.classList.contains('on') && p.getAttribute('role'))) pick(tabs[0]);
});

// App screens: each button switches its own screen between the light and dark theme.
document.querySelectorAll('.theme').forEach((button) => {
  const shot = button.parentElement;
  const light = shot.querySelector('.phone');
  let dark;
  const load = () => {
    if (dark) return;
    dark = light.cloneNode();
    dark.classList.add('night');
    dark.alt = '';
    dark.loading = 'eager';
    dark.src = button.dataset.dark;
    light.after(dark);
  };
  // Fetch early, so the switch is instant by the time it is pressed.
  button.addEventListener('pointerenter', load);
  button.addEventListener('focus', load);
  button.addEventListener('click', () => {
    load();
    const on = shot.classList.toggle('is-dark');
    button.title = on ? button.dataset.toLight : button.dataset.toDark;
    button.setAttribute('aria-label', button.title);
  });
  button.hidden = false;
});
