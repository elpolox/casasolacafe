const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initNav(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-nav-panel]');
  if (!header || !toggle || !panel) return;

  const label = toggle.querySelector<HTMLElement>('[data-nav-label]');
  const setOpen = (open: boolean) => {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel || 'Close' : toggle.dataset.openLabel || 'Open');
    if (label) label.textContent = open ? toggle.dataset.closeWord || 'Close' : toggle.dataset.openWord || 'Menu';
    panel.style.top = `${header.offsetHeight}px`;
    document.body.classList.toggle('nav-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  panel.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initScrollSpy(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy]'));
  if (!header || links.length < 2) return;

  const pairs = links.flatMap((link) => {
    const id = link.dataset.spy;
    const section = id ? document.getElementById(id) : null;
    return section ? [{ link, section }] : [];
  });
  // Home has every section. Menu, gallery, and blog pages keep the
  // server-rendered aria-current instead of a one-section spy.
  if (pairs.length < 2) return;
  pairs.sort((a, b) => {
    const pos = a.section.compareDocumentPosition(b.section);
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
    return 0;
  });

  let active = '';
  const apply = (id: string) => {
    if (!id || id === active) return;
    active = id;
    links.forEach((link) => {
      if (link.dataset.spy === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const headerOffset = () => {
    const height = header.offsetHeight;
    document.documentElement.style.setProperty('--spy-offset', `${height}px`);
    return height;
  };

  const choose = () => {
    const line = headerOffset() + 16;
    let chosen = pairs[0].section.id;
    for (const { section } of pairs) {
      if (section.getBoundingClientRect().top <= line) chosen = section.id;
    }
    const doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
      chosen = pairs[pairs.length - 1].section.id;
    }
    apply(chosen);
  };

  let observer = new IntersectionObserver(() => choose(), {
    rootMargin: `-${headerOffset()}px 0px -40% 0px`,
    threshold: [0, 0.25, 0.6, 1],
  });
  const observe = () => {
    observer.disconnect();
    const margin = headerOffset();
    observer = new IntersectionObserver(() => choose(), {
      rootMargin: `-${margin}px 0px -40% 0px`,
      threshold: [0, 0.25, 0.6, 1],
    });
    pairs.forEach(({ section }) => observer.observe(section));
    choose();
  };

  observe();
  let frame = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        choose();
      });
    },
    { passive: true },
  );
  window.addEventListener('hashchange', choose);
  window.addEventListener('resize', observe);
}

function initReveal(): void {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length || reduce) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
  );
  nodes.forEach((node) => io.observe(node));
}

function initParallax(): void {
  if (reduce) return;
  const photo = document.querySelector<HTMLElement>('[data-parallax]');
  if (!photo) return;
  let ticking = false;
  const update = () => {
    const rect = photo.parentElement?.getBoundingClientRect();
    const view = window.innerHeight || 1;
    if (!rect || rect.bottom < 0 || rect.top > view) {
      ticking = false;
      return;
    }
    const progress = (view - rect.top) / (view + rect.height);
    const y = (progress - 0.5) * 28;
    photo.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.06)`;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

function initToday(): void {
  const cells = document.querySelectorAll<HTMLElement>('[data-weekday]');
  if (!cells.length) return;
  let weekday = '';
  try {
    weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mazatlan',
      weekday: 'short',
    }).format(new Date());
  } catch {
    return;
  }
  cells.forEach((cell) => {
    if (cell.dataset.weekday === weekday) cell.classList.add('is-today');
  });
}

function initCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy || '';
      const live = document.querySelector<HTMLElement>('[data-copy-live]');
      try {
        await navigator.clipboard.writeText(value);
        if (live) live.textContent = button.dataset.copied || '';
      } catch {
        if (live) live.textContent = '';
      }
    });
  });
}

function initLightbox(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog) return;
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]'));
  if (!buttons.length) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const count = dialog.querySelector<HTMLElement>('[data-lightbox-count]');
  if (!image || !caption || !count) return;

  const visible = () => buttons.filter((button) => !button.closest('[hidden]'));
  let index = 0;

  const show = (next: number) => {
    const list = visible();
    if (!list.length) return;
    index = (next + list.length) % list.length;
    const button = list[index];
    image.src = button.dataset.full || '';
    image.alt = button.dataset.alt || '';
    const text = button.dataset.caption || '';
    caption.textContent = text;
    caption.hidden = text.length === 0;
    count.textContent = `${index + 1} / ${list.length}`;
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const list = visible();
      show(Math.max(0, list.indexOf(button)));
      if (!dialog.open) dialog.showModal();
    });
  });

  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
  });

  let startX: number | null = null;
  dialog.addEventListener(
    'touchstart',
    (event) => {
      startX = event.changedTouches[0]?.clientX ?? null;
    },
    { passive: true },
  );
  dialog.addEventListener(
    'touchend',
    (event) => {
      if (startX == null) return;
      const dx = (event.changedTouches[0]?.clientX ?? startX) - startX;
      if (dx > 48) show(index - 1);
      if (dx < -48) show(index + 1);
      startX = null;
    },
    { passive: true },
  );
}

function initFilters(): void {
  const bar = document.querySelector<HTMLElement>('[data-filters]');
  if (!bar) return;
  const tiles = Array.from(document.querySelectorAll<HTMLElement>('[data-moods]'));
  bar.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest('button');
    if (!button || !bar.contains(button)) return;
    const mood = button.dataset.mood || 'all';
    bar.querySelectorAll('button').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    tiles.forEach((tile) => {
      const moods = (tile.dataset.moods || '').split(',');
      tile.hidden = mood !== 'all' && !moods.includes(mood);
      if (!tile.hidden) tile.classList.add('is-in');
    });
  });
}

function initPdf(): void {
  const root = document.querySelector<HTMLElement>('[data-pdf]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-pdf-tab]'));
  const frame = root.querySelector('iframe');
  const desktop = window.matchMedia('(min-width: 800px)');

  const activate = (lang: string) => {
    tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.pdfTab === lang)));
    root.querySelectorAll<HTMLElement>('[data-pdf-links]').forEach((block) => {
      block.hidden = block.dataset.pdfLinks !== lang;
    });
    const tab = tabs.find((item) => item.dataset.pdfTab === lang);
    if (frame && desktop.matches && tab?.dataset.src) {
      if (!frame.src.endsWith(tab.dataset.src)) frame.src = tab.dataset.src;
      frame.title = tab.dataset.title || frame.title;
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.dataset.pdfTab || 'es'));
  });
  activate(root.dataset.pdf || 'es');
  desktop.addEventListener('change', () => activate(root.dataset.pdfActive || root.dataset.pdf || 'es'));
  root.dataset.pdfActive = root.dataset.pdf || 'es';
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      root.dataset.pdfActive = tab.dataset.pdfTab || 'es';
    });
  });
}

initNav();
initScrollSpy();
initReveal();
initParallax();
initToday();
initCopy();
initLightbox();
initFilters();
initPdf();
