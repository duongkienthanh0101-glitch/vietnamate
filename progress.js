(() => {
  const {units, heritage, nextUnit, readProgress} = window.VietnamateAcademy;
  const student = (new URLSearchParams(location.search).get('s') || 'guest').slice(0, 40);
  const byId = id => document.getElementById(id);
  const name = byId('report-name');
  const report = byId('report');
  const status = byId('share-status');
  let totals;
  let best;

  function completedLevels() {
    try {
      const key = 'vietnamate:levels:' + encodeURIComponent(student);
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function carryName(link, path = link.getAttribute('href')) {
    const url = new URL(path, location.href);
    if (student !== 'guest') url.searchParams.set('s', student);
    link.href = url.href;
  }

  function stat(label, ids, completed) {
    return {label, done: ids.filter(id => completed.includes(id)).length, total: ids.length};
  }

  function updateProgress() {
    const progress = readProgress(student);
    const completed = completedLevels();
    totals = [
      stat('A1 course', units.map(unit => unit.id), progress.done),
      stat('Heritage Vietnamese', heritage.map(unit => unit.id), progress.heritageDone),
      ...window.VietnamateLevelCatalog.map(group => stat(group.level + ' practice', group.ids, completed))
    ];
    byId('progress-list').replaceChildren(...totals.map(({label, done, total}) => {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      const bar = document.createElement('progress');
      const count = document.createElement('span');
      title.textContent = label;
      bar.max = total;
      bar.value = done;
      bar.setAttribute('aria-label', label + ' lessons completed');
      count.textContent = done + ' of ' + total + ' completed';
      item.append(title, bar, count);
      return item;
    }));
    best = progress.best > 0 && progress.best <= 20 ? progress.best : 0;
    byId('final-score').textContent = 'Best A1 check score: ' + best + ' / 20';
    byId('final-score').hidden = !best;
    const next = nextUnit(progress);
    const button = byId('continue');
    carryName(button, next ? 'learn.html#a1/' + next.id : 'learn.html#a1');
    button.textContent = next ? 'Continue A1: ' + next.title : 'Review the A1 course';
  }

  document.querySelectorAll('[data-learning-link]').forEach(link => carryName(link));
  byId('profile').textContent = student === 'guest' ? 'Guest progress on this browser' : 'Progress for ' + student;
  if (student !== 'guest') name.value = student;
  addEventListener('pageshow', updateProgress);

  name.addEventListener('input', () => {
    name.setCustomValidity('');
    byId('report-box').hidden = true;
    status.textContent = '';
  });
  byId('share-form').addEventListener('submit', event => {
    event.preventDefault();
    const label = name.value.trim();
    if (!label) {
      name.setCustomValidity('Enter the name Thành knows you by.');
      name.reportValidity();
      return;
    }
    updateProgress();
    report.value = [
      'Vietnamate progress · ' + new Intl.DateTimeFormat('en', {dateStyle:'medium'}).format(new Date()),
      'Learner: ' + label,
      ...totals.map(row => row.label + ': ' + row.done + ' / ' + row.total + ' completed'),
      ...(best ? ['Best A1 check: ' + best + ' / 20'] : [])
    ].join('\n');
    byId('report-box').hidden = false;
    status.textContent = 'Summary ready. Copy it into your chat with Thành.';
    report.focus();
  });
  byId('copy-report').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(report.value);
      status.textContent = 'Copied. Paste the summary into your chat with Thành.';
    } catch {
      report.focus();
      report.select();
      status.textContent = 'Copy the selected summary and paste it into your chat with Thành.';
    }
  });
})();
