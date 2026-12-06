const controls = document.querySelector('.guide-controls');
const search = document.querySelector('#repo-search');
const families = [...document.querySelectorAll('.repo-family')];
function filterRepositories() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  let matches = 0;
  for (const group of families) {
    let visible = 0;
    for (const entry of group.querySelectorAll('.repo')) {
      const text = (group.querySelector('h3').textContent + ' ' + entry.textContent).toLowerCase();
      entry.hidden = !words.every(word => text.includes(word));
      if (!entry.hidden) visible++;
    }
    group.hidden = visible === 0;
    matches += visible;
  }
  document.querySelector('#repo-count').textContent = matches === 0 ? 'No matching repositories' : matches + (matches === 1 ? ' repository' : ' repositories');
}
controls.hidden = false;
search.addEventListener('input', filterRepositories);
filterRepositories();
