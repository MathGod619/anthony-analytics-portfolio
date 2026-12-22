const tiles = document.querySelectorAll('.work-tile');
const hover = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  for (const entry of entries) if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
});
for (const tile of tiles) {
  const video = tile.querySelector('video');
  const button = tile.querySelector('button');
  let manual = false;
  function play() {
    document.querySelectorAll('.work-tile video').forEach(other => {
      if (other !== video) other.pause();
    });
    video.muted = true;
    video.play().catch(() => update());
  }
  function update() {
    button.textContent = video.paused ? '▶' : 'Ⅱ';
    button.setAttribute('aria-label', (video.paused ? 'Play ' : 'Pause ') + button.dataset.title + ' preview');
  }
  button.hidden = false;
  video.onplay = video.onpause = update;
  video.onerror = () => { button.hidden = true; };
  button.onclick = () => {
    manual = true;
    if (video.paused) play(); else video.pause();
  };
  video.onpointerenter = e => {
    if (hover.matches && e.pointerType === 'mouse' && !manual) play();
  };
  tile.onpointerleave = () => { if (!manual && !video.paused) { video.pause(); video.load(); } };
  if (observer) observer.observe(video);
}
