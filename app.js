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
    { group: 'Featured Apps', title: 'Hotpath', sub: 'Run agent workflows daily for $0, repair on drift & prune MCP bloat', url: 'https://hotpath.etentlabs.com', tag: 'Free · MIT' },
    { group: 'Featured Apps', title: 'Sentinel', sub: 'Deterministic PR gate & MCP guardrails', url: 'https://sentinel.etentlabs.com', tag: 'Pilot' },
    { group: 'Featured Apps', title: 'Voice Paraphraser', sub: 'Explain any draft out loud, offline', url: 'https://voice.etentlabs.com', tag: 'Free / $29' },
    { group: 'Featured Apps', title: 'Sprout Studio', sub: 'Calm reading, maths & writing for ages 4–10', url: 'https://sprout.etentlabs.com', tag: 'Free' },
    { group: 'Community', title: 'Django Africa', sub: '939+ Python, infra & AI builders on WhatsApp', url: 'https://djangoafrica.etentlabs.com/', tag: 'Community' },
    { group: 'Research & Portfolio', title: 'The Yield Stack', sub: 'Macro-fintech monographs on capital plumbing & settlement rails', url: 'https://yieldstack.etentlabs.com/', tag: 'Research' },
    { group: 'Research & Portfolio', title: 'Joshua Olatunji (@okayjosh)', sub: 'Distributed systems portfolio, engineering playbooks & scripts', url: 'https://okayjosh.github.io/', tag: 'Portfolio' },
    { group: 'Guides', title: 'Inspect Claude Code & Antigravity token spend', sub: 'GravPulse and local jq queries', url: 'guides.html#tokens', tag: 'Guide' },
    { group: 'Guides', title: 'Capture an agent workflow once & run it daily for $0', sub: 'Hotpath capture, schedule, repair & MCP pruning', url: 'guides.html#hotpath', tag: 'Guide' },
    { group: 'Guides', title: 'Stop coding agents from leaking keys in PRs', sub: 'Sentinel and GitHub Actions', url: 'guides.html#pr-gate', tag: 'Guide' },
    { group: 'Guides', title: 'Rehearse a draft without sounding like AI prose', sub: 'Voice Paraphraser and cue cards', url: 'guides.html#voice', tag: 'Guide' },
    { group: 'Guides', title: 'Build a 10-minute phonics & Singapore Math habit', sub: 'Sprout Studio and paper ten-frames', url: 'guides.html#sprout', tag: 'Guide' },
    { group: 'Browse', title: 'All Apps', sub: '5 local-first tools for macOS, Linux & Windows', url: 'apps.html', tag: '/apps' },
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

  // Floating Pulsing App Overlay on Landing Page (Zero added page height)
  const overlay = document.getElementById('pulseOverlay');
  const fab = document.getElementById('pulseFab');
  const fabBtn = document.getElementById('pulseFabBtn');
  const floatCardsHost = document.getElementById('pulseFloatCards');
  const depthIconsHost = document.getElementById('pulseDepthIcons');
  const zoomCardHost = document.getElementById('pulseZoomCard');
  const zoomDockHost = document.getElementById('pulseZoomDock');

  if (overlay && fab && fabBtn && floatCardsHost && zoomCardHost && zoomDockHost) {
    const PRODUCTS = [
      {
        name: 'GravPulse',
        domain: 'gravpulse.etentlabs.com',
        url: 'https://gravpulse.etentlabs.com',
        icon: 'assets/icon-gravpulse.png',
        short: 'See where your AI coding tokens go',
        desc: 'Free MIT-licensed desktop app that reads local Antigravity, Claude Code, Codex CLI, and Grok Build logs read-only to track token spend and prompt cache hit rates per repo.',
        tags: ['Free', 'MIT', 'Desktop']
      },
      {
        name: 'Hotpath',
        domain: 'hotpath.etentlabs.com',
        url: 'https://hotpath.etentlabs.com',
        icon: 'assets/icon-hotpath.png',
        short: 'Run agent workflows daily for $0 & 0 tokens',
        desc: 'Your agent figures out a workflow once; Hotpath captures it into a tested local job, runs and schedules it every day after for $0 and 0 tokens with no daemon, escalates to your agent only on drift, and prunes dead MCP/skill weight.',
        tags: ['Free CLI', 'Zero-Token', 'MIT']
      },
      {
        name: 'Sentinel',
        domain: 'sentinel.etentlabs.com',
        url: 'https://sentinel.etentlabs.com',
        icon: 'assets/icon-sentinel.png',
        short: 'Deterministic PR gate for coding agents',
        desc: 'Deterministic PR review gate and MCP guardrails for coding agents. Enforce repo invariants and stop leaked keys before merge with a 7-day self-hosted pilot.',
        tags: ['Self-Host', '7-Day Pilot', 'MCP']
      },
      {
        name: 'Voice Paraphraser',
        domain: 'voice.etentlabs.com',
        url: 'https://voice.etentlabs.com',
        icon: 'assets/icon-voice.png',
        short: 'Explain any draft in your own words',
        desc: 'Offline desktop studio with Cloze Recall fade-out, local Whisper transcription, Q&A defense mode, and clean .docx export so every draft sounds unmistakably like you.',
        tags: ['Free', '$29 Pro', 'Offline']
      },
      {
        name: 'Sprout Studio',
        domain: 'sprout.etentlabs.com',
        url: 'https://sprout.etentlabs.com',
        icon: 'assets/icon-sprout.png',
        short: 'Calm reading, maths & writing for kids',
        desc: 'Free, 100% offline Montessori-inspired reading, Singapore Math, handwriting, and Olympiad reasoning desktop studio crafted for ages 4–10.',
        tags: ['Free Forever', 'Ages 4–10', 'Offline']
      },
      {
        name: 'The Yield Stack',
        domain: 'yieldstack.etentlabs.com',
        url: 'https://yieldstack.etentlabs.com/',
        icon: 'assets/icon-yieldstack.png',
        short: 'Macro-fintech monographs on capital rails',
        desc: 'Institutional-grade macro-fintech research monographs on capital plumbing, sovereign settlement rails, and programmable treasury infrastructure.',
        tags: ['Free', 'Research', 'Fintech Rails']
      },
      {
        name: '@okayjosh',
        domain: 'okayjosh.github.io',
        url: 'https://okayjosh.github.io/',
        icon: 'assets/icon-okayjosh.png',
        short: 'Distributed systems playbooks & scripts',
        desc: 'Distributed systems, fintech rails, and ML alignment portfolio featuring engineering playbooks, ADR templates, changelogs, and open-source scripts.',
        tags: ['Portfolio', 'Playbooks', 'Changelogs']
      },
      {
        name: 'Django Africa',
        domain: 'djangoafrica.etentlabs.com',
        url: 'https://djangoafrica.etentlabs.com/',
        icon: 'assets/icon-django-africa.png',
        short: '939+ Python, infra & AI builders',
        desc: 'Pan-African and diaspora WhatsApp community of 939+ engineers and founders shipping production Django, infra, and AI-agent systems with honest on-the-ground feedback.',
        tags: ['Community', 'WhatsApp', 'Free'],
        ctaLabel: 'Open Django Africa →'
      }
    ];

    let state = 'idle'; // 'idle' | 'float' | 'zoom'
    let activeIdx = 0;
    let wheelLockUntil = 0;

    // Render floating constellation cards once
    floatCardsHost.innerHTML = PRODUCTS.map((p, idx) => {
      const ext = p.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
      return `
      <a class="pulse-float-card${idx === 0 ? ' is-active' : ''}" data-slot="${idx}" data-idx="${idx}" href="${p.url}"${ext}>
        <div class="pulse-card-sq"><img src="${p.icon}" alt="${p.name} icon" /></div>
        <div class="pulse-card-info">
          <h3>${p.name}${idx === 0 ? ' <span class="pulse-hint-dot" aria-hidden="true"></span>' : ''}</h3>
          <p>${p.short}</p>
          <div class="tiny-tags">${p.tags.map(t => `<span class="tiny-tag">${t}</span>`).join('')}</div>
        </div>
      </a>
    `;
    }).join('');

    const renderZoom = (idx) => {
      activeIdx = (idx + PRODUCTS.length) % PRODUCTS.length;
      const p = PRODUCTS[activeIdx];

      zoomCardHost.style.animation = 'none';
      void zoomCardHost.offsetWidth;
      zoomCardHost.style.animation = '';

      const ext = p.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
      zoomCardHost.innerHTML = `
        <div class="pzc-top">
          <div class="pzc-brand">
            <div class="pzc-sq"><img src="${p.icon}" alt="${p.name} icon" /></div>
            <div>
              <h2 class="pzc-title">${p.name}</h2>
              <div class="pzc-domain">${p.domain}</div>
            </div>
          </div>
        </div>
        <p class="pzc-desc">${p.desc}</p>
        <div class="pzc-foot">
          <div class="tiny-tags">${p.tags.map(t => `<span class="tiny-tag">${t}</span>`).join('')}</div>
          <a class="pzc-cta" href="${p.url}"${ext}>${p.ctaLabel || `Open ${p.name} →`}</a>
        </div>
      `;

      const others = PRODUCTS.filter((_, i) => i !== activeIdx);
      depthIconsHost.innerHTML = others.map((o, i) => `
        <div class="pulse-depth-sq" data-depth="${i}"><img src="${o.icon}" alt="" /></div>
      `).join('');

      zoomDockHost.innerHTML = PRODUCTS.map((item, i) => `
        <button type="button" class="pulse-dock-btn${i === activeIdx ? ' is-active' : ''}" data-dock-idx="${i}" role="tab" aria-selected="${i === activeIdx}" aria-label="${item.name}">
          <img src="${item.icon}" alt="${item.name}" />
        </button>
      `).join('');

      zoomDockHost.querySelectorAll('[data-dock-idx]').forEach(btn => {
        btn.addEventListener('click', () => renderZoom(Number(btn.getAttribute('data-dock-idx'))));
      });
    };

    const setState = (next) => {
      if (state === next) return;
      state = next;
      overlay.setAttribute('data-state', state);
      overlay.setAttribute('aria-hidden', String(state === 'idle'));
      overlay.inert = state === 'idle';
      fab.setAttribute('data-state', state);
      fabBtn.setAttribute('aria-expanded', String(state !== 'idle'));
      document.body.classList.toggle('pulse-state-float', state === 'float');
      document.body.classList.toggle('pulse-state-zoom', state === 'zoom');
      if (state === 'zoom') renderZoom(activeIdx);
    };

    // Hover over pulsing launcher blooms the floating overlay (pointer devices only)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    fabBtn.addEventListener('mouseenter', () => {
      if (canHover.matches && state === 'idle') setState('float');
    });

    // Click toggles idle -> float -> idle
    fabBtn.addEventListener('click', () => {
      setState(state === 'idle' ? 'float' : 'idle');
    });

    // Hovering a floating card pauses orbit and updates active focus
    let orbitAngle = -Math.PI * 0.78;
    let orbitPaused = false;
    let lastTick = performance.now();
    const floatCardEls = Array.from(floatCardsHost.querySelectorAll('.pulse-float-card'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    floatCardEls.forEach(card => {
      card.addEventListener('mouseenter', () => {
        orbitPaused = true;
        activeIdx = Number(card.getAttribute('data-idx'));
        floatCardEls.forEach(c => c.classList.toggle('is-active', c === card));
      });
      card.addEventListener('mouseleave', () => {
        orbitPaused = false;
      });
    });

    const layoutOrbit = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw <= 1020) {
        floatCardEls.forEach(card => { card.style.transform = ''; });
        return;
      }
      const cx = vw * 0.5;
      const cy = vh * 0.51;
      const cardW = 288;
      const cardH = 122;
      const rx = Math.min(vw * 0.375, Math.max(360, cx - cardW * 0.5 - 28));
      const ry = Math.min(vh * 0.34, Math.max(230, cy - cardH * 0.5 - 78));

      floatCardEls.forEach((card, i) => {
        const theta = orbitAngle + (i / floatCardEls.length) * Math.PI * 2;
        const x = cx + Math.cos(theta) * rx - cardW * 0.5;
        const y = cy + Math.sin(theta) * ry - cardH * 0.5;
        const depthScale = 0.965 + 0.05 * ((Math.sin(theta) + 1) * 0.5);
        const isHovered = orbitPaused && i === activeIdx;
        const scale = isHovered ? 1.05 : depthScale;
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      });
    };

    const tickOrbit = (now) => {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;
      if (state === 'float' && !orbitPaused && !prefersReduced && window.innerWidth > 1020) {
        orbitAngle += dt * 0.16; // calm self-rotation (~39s per full orbit)
        layoutOrbit();
      }
      requestAnimationFrame(tickOrbit);
    };

    window.addEventListener('resize', layoutOrbit);
    layoutOrbit();
    requestAnimationFrame(tickOrbit);

    // Scroll over the pulsing orb or scroll away from the floating overlay -> Zoom-In Lens cycling all 7 products
    const handleWheel = (e) => {
      if (dialog?.open) return;
      const now = Date.now();
      if (state === 'idle') {
        // If wheeling directly over the pulsing orb, open float
        if (fab.contains(e.target)) {
          e.preventDefault();
          wheelLockUntil = now + 260;
          setState('float');
        }
        return;
      }
      e.preventDefault();
      if (now < wheelLockUntil) return;
      if (Math.abs(e.deltaY) < 12) return;
      wheelLockUntil = now + 280;

      if (state === 'float') {
        if (e.deltaY > 0) {
          setState('zoom');
        } else {
          setState('idle');
        }
      } else if (state === 'zoom') {
        if (e.deltaY > 0) {
          renderZoom(activeIdx + 1);
        } else if (activeIdx === 0) {
          setState('float');
        } else {
          renderZoom(activeIdx - 1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    // Close triggers
    overlay.querySelectorAll('[data-pulse-close]').forEach(el => {
      el.addEventListener('click', () => setState('idle'));
    });

    // Keyboard navigation when overlay is active
    document.addEventListener('keydown', (e) => {
      if (state === 'idle' || dialog?.open) return;
      if (e.key === 'Escape') {
        setState(state === 'zoom' ? 'float' : 'idle');
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (state === 'float') setState('zoom');
        else renderZoom(activeIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (state === 'zoom') {
          if (activeIdx === 0) setState('float');
          else renderZoom(activeIdx - 1);
        }
      }
    });

    renderZoom(0);
    // Start directly in the floating 7-app constellation on desktop
    if (window.innerWidth > 1020) {
      setState('float');
    }
  }
})();
