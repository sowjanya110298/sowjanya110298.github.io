document.querySelectorAll('#year').forEach((node) => { node.textContent = String(new Date().getFullYear()); });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach((node) => node.classList.add('visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
}

const replay = document.querySelector('#replay');
if (replay) {
  const scenes = [...document.querySelectorAll('.proto-step')];
  const status = document.querySelector('#demo-status');
  const clock = document.querySelector('#demo-clock');
  const progress = document.querySelector('#demo-progress-fill');
  const labels = ['Roll Call is live', 'Front photo', 'Rear photo', 'Preview and send', 'You’re in'];
  const duration = 20000;
  let raf, start;
  const show = (index) => scenes.forEach((scene, i) => scene.classList.toggle('active', i === index));
  const frame = (now) => {
    if (start === undefined) start = now;
    const elapsed = Math.min(duration, now - start);
    const index = Math.min(4, Math.floor(elapsed / 4000));
    show(index);
    status.textContent = labels[index];
    clock.textContent = `00:${String(Math.floor(elapsed / 1000)).padStart(2, '0')} / 00:20`;
    progress.style.width = `${elapsed / duration * 100}%`;
    if (elapsed < duration) raf = requestAnimationFrame(frame);
    else { status.textContent = 'Prototype walkthrough complete'; replay.textContent = 'Replay 20s demo'; }
  };
  const run = () => { if (raf) cancelAnimationFrame(raf); start = undefined; show(0); replay.textContent = 'Replay 20s demo'; raf = requestAnimationFrame(frame); };
  replay.addEventListener('click', run);
  if (reducedMotion) { show(4); progress.style.width = '100%'; clock.textContent = '00:20 / 00:20'; status.textContent = 'Prototype walkthrough complete'; }
  else { const observer = new IntersectionObserver((entries) => { if (entries.some(e => e.isIntersecting)) { run(); observer.disconnect(); } }, {threshold:.3}); observer.observe(document.querySelector('.demo-panel')); }
}
