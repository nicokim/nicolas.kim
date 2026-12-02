// Source: Nicolas's CV (Dec 2026) and his confirmed answers. PRODUCT.md › Evidence on Hand.
import type { T } from './projects';

const t = (en: string, es: string): T => ({ en, es });

export interface Station {
  id: string;
  org: string;
  /** Full name where the short one is not enough (the CV). */
  orgName?: string;
  /** Label on the line map, e.g. "UTN" or "AI Eng". */
  short: string;
  role: T;
  years: string;
  /** ISO dates for <time>. */
  start: string;
  end?: string;
  detail: T;
}

/** The line, oldest station first. Each stretch of the map lasts as long as the role did. */
export const stations: Station[] = [
  {
    id: 'utn',
    short: 'UTN',
    org: 'UTN',
    orgName: 'Universidad Tecnológica Nacional',
    role: t('Information Systems Engineering', 'Ingeniería en Sistemas de Información'),
    years: '2015-2022',
    start: '2015',
    end: '2022',
    detail: t(
      'Information Systems Engineering at the Universidad Tecnológica Nacional, in Buenos Aires: the foundation everything else stands on.',
      'Ingeniería en Sistemas de Información en la Universidad Tecnológica Nacional, en Buenos Aires: el cimiento sobre el que está todo lo demás.',
    ),
  },
  {
    id: 'ibm',
    short: 'IBM',
    org: 'IBM',
    role: t('Cloud Intern', 'Cloud Intern'),
    years: '2019-2020',
    start: '2019-09',
    end: '2020-11',
    detail: t(
      'A cloud internship at IBM in Buenos Aires, while studying at UTN.',
      'Una pasantía de cloud en IBM Buenos Aires, mientras estudiaba en la UTN.',
    ),
  },
  {
    id: 'prodigio-backend',
    short: 'Prodigio',
    org: 'Prodigio',
    role: t('Backend Developer', 'Backend Developer'),
    years: '2020-2023',
    start: '2020-11',
    end: '2023-01',
    detail: t(
      'Remote for a Chilean consultancy: REST APIs in TypeScript and Node.js for PlanVital’s migration from a monolith to microservices.',
      'Remoto para una consultora chilena: APIs REST en TypeScript y Node.js para la migración de PlanVital de un monolito a microservicios.',
    ),
  },
  {
    id: 'prodigio-devops',
    short: 'DevOps',
    org: 'Prodigio',
    role: t('DevOps Engineer', 'DevOps Engineer'),
    years: '2023-2024',
    start: '2023-01',
    end: '2024-09',
    detail: t(
      'Built and ran CI/CD pipelines on Google Cloud, Cloud Run and Cloud Storage, for external clients, banks in Peru among them.',
      'Armé y operé pipelines de CI/CD en Google Cloud, Cloud Run y Cloud Storage, para clientes externos, entre ellos bancos de Perú.',
    ),
  },
  {
    id: 'modo-backend',
    short: 'MODO',
    org: 'MODO',
    role: t('Backend Engineer', 'Backend Engineer'),
    years: '2024-2026',
    start: '2024-10',
    end: '2026-02',
    detail: t(
      'Services in Python and Node.js for post-payment flows and merchant storefronts, Go services on AWS SQS, and an AI promotions search engine on Cohere embeddings with dot-product vector search in Postgres.',
      'Servicios en Python y Node.js para flujos post-pago y vidrieras de comercios, servicios en Go sobre AWS SQS, y un buscador de promociones con IA sobre embeddings de Cohere con búsqueda vectorial por producto punto en Postgres.',
    ),
  },
  {
    id: 'modo-ai',
    short: 'AI Eng',
    org: 'MODO',
    role: t('AI Engineer', 'AI Engineer'),
    years: '2026',
    start: '2026-02',
    end: '2026-09',
    detail: t(
      'Shipped MODO’s first MCP integration, exposed to users as a ChatGPT plugin, and the first legal agents on LangGraph and LangChain, with a human-in-the-loop back-office and the evals to prove them.',
      'Puse en producción la primera integración MCP de MODO, expuesta a los usuarios como plugin de ChatGPT, y los primeros agentes legales sobre LangGraph y LangChain, con un back-office human-in-the-loop y los evals que los prueban.',
    ),
  },
  {
    id: 'modo-fde',
    short: 'FDE',
    org: 'MODO',
    role: t('Forward Deployed Engineer', 'Forward Deployed Engineer'),
    years: '2026-',
    start: '2026-09',
    detail: t(
      'The first FDE at the company. I treat internal teams as customers: discovery with the people who do the work, then the agent, the evals and the rollout, starting with Legal.',
      'El primer FDE de la empresa. Trato a los equipos internos como clientes: discovery con la gente que hace el trabajo, después el agente, los evals y el rollout, empezando por Legal.',
    ),
  },
];

