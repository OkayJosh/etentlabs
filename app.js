(() => {
  // Filter pills on apps.html
  const pills = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-tags]'));
  const filterSections = Array.from(document.querySelectorAll('[data-filter-section]'));
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const target = pill.getAttribute('data-filter');
      pills.forEach(p => p.setAttribute('aria-pressed', String(p === pill)));
      cards.forEach(c => {
        const tags = (c.getAttribute('data-tags') || '').split(' ');
        c.classList.toggle('hidden', target !== 'all' && !tags.includes(target));
      });
      filterSections.forEach(sec => {
        const hasVisible = Array.from(sec.querySelectorAll('[data-tags]')).some(c => !c.classList.contains('hidden'));
        sec.classList.toggle('hidden', !hasVisible);
      });
    });
  });

  // Search modal (Cmd+K, /, or magnifying glass)
  const ITEMS = [
    { group: 'Featured Apps', title: 'GravPulse', sub: 'See where your AI coding tokens go', url: 'https://gravpulse.etentlabs.com', tag: 'Free · MIT' },
    { group: 'Featured Apps', title: 'Sentinel', sub: 'Deterministic PR gate & MCP guardrails', url: 'https://sentinel.etentlabs.com', tag: 'Pilot' },
    { group: 'Featured Apps', title: 'Voice Paraphraser', sub: 'Explain any draft out loud, offline', url: 'https://voice.etentlabs.com', tag: 'Free / $29' },
    { group: 'Featured Apps', title: 'Sprout Studio', sub: 'Calm reading, maths & writing for ages 4–10', url: 'https://sprout.etentlabs.com', tag: 'Free' },
    { group: 'Research & Portfolio', title: 'The Yield Stack', sub: 'Macro-fintech monographs on capital plumbing & settlement rails', url: 'https://yieldstack.etentlabs.com/', tag: 'Research' },
    { group: 'Research & Portfolio', title: 'Joshua Olatunji (@okayjosh)', sub: 'Distributed systems portfolio, engineering playbooks & scripts', url: 'https://okayjosh.github.io/', tag: 'Portfolio' },
    { group: 'Guides', title: 'Inspect Claude Code & Antigravity token spend', sub: 'GravPulse and local jq queries', url: 'guides.html#tokens', tag: 'Guide' },
    { group: 'Guides', title: 'Stop coding agents from leaking keys in PRs', sub: 'Sentinel and GitHub Actions', url: 'guides.html#pr-gate', tag: 'Guide' },
    { group: 'Guides', title: 'Rehearse a draft without sounding like AI prose', sub: 'Voice Paraphraser and cue cards', url: 'guides.html#voice', tag: 'Guide' },
    { group: 'Guides', title: 'Build a 10-minute phonics & Singapore Math habit', sub: 'Sprout Studio and paper ten-frames', url: 'guides.html#sprout', tag: 'Guide' },
    { group: 'Browse', title: 'All Apps', sub: '4 local-first tools for macOS, Linux & Windows', url: 'apps.html', tag: '/apps' },
    { group: 'Browse', title: 'Now', sub: 'What I am building and shipping right now', url: 'now.html', tag: '/now' },
    { group: 'Browse', title: 'About', sub: 'Joshua Olatunji, principles & 7-day Sentinel pilot', url: 'about.html', tag: '/about' }
  ];

  const dialog = document.getElementById('searchDialog');
  const input = document.getElementById('searchInput');
  const body = document.getElementById('searchBody');
  const openBtn = document.getElementById('searchOpen');

  const render = (q = '') => {
    if (!body) return;
    const t = q.trim().toLowerCase();
    const list = ITEMS.filter(i => !t || `${i.title} ${i.sub} ${i.group} ${i.tag}`.toLowerCase().includes(t));
    if (!list.length) {
      body.innerHTML = `<div style="padding:18px 10px;color:var(--fg-3);font-size:14px;">No results for "${q.replace(/</g, '&lt;')}".</div>`;
      return;
    }
    const groups = [...new Set(list.map(i => i.group))];
    body.innerHTML = groups.map(g => {
      const rows = list.filter(i => i.group === g).map((item, idx) => `
        <a class="search-row${g === groups[0] && idx === 0 ? ' active' : ''}" href="${item.url}">
          <div>
            <div style="font-weight:600;">${item.title}</div>
            <div style="font-size:12.5px;color:var(--fg-3);">${item.sub}</div>
          </div>
          <span class="tiny-tag">${item.tag}</span>
        </a>
      `).join('');
      return `<div class="search-group">${g}</div>${rows}`;
    }).join('');
  };

  const open = () => {
    if (!dialog) return;
    render('');
    if (input) input.value = '';
    dialog.showModal();
    input?.focus();
  };

  openBtn?.addEventListener('click', open);
  input?.addEventListener('input', e => render(e.target.value));
  dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dialog?.open ? dialog.close() : open();
    } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) && !dialog?.open) {
      e.preventDefault();
      open();
    }
  });

  if (location.hash === '#search') open();
})();
