export function initRide() {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moving = () => !reduce && !('still' in root.dataset);
  const stills = new Map<HTMLImageElement, string>();
  for (const img of document.querySelectorAll<HTMLImageElement>('img[data-loop]')) stills.set(img, img.src);
  const near = new Set<HTMLImageElement>();
  const play = (img: HTMLImageElement) => {
    const loop = new Image();
    loop.src = img.dataset.loop ?? '';
    loop.decode().then(
      () => {
        if (moving()) img.src = loop.src;
      },
      () => {},
    );
  };

  if (!reduce) {
    const start = () => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const img = e.target as HTMLImageElement;
            io.unobserve(img);
            near.add(img);
            if (moving()) play(img);
          }
        },
        { rootMargin: '300px 0px' },
      );
      for (const img of stills.keys()) io.observe(img);
    };
    if (document.readyState === 'complete') start();
    else addEventListener('load', start, { once: true });

    const button = document.querySelector<HTMLButtonElement>('button.still');
    if (button) {
      const label = () => {
        const text = (moving() ? button.dataset.pause : button.dataset.play) ?? '';
        button.setAttribute('aria-label', text);
        button.title = text;
      };
      label();
      button.hidden = false;
      button.addEventListener('click', () => {
        root.toggleAttribute('data-still');
        try {
          if (moving()) localStorage.removeItem('still');
          else localStorage.setItem('still', '1');
        } catch {}
        label();
        for (const img of near) {
          if (moving()) play(img);
          else img.src = stills.get(img) ?? img.src;
        }
      });
    }
  }

  const switchLang = document.querySelector<HTMLAnchorElement>('.site-nav a[hreflang]');
  switchLang?.addEventListener('click', () => {
    const at = [...document.querySelectorAll<HTMLElement>('main section[id], [data-stop], #contact')]
      .filter((e) => e.checkVisibility() && e.getBoundingClientRect().top <= innerHeight * 0.45)
      .pop();
    if (at) switchLang.hash = at.id;
  });

  const map = document.querySelector('[data-map]');
  const stations = [...document.querySelectorAll<SVGAElement>('[data-station]')];
  const nowStation = stations.find((a) => a.querySelector('.now')) ?? stations[0];
  let entry = nowStation;
  const phone = matchMedia('(max-width: 48rem)');
  const rove = () => {
    for (const a of stations) {
      if (phone.matches || a !== entry) a.setAttribute('tabindex', '-1');
      else a.removeAttribute('tabindex');
    }
  };
  rove();
  phone.addEventListener('change', rove);
  map?.addEventListener('keydown', (e) => {
    const i = stations.indexOf(e.target as SVGAElement);
    const to = (
      { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: stations.length - 1 } as Record<string, number>
    )[(e as KeyboardEvent).key];
    const a = i < 0 || to === undefined ? undefined : stations[to];
    if (!a) return;
    e.preventDefault();
    entry = a;
    rove();
    a.focus();
  });

  const marker = document.querySelector<SVGGElement>('[data-marker]');
  const stops = [...document.querySelectorAll<HTMLElement>('[data-stop]')];
  if (!marker || !stops.length) return;
  const home = Number(marker.dataset.home);
  const here = document.querySelector<HTMLElement>('[data-map-here]');
  const parked = here?.textContent ?? '';
  const links = new Map(stations.map((a) => [a.dataset.station ?? '', a]));

  const crossed = new Set<HTMLElement>();
  const ride = () => {
    const at = stops.filter((s) => crossed.has(s)).pop();
    const id = at?.dataset.stop;
    const a = id ? links.get(id) : undefined;
    marker.style.transform = `translateX(${(a ? Number(a.dataset.x) : home) - home}px)`;
    if (here) here.textContent = at?.dataset.here ?? a?.dataset.here ?? parked;
    for (const [key, link] of links) {
      if (key === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (!map?.contains(document.activeElement)) {
      entry = a ?? nowStation;
      rove();
    }
  };
  const passed = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) crossed.add(e.target as HTMLElement);
        else crossed.delete(e.target as HTMLElement);
      }
      ride();
    },
    { rootMargin: '100000px 0px -55% 0px' },
  );
  for (const s of stops) passed.observe(s);
}
