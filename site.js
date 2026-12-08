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
  const post = document.querySelector('#typed-post');
  const photo = document.querySelector('#post-image');
  const success = document.querySelector('#post-success');
  const publish = document.querySelector('#publish-button');
  const status = document.querySelector('#demo-status');
  const clock = document.querySelector('#demo-clock');
  const progress = document.querySelector('#demo-progress-fill');
  const words = 'Found our old playlist today. Some songs really do sound like all of us together.';
  const duration = 20000;
  let raf;
  let start;
  const frame = (now) => {
    if (start === undefined) start = now;
    const elapsed = Math.min(duration, now - start);
    const fraction = elapsed / duration;
    progress.style.width = `${fraction * 100}%`;
    clock.textContent = `00:${String(Math.floor(elapsed / 1000)).padStart(2, '0')} / 00:20`;
    if (elapsed < 7000) { post.textContent = words.slice(0, Math.floor(words.length * elapsed / 7000)); status.textContent = 'Writing a post'; }
    else { post.textContent = words; status.textContent = 'Adding a photo'; }
    photo.classList.toggle('shown', elapsed >= 8000);
    publish.classList.toggle('active', elapsed >= 14500 && elapsed < 16000);
    success.classList.toggle('shown', elapsed >= 16000);
    if (elapsed >= 16000) status.textContent = 'Published to the Circle';
    if (elapsed < duration) raf = requestAnimationFrame(frame);
    else { status.textContent = 'Demo complete'; replay.textContent = 'Replay demo'; }
  };
  const run = () => {
    if (raf) cancelAnimationFrame(raf);
    start = undefined;
    post.textContent = '';
    photo.classList.remove('shown');
    success.classList.remove('shown');
    publish.classList.remove('active');
    progress.style.width = '0';
    status.textContent = 'Preparing a post';
    clock.textContent = '00:00 / 00:20';
    raf = requestAnimationFrame(frame);
  };
  replay.addEventListener('click', run);
  if (reducedMotion) {
    post.textContent = words;
    photo.classList.add('shown');
    success.classList.add('shown');
    progress.style.width = '100%';
    clock.textContent = '00:20 / 00:20';
    status.textContent = 'Demo complete';
  } else {
    const demoObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { run(); demoObserver.disconnect(); }
    }, { threshold: .3 });
    demoObserver.observe(document.querySelector('.demo-panel'));
  }
}
