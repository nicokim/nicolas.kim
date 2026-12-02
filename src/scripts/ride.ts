// The ride: Nico's loops start once they near the viewport, and the line map's marker travels to the station whose
// stop is in view. Without JS the page keeps its still drawings and a marker parked at "now".
export function initRide() {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The OS asks for stillness, or the visitor does with the header button (head script in Base.astro restores it).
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
    // Wait for load so the hero still (the LCP image) and the fonts never compete with the loops.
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

  // Beside the line, Nico rides down with you and parks pointing at the ticket of the stop that is now:
  // his sticky column ends where that ticket ends, however tall the stops after it wrap.
  const side = document.querySelector<HTMLElement>('.line-side');
  const ticket = document.querySelector<HTMLElement>('.stop.now .ticket');
  const grid = side?.parentElement;
  if (side && ticket && grid) {
    new ResizeObserver(() => {
      const park = grid.getBoundingClientRect().bottom - ticket.getBoundingClientRect().bottom;
      grid.style.setProperty('--park', `${Math.round(park)}px`);
    }).observe(grid);
  }

  // On a phone the map is a progress strip with no labels: its stations take no taps (LineMap.astro), so no Tab either.
  const phone = matchMedia('(max-width: 48rem)');
  const strip = () => {
    for (const a of document.querySelectorAll('[data-station]')) {
      if (phone.matches) a.setAttribute('tabindex', '-1');
      else a.removeAttribute('tabindex');
    }
  };
  strip();
  phone.addEventListener('change', strip);

  const marker = document.querySelector<SVGGElement>('[data-marker]');
  const stops = document.querySelectorAll<HTMLElement>('[data-stop]');
  if (!marker || !stops.length) return;
  const home = Number(marker.dataset.home);
  const here = document.querySelector<HTMLElement>('[data-map-here]');
  const parked = here?.textContent ?? '';
  const links = new Map<string, SVGAElement>();
  for (const a of document.querySelectorAll<SVGAElement>('[data-station]'))
    links.set(a.dataset.station ?? '', a);

  const last = stops.item(stops.length - 1);
  const visible = new Set<string>();
  let past = false;
  const ride = () => {
    // The last stop in view wins, so the marker moves forward as you read down the line.
    // Once the line is behind you it stays on its last stop rather than riding back to "now".
    const id =
      [...stops]
        .map((s) => s.dataset.stop ?? '')
        .filter((s) => visible.has(s))
        .pop() ?? (past ? last.dataset.stop : undefined);
    const a = id ? links.get(id) : undefined;
    marker.style.transform = `translateX(${(a ? Number(a.dataset.x) : home) - home}px)`;
    if (here) here.textContent = a?.querySelector('text')?.textContent ?? parked;
    for (const [key, link] of links) {
      if (key === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).dataset.stop ?? '';
        if (e.isIntersecting) visible.add(id);
        else visible.delete(id);
      }
      ride();
    },
    { rootMargin: '-40% 0px -45% 0px' },
  );
  for (const s of stops) io.observe(s);
  // Past the line = its last stop is above the middle of the screen, however far up, so a jump (a nav link, End) counts too.
  new IntersectionObserver(
    (entries) => {
      past = entries.at(-1)?.isIntersecting ?? past;
      ride();
    },
    { rootMargin: '100000px 0px -50% 0px' },
  ).observe(last);
}
