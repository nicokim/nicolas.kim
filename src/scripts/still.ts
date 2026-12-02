// Runs inline in <head> (Base.astro), before first paint, so a visitor who paused the motion never sees one boiling
// frame on the next page. Astro's CSP does not hash inline scripts, so astro.config.mjs hashes this exact string.
export const restoreStill =
  "try{localStorage.getItem('still')&&(document.documentElement.dataset.still='')}catch{}";
