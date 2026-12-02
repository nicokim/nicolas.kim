export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const langTag: Record<Locale, string> = { en: 'en', es: 'es-AR' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', es: 'es_AR' };

/** Path of the same page in a locale: '/projects/x' ↔ '/es/projects/x'. */
export const localePath = (locale: Locale, path = '/') => {
  const clean = path === '/' ? '' : path;
  return locale === 'en' ? clean || '/' : `/es${clean}`;
};

export const ui = {
  en: {
    role: 'Forward Deployed Engineer',
    tagline:
      'The first Forward Deployed Engineer at MODO: I take AI agents out of the demo stage and into the daily work of real teams.',
    based: 'Buenos Aires, Argentina',
    line: 'The line, from university to now',
    projects: 'Projects',
    projectsTitle: 'What I build',
    projectsLead:
      'Agents in production at work. On my own time: open-source libraries on PyPI, a BIM app that people and AI agents edit together, a real-time voice agent, and a live store for a shop in Buenos Aires.',
    rustTitle: 'Rust cores for Python',
    inferenceTitle: 'Inference on PyPI',
    inferenceLead:
      'Inference-only packages for TTS and LLM models: trimmed to what inference needs, with upstream bugs fixed and, for ExLlamaV3, custom fused CUDA kernels.',
    careerTitle: 'The line so far',
    now: 'now',
    next: 'next stop',
    earlier: 'Earlier',
    inProgress: 'in progress',
    certifications: 'Certifications',
    languages: 'Languages',
    contact: 'Contact',
    contactTitle: 'Last stop. Let’s talk.',
    contactLead: 'Hiring for an AI, forward deployed or backend role? Write to me on LinkedIn.',
    colophon: 'Nico animated with p5.brush · Built with Astro · Set in Mochiy Pop One and M PLUS Rounded 1c',
    langName: 'Español',
    switchLang: 'Leer en español',
    pause: 'Pause the motion',
    play: 'Resume the motion',
    skip: 'Skip to content',
    privateRepo: 'Source private until the first release',
    cv: 'CV',
    back: 'All projects',
    nextStop: 'Next stop',
    stack: 'Stack',
    links: 'Links',
    cvTitle: 'Nicolas Kim · CV',
    cvDescription:
      'CV of Nicolas Kim: Forward Deployed Engineer at MODO, before that AI Engineer and backend engineer. Experience, education, skills and selected projects.',
    print: 'Print or save as PDF',
    summary: 'Summary',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    selected: 'Selected projects',
    notFoundTitle: 'Nicolas Kim · Page not found',
    notFoundDescription: 'This page does not exist.',
    notFoundHeading: 'Wrong stop.',
    notFoundText: 'This page does not exist, or the line moved. Nico fell asleep waiting for it.',
    notFoundBack: 'Back to the start',
    homeTitle: 'Nicolas Kim · Forward Deployed Engineer',
    homeDescription:
      'Nicolas Kim, the first Forward Deployed Engineer at MODO: AI agents out of the demo stage and into real teams’ daily work. Backend roots; Rust and inference libraries on PyPI.',
  },
  es: {
    role: 'Forward Deployed Engineer',
    tagline:
      'El primer Forward Deployed Engineer de MODO: saco a los agentes de IA de la etapa de demo y los llevo al trabajo diario de equipos reales.',
    based: 'Buenos Aires, Argentina',
    line: 'El recorrido, de la facultad a hoy',
    projects: 'Proyectos',
    projectsTitle: 'Lo que construyo',
    projectsLead:
      'Agentes en producción en el trabajo. En mi tiempo: librerías open source en PyPI, una app BIM que personas y agentes de IA editan juntos, un agente de voz en tiempo real y una tienda en vivo para un comercio de Buenos Aires.',
    rustTitle: 'Núcleos en Rust para Python',
    inferenceTitle: 'Inferencia en PyPI',
    inferenceLead:
      'Paquetes solo de inferencia para modelos de TTS y LLM: recortados a lo que la inferencia necesita, con bugs de upstream arreglados y, para ExLlamaV3, kernels CUDA fusionados propios.',
    careerTitle: 'El recorrido hasta acá',
    now: 'hoy',
    next: 'próxima parada',
    earlier: 'Antes',
    inProgress: 'en curso',
    certifications: 'Certificaciones',
    languages: 'Idiomas',
    contact: 'Contacto',
    contactTitle: 'Última parada. Hablemos.',
    contactLead: '¿Buscás a alguien para un rol de IA, forward deployed o backend? Escribime por LinkedIn.',
    colophon: 'Nico animado con p5.brush · Hecho con Astro · Tipografías Mochiy Pop One y M PLUS Rounded 1c',
    langName: 'English',
    switchLang: 'Read in English',
    pause: 'Pausar el movimiento',
    play: 'Reanudar el movimiento',
    skip: 'Saltar al contenido',
    privateRepo: 'Código privado hasta la primera versión',
    cv: 'CV',
    back: 'Todos los proyectos',
    nextStop: 'Próxima parada',
    stack: 'Stack',
    links: 'Links',
    cvTitle: 'Nicolas Kim · CV',
    cvDescription:
      'CV de Nicolas Kim: Forward Deployed Engineer en MODO, antes AI Engineer y backend engineer. Experiencia, formación, skills y proyectos destacados.',
    print: 'Imprimir o guardar como PDF',
    summary: 'Resumen',
    experience: 'Experiencia',
    education: 'Formación',
    skills: 'Skills',
    selected: 'Proyectos destacados',
    notFoundTitle: 'Nicolas Kim · Página no encontrada',
    notFoundDescription: 'Esta página no existe.',
    notFoundHeading: 'Parada equivocada.',
    notFoundText: 'Esta página no existe, o la línea cambió de recorrido. Nico se quedó dormido esperándola.',
    notFoundBack: 'Volver al inicio',
    homeTitle: 'Nicolas Kim · Forward Deployed Engineer',
    homeDescription:
      'Nicolas Kim, el primer Forward Deployed Engineer de MODO: agentes de IA fuera de la demo y dentro del trabajo diario de equipos reales. Base en backend; Rust e inferencia en PyPI.',
  },
} satisfies Record<Locale, Record<string, string>>;

export const links = {
  linkedin: 'https://www.linkedin.com/in/nico-kim/',
  github: 'https://github.com/nicokim',
};