/** The next stop, still being built. */
export const underConstruction = {
  org: 'UNIR',
  role: t('Master’s in Artificial Intelligence', 'Máster en Inteligencia Artificial'),
  status: t('in progress', 'en curso'),
};

export const certifications = [
  'Google Cloud Professional Cloud Developer',
  'DeepLearning.AI · Linear Algebra for Machine Learning and Data Science',
];

/** Skills for the CV, each backed by a role or project above. */
export const skills: { area: T; items: string }[] = [
  {
    area: t('AI and agents', 'IA y agentes'),
    items: 'LangGraph · LangChain · MCP · evals · human-in-the-loop · embeddings',
  },
  { area: t('Backend', 'Backend'), items: 'Python · Node.js · TypeScript · Go · PostgreSQL · REST APIs' },
  {
    area: t('Cloud and delivery', 'Cloud y delivery'),
    items: 'AWS · Google Cloud · Docker · Kubernetes · CI/CD',
  },
  {
    area: t('Systems and inference', 'Sistemas e inferencia'),
    items: 'Rust · PyO3 · CUDA · PyTorch · WebAssembly',
  },
  { area: t('Web', 'Web'), items: 'Astro · React · Hono · Tailwind' },
];

export const languages = t(
  'Spanish (native) · English (professional working)',
  'Español (nativo) · Inglés (profesional)',
);

// Whole years since his first job on the line (IBM, Sept 2019), counted at build time so each deploy keeps it current.
const yearsIn = Math.floor(
  (Date.now() - Date.parse(stations.find((s) => s.id === 'ibm')?.start ?? '')) / (365.25 * 864e5),
);

// Copy follows his LinkedIn summary, shortened where needed.
export const about = {
  // Same length as the line it replaced: in Spanish at 390px one more line pushes LinkedIn off the first screen.
  role: t(
    `${yearsIn} years in software, now MODO's first Forward Deployed Engineer.`,
    `${yearsIn} años en software, hoy el primer Forward Deployed Engineer de MODO.`,
  ),
  statement: t(
    'I take AI agents out of the demo stage and into the daily work of real teams: learning how an area actually operates, finding where automation makes a difference, and building systems people trust enough to use.',
    'Saco a los agentes de IA de la etapa de demo y los llevo al trabajo diario de equipos reales: entender cómo opera de verdad un área, encontrar dónde la automatización hace la diferencia y construir sistemas en los que la gente confíe lo suficiente para usarlos.',
  ),
  noticeTitle: t('The model is rarely the hard part.', 'El modelo casi nunca es la parte difícil.'),
  notice: [
    t(
      'Before this I was an AI Engineer, building agentic pipelines with LangGraph and LangChain that automate document-heavy business processes, with evaluation frameworks to prove they worked, not just that they looked like they did. That taught me where the hard part is: process discovery, measurable quality and adoption.',
      'Antes de esto fui AI Engineer: construí pipelines agénticos con LangGraph y LangChain que automatizan procesos de negocio cargados de documentos, con frameworks de evaluación para probar que funcionaban, no solo que parecían funcionar. Ahí aprendí dónde está lo difícil: el discovery del proceso, la calidad medible y la adopción.',
    ),
    t(
      'My background is backend engineering (Node.js, Python, AWS, Docker, Kubernetes), which is what lets me connect agents to the messy reality of existing systems. Outside my main role I build e-commerce platforms and marketing automation for independent clients.',
      'Vengo del backend (Node.js, Python, AWS, Docker, Kubernetes), y eso es lo que me deja conectar agentes con la realidad desordenada de los sistemas que ya existen. Fuera de mi rol principal construyo plataformas de e-commerce y automatización de marketing para clientes independientes.',
    ),
  ],
  interests: t(
    'Interested in agentic AI in production, evals, and how organizations actually adopt AI.',
    'Me interesan la IA agéntica en producción, los evals y cómo las organizaciones adoptan IA de verdad.',
  ),
  /** The proof under the hero statement: the result, short enough for a phone's first screen. */
  proof: t(
    'Legal agents at MODO: each case went from hours to under five minutes.',
    'Agentes legales en MODO: cada caso pasó de horas a menos de cinco minutos.',
  ),
  /** The result the MODO ad leads with (CV). */
  modoResult: t(
    'Legal agents for court orders and consumer-protection claims: each case went from hours of manual work to under five minutes, and about 80 % of the lawyers use them.',
    'Agentes legales para oficios y reclamos de defensa del consumidor: cada caso pasó de horas de trabajo manual a menos de cinco minutos, y cerca del 80 % de los abogados los usa.',
  ),
};
