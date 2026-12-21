// Turns the read-only task-list checkboxes Starlight renders into real ones,
// and stores their state in localStorage (per browser, per page).
// For progress that survives across machines, tick the box in the Markdown
// (`- [x]`) and commit it: a stored value only overrides the Markdown once you
// have clicked that box in this browser.
(function () {
  const boxes = document.querySelectorAll('.sl-markdown-content li.task-list-item > input[type="checkbox"]');
  if (!boxes.length) return;
  const key = 'dts-progress:' + location.pathname.replace(/\/+$/, '');
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (_) {}

  const counter = document.createElement('p');
  counter.className = 'dts-progress';
  const render = () => {
    const done = [...boxes].filter((b) => b.checked).length;
    counter.textContent = `Progress on this page: ${done} / ${boxes.length}`;
  };

  boxes.forEach((box, i) => {
    box.disabled = false;
    if (i in saved) box.checked = saved[i];
    box.addEventListener('change', () => {
      saved[i] = box.checked;
      localStorage.setItem(key, JSON.stringify(saved));
      render();
    });
  });

  const content = document.querySelector('.sl-markdown-content');
  content?.prepend(counter);
  render();
})();
