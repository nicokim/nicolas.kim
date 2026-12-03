<p align="center">
  <img
    src="public/nico/phones.svg#play"
    width="240"
    alt="Nico, the chibi version of Nicolas, listening to music on big headphones"
  >
</p>

<h1 align="center">nicolas.kim</h1>

<p align="center">
  The portfolio of Nicolas Kim, Forward Deployed Engineer.<br>
  One last train at dusk, in English and Spanish.
</p>

<p align="center">
  <a href="https://nicolas.kim"><b>nicolas.kim</b></a> ·
  <a href="https://nicolas.kim/es">en español</a> ·
  <a href="https://www.linkedin.com/in/nico-kim/">LinkedIn</a>
</p>

## The ride

A career drawn as a train line. Every job is a station, newest first. The line map in the header runs the same way, newest on the left, and its marker rides to the station you are reading. Projects hang like carriage ads, the CV fits on one page, and if you get off at the wrong stop, Nico is asleep at his desk.

Nico is six SVGs traced from his original character sheets, about 64 KB gzipped for all of them. Each file is a still drawing. Loaded as `pose.svg#play`, its own CSS makes it move: a sway, a breath, a wave. On the site an SVG turbulence filter makes the ink boil. The pause button in the header and `prefers-reduced-motion` stop both.

## Built with

- **Astro 7**, fully static: one HTML file per page, no UI framework, a little TypeScript for the line map and the motion.
- **Two languages, one per page**: English at `/`, Spanish at `/es`, 404 included.
- **A strict Content Security Policy** with hashed inline scripts, plus security headers in `vercel.json`.
- **Cross-document view transitions**, so the header stays put from page to page.
- **Mochiy Pop One** and **M PLUS Rounded 1c**, self-hosted and subset to Latin.
- **JSON-LD** for the person and the projects, a sitemap and `llms.txt`.
- **Share cards** rendered with Playwright from `scripts/og.html`.

## Run it

Node 26 (see `.nvmrc`).

```sh
npm ci
npm run dev      # http://localhost:4321
npm run lint     # Biome
npm run check    # astro check, strictest TypeScript
npm test         # builds, then runs the Playwright suite
npm run og       # after a build: re-renders the share cards and the touch icon
```

CI runs Biome, `astro check` and the Playwright suite on every push. The suite checks every page with axe, keeps each page in one language, makes sure no email or phone number ever ships, and covers the motion, the keyboard path through the line map and the page without JavaScript.

## Layout

```
src/
  data/          career stations and projects, both languages side by side
  components/    Home, LineMap, Nico, ProjectPage, CvPage, NotFound…
  layouts/       Base: header, line map, footer, ink filters
  pages/         routes; /es mirrors /
  scripts/       ride.ts (line map and motion), still.ts (remembered pause)
public/nico/     the six Nicos
scripts/         share card renderer
tests/           Playwright suite
```
