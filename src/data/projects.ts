// Every fact here comes from the project's own README, PyPI or live site (PRODUCT.md, Evidence on Hand).
// Never add metrics, users or claims that are not in those sources.
import type { Locale } from '../i18n';

export type T = Record<Locale, string>;

export type LineId = 'agents' | 'rust' | 'voice' | 'inference' | 'web';

export interface Project {
  slug: string;
  name: string;
  /** Ink drawing on its poster. */
  doodle: 'legal' | 'building' | 'bag' | 'gear' | 'chip' | 'mic';
  /** Poster fill from Nico's clothes; tee when unset. */
  tone?: 'navy' | 'skin' | 'denim';
  lines: LineId[];
  kind: T;
  summary: T;
  facts: { label: T; value: string }[];
  sections: { heading: T; text: T }[];
  stack: string[];
  links: { label: string; href: string }[];
  /** schema.org type for JSON-LD */
  schema: 'SoftwareSourceCode' | 'SoftwareApplication' | 'WebSite' | 'Occupation';
  repo?: string;
}

const t = (en: string, es: string): T => ({ en, es });

export const projects: Project[] = [
  {
    slug: 'modo',
    doodle: 'legal',
    tone: 'navy',
    name: 'MODO',
    lines: ['agents'],
    schema: 'Occupation',
    kind: t('Forward Deployed Engineer · current role', 'Forward Deployed Engineer · rol actual'),
    summary: t(
      'The first Forward Deployed Engineer at MODO: I ship AI agents from zero to production with the teams that use them, from discovery to evals and rollout.',
      'El primer Forward Deployed Engineer de MODO: llevo agentes de IA de cero a producción con los equipos que los usan, desde el discovery hasta los evals y el rollout.',
    ),
    facts: [
      { label: t('Role', 'Rol'), value: 'Forward Deployed Engineer' },
      { label: t('At MODO since', 'En MODO desde'), value: '2024' },
      { label: t('Per legal case, from hours to', 'Por caso legal, de horas a'), value: '< 5 min' },
      { label: t('Lawyers using it', 'Abogados que lo usan'), value: '~80 %' },
    ],
    sections: [
      {
        heading: t('Internal teams as customers', 'Los equipos internos como clientes'),
        text: t(
          'I treat internal teams as customers, from stakeholder discovery to an agent running in production. In Legal I shipped agents for court orders and consumer-protection claims that cut each case from hours of manual work to under five minutes, and drove adoption to about 80 % of the lawyers. I own the full cycle: discovery, architecture, evals, rollout and observability.',
          'Trato a los equipos internos como clientes, desde el discovery con stakeholders hasta un agente corriendo en producción. En Legal puse en producción agentes para oficios judiciales y reclamos de defensa del consumidor que bajaron cada caso de horas de trabajo manual a menos de cinco minutos, y llevé la adopción a cerca del 80 % de los abogados. Me ocupo del ciclo completo: discovery, arquitectura, evals, rollout y observabilidad.',
        ),
      },
      {
        heading: t('The agents', 'Los agentes'),
        text: t(
          'Document-heavy legal processes run on LangGraph and LangChain: a deterministic workflow for court orders and a hybrid deep-agent architecture for contracts. The legal team manages the workflow and reviews every output from a back-office I built, and evaluation frameworks prove the agents work before and after each release.',
          'Los procesos legales cargados de documentos corren sobre LangGraph y LangChain: un workflow determinístico para oficios y una arquitectura híbrida de deep agents para contratos. El equipo legal gestiona el workflow y revisa cada salida desde un back-office que construí, y frameworks de evaluación prueban que los agentes funcionan antes y después de cada release.',
        ),
      },
      {
        heading: t('Before: AI and backend engineer', 'Antes: AI y backend engineer'),
        text: t(
          'As AI Engineer I shipped MODO’s first MCP integration, exposed to users as a ChatGPT plugin. As Backend Engineer I built services for post-payment flows and merchant storefronts, an AI promotions search engine on Cohere embeddings with dot-product vector search in Postgres, and contributed to Go services consuming AWS SQS.',
          'Como AI Engineer puse en producción la primera integración MCP de MODO, expuesta a los usuarios como plugin de ChatGPT. Como Backend Engineer construí servicios para flujos post-pago y vidrieras de comercios, un buscador de promociones con IA sobre embeddings de Cohere con búsqueda vectorial por producto punto en Postgres, y contribuí a servicios en Go que consumen colas de AWS SQS.',
        ),
      },
    ],
    stack: ['LangGraph', 'LangChain', 'MCP', 'Python', 'Node.js', 'Go', 'PostgreSQL', 'Cohere', 'AWS SQS'],
    links: [{ label: 'modo.com.ar', href: 'https://modo.com.ar' }],
  },
  {
    slug: 'bimova',
    doodle: 'building',
    name: 'Bimova',
    lines: ['rust', 'agents', 'web'],
    schema: 'SoftwareApplication',
    kind: t('Rust · BIM authoring app · MCP server', 'Rust · app de autoría BIM · servidor MCP'),
    summary: t(
      'An open-source BIM authoring application in Rust, on the desktop and in the browser, with an MCP server through which AI agents build and edit the same model as the architect.',
      'Una aplicación open source de autoría BIM en Rust, en el escritorio y en el navegador, con un servidor MCP por el que agentes de IA construyen y editan el mismo modelo que el arquitecto.',
    ),
    facts: [
      { label: t('Language', 'Lenguaje'), value: 'Rust' },
      { label: t('Status', 'Estado'), value: 'pre-0.1' },
      { label: t('Targets', 'Plataformas'), value: 'Linux · Windows · macOS · Web' },
      { label: t('License', 'Licencia'), value: 'MPL-2.0' },
    ],
    sections: [
      {
        heading: t('What it does', 'Qué hace'),
        text: t(
          'Bimova models buildings: levels, layered walls with joins, doors, windows and floors, in plan and in 3D. It has plans, sections and elevations with crops and a 3D section box, sheets with title blocks and PDF, PNG and SVG out, and a live model checker whose problems show in plan with previewed fixes.',
          'Bimova modela edificios: niveles, muros por capas con uniones, puertas, ventanas y losas, en planta y en 3D. Tiene plantas, cortes y vistas con recortes y caja de sección 3D, láminas con rótulo y salida PDF, PNG y SVG, y un verificador de modelo en vivo cuyos problemas se ven en planta con arreglos previsualizados.',
        ),
      },
      {
        heading: t('One model for people and agents', 'Un modelo para personas y agentes'),
        text: t(
          'Every edit is one undoable operation through a single API, the same for the UI and for agents. The MCP server exposes that API over stdio, so an agent can draw walls, check the model and export IFC with the same undo history as a person.',
          'Cada edición es una operación deshacible a través de una sola API, la misma para la UI y para los agentes. El servidor MCP expone esa API por stdio, así un agente puede dibujar muros, verificar el modelo y exportar IFC con el mismo historial de deshacer que una persona.',
        ),
      },
      {
        heading: t('Open files, validated', 'Archivos abiertos, validados'),
        text: t(
          'Projects save to the open .obim format and export to IFC4 and IFC 2x3, validated with IfcOpenShell in CI. One Rust core runs natively and as WebAssembly in the browser, with a benchmark gate that keeps regeneration after moving a wall under 50 ms.',
          'Los proyectos se guardan en el formato abierto .obim y se exportan a IFC4 e IFC 2x3, validados con IfcOpenShell en CI. Un solo núcleo en Rust corre nativo y como WebAssembly en el navegador, con un benchmark que mantiene la regeneración al mover un muro por debajo de 50 ms.',
        ),
      },
    ],
    stack: ['Rust', 'WebAssembly', 'Trunk', 'IFC4', 'IfcOpenShell', 'MCP', 'cargo-nextest'],
    links: [],
  },
  {
    slug: 'bostie',
    doodle: 'gear',
    tone: 'denim',
    name: 'bostie',
    lines: ['rust', 'voice'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/bostie',
    kind: t('Python library · Rust core', 'Librería Python · núcleo Rust'),
    summary: t(
      'A Discord library for Python with a Rust core, built around reliable voice: DAVE end-to-end encryption, voice receive and recording.',
      'Una librería de Discord para Python con núcleo en Rust, pensada para voz confiable: cifrado de extremo a extremo DAVE, recepción de voz y grabación.',
    ),
    facts: [
      { label: t('Languages', 'Lenguajes'), value: 'Rust · Python' },
      { label: t('PyPI', 'PyPI'), value: '0.3.3' },
      { label: t('Python', 'Python'), value: '≥ 3.12' },
      { label: t('License', 'Licencia'), value: 'MIT / Apache-2.0' },
    ],
    sections: [
      {
        heading: t('Voice outside the GIL', 'Voz fuera del GIL'),
        text: t(
          'The voice engine runs on Rust threads: the 20 ms clock, decoding, mixing, Opus, encryption and DAVE, the end-to-end encryption Discord has required since March 2026. It plays files, URLs and HLS streams, receives each speaker on their own, and records calls.',
          'El motor de voz corre en threads de Rust: el reloj de 20 ms, decodificación, mezcla, Opus, cifrado y DAVE, el cifrado de extremo a extremo que Discord exige desde marzo de 2026. Reproduce archivos, URLs y streams HLS, recibe a cada hablante por separado y graba llamadas.',
        ),
      },
      {
        heading: t('Built to keep working', 'Hecha para seguir andando'),
        text: t(
          'Unknown fields, enum values and component types never break decoding, and every payload stays reachable raw. Models are typed as Discord documents them, command options come from type hints, and bostie.testing is a fake Discord on localhost that tests run the real bot against.',
          'Campos, valores de enum y tipos de componente desconocidos nunca rompen la decodificación, y cada payload sigue accesible en crudo. Los modelos están tipados como Discord los documenta, las opciones de comandos salen de los type hints, y bostie.testing es un Discord falso en localhost contra el que los tests corren el bot real.',
        ),
      },
    ],
    stack: ['Rust', 'PyO3', 'Python', 'Opus', 'DAVE', 'asyncio'],
    links: [
      { label: 'bostie.dev', href: 'https://bostie.dev' },
      { label: 'GitHub', href: 'https://github.com/nicokim/bostie' },
      { label: 'PyPI', href: 'https://pypi.org/project/bostie/' },
    ],
  },
  {
    slug: 'pyaudiocast',
    doodle: 'gear',
    tone: 'denim',
    name: 'PyAudioCast',
    lines: ['rust', 'voice'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/PyAudioCast',
    kind: t('Python library · Rust/CPAL core', 'Librería Python · núcleo Rust/CPAL'),
    summary: t(
      'Cross-platform audio output for Python, powered by Rust and CPAL: stream to any device, virtual sinks included, and silence it instantly.',
      'Salida de audio multiplataforma para Python, con Rust y CPAL: streaming a cualquier dispositivo, sinks virtuales incluidos, y silencio instantáneo.',
    ),
    facts: [
      { label: t('Languages', 'Lenguajes'), value: 'Rust · Python' },
      { label: t('PyPI', 'PyPI'), value: '0.2.0' },
      { label: t('Python', 'Python'), value: '≥ 3.9 (abi3)' },
      { label: t('License', 'Licencia'), value: 'MIT' },
    ],
    sections: [
      {
        heading: t('Made for real-time voice', 'Hecha para voz en tiempo real'),
        text: t(
          'Audio is written in chunks into a ring buffer drained by a lock-free audio callback, which suits streaming TTS. clear() from any thread discards buffered audio, a write in progress included, so a voice assistant can stop talking the moment the user does.',
          'El audio se escribe en chunks en un ring buffer que vacía un callback de audio lock-free, ideal para TTS en streaming. clear() desde cualquier thread descarta el audio en buffer, incluida una escritura en curso, así un asistente de voz se calla en el momento en que el usuario habla.',
        ),
      },
      {
        heading: t('Zero configuration', 'Sin configuración'),
        text: t(
          'Sample rate and channels are detected from the device; when the device cannot take the source format, audio is resampled and remixed for it, for example 22050 Hz mono TTS to a 48000 Hz stereo device. Blocking calls release the GIL.',
          'La frecuencia de muestreo y los canales se detectan del dispositivo; cuando el dispositivo no acepta el formato de origen, el audio se remuestrea y remezcla, por ejemplo de TTS mono a 22050 Hz a un dispositivo estéreo a 48000 Hz. Las llamadas bloqueantes liberan el GIL.',
        ),
      },
    ],
    stack: ['Rust', 'CPAL', 'PyO3', 'maturin', 'PipeWire', 'WASAPI', 'CoreAudio'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nicokim/PyAudioCast' },
      { label: 'PyPI', href: 'https://pypi.org/project/pyaudiocast/' },
    ],
  },
  {
    slug: 'voice-agent',
    doodle: 'mic',
    tone: 'navy',
    name: 'Voice agent',
    lines: ['voice', 'agents'],
    schema: 'SoftwareSourceCode',
    kind: t('Voice AI · end-to-end pipeline', 'IA de voz · pipeline de punta a punta'),
    summary: t(
      'An end-to-end, real-time voice AI agent: it listens, sees, thinks and answers in a cloned, emotional voice, live on stream through OBS.',
      'Un agente de voz con IA en tiempo real, de punta a punta: escucha, ve, piensa y responde con una voz clonada y con emoción, en vivo por OBS.',
    ),
    facts: [{ label: t('Language', 'Lenguaje'), value: 'Python' }],
    sections: [
      {
        heading: t('The pipeline', 'El pipeline'),
        text: t(
          'Speech recognition with Qwen-ASR, a multimodal LLM (Qwen-VL), emotional TTS with voice cloning (Kokoro, Qwen3-TTS, Seed-VC, IndexTTS2) and a live OBS integration. The first version ran on the ElevenLabs API.',
          'Reconocimiento de voz con Qwen-ASR, un LLM multimodal (Qwen-VL), TTS con emoción y clonación de voz (Kokoro, Qwen3-TTS, Seed-VC, IndexTTS2) y una integración en vivo con OBS. La primera versión corría sobre la API de ElevenLabs.',
        ),
      },
    ],
    stack: ['Python', 'Qwen-ASR', 'Qwen-VL', 'IndexTTS2', 'Seed-VC', 'Kokoro', 'OBS'],
    links: [],
  },
  {
    slug: 'indextts25-inference',
    doodle: 'chip',
    name: 'indextts25-inference',
    lines: ['voice', 'inference'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/indextts25-inference',
    kind: t('Python · TTS inference', 'Python · inferencia TTS'),
    summary: t(
      'Inference library for IndexTTS-2.5: zero-shot voice cloning with emotion and speed control, and streaming that yields every audio chunk with the text that produced it.',
      'Librería de inferencia para IndexTTS-2.5: clonación de voz zero-shot con control de emoción y velocidad, y streaming que entrega cada chunk de audio con el texto que lo generó.',
    ),
    facts: [
      { label: t('Language', 'Lenguaje'), value: 'Python · CUDA' },
      { label: t('PyPI', 'PyPI'), value: '0.2.0' },
      { label: t('Upstream', 'Upstream'), value: 'index-tts' },
    ],
    sections: [
      {
        heading: t('Smaller and more correct', 'Más chica y más correcta'),
        text: t(
          'It packages the upstream inference code behind a small API, fixes a number of upstream bugs, several of which changed what the model actually hears, and drops about 80 % of the vendored code that inference never used.',
          'Empaqueta el código de inferencia de upstream detrás de una API chica, arregla varios bugs de upstream, algunos de los cuales cambiaban lo que el modelo realmente escucha, y descarta cerca del 80 % del código vendorizado que la inferencia nunca usaba.',
        ),
      },
      {
        heading: t('Spanish, read like a porteño', 'Español, leído como un porteño'),
        text: t(
          'Spanish text goes through a layer of rules for what the normaliser reads wrong, following Argentine usage: $ is pesos, US$ is dollars, numbers agree with their noun, 21.30 hs is a time and Python 3.11 is a version.',
          'El texto en español pasa por una capa de reglas para lo que el normalizador lee mal, con uso argentino: $ son pesos, US$ son dólares, los números concuerdan con su sustantivo, 21.30 hs es una hora y Python 3.11 es una versión.',
        ),
      },
    ],
    stack: ['Python', 'PyTorch', 'CUDA graphs', 'NeMo text processing'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nicokim/indextts25-inference' },
      { label: 'PyPI', href: 'https://pypi.org/project/indextts25-inference/' },
    ],
  },
  {
    slug: 'omnivoice-tts-inference',
    doodle: 'chip',
    name: 'omnivoice-tts-inference',
    lines: ['voice', 'inference'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/omnivoice-tts-inference',
    kind: t('Python · TTS inference', 'Python · inferencia TTS'),
    summary: t(
      'Inference-only OmniVoice, the massively multilingual TTS model: voice design, sentence streaming with each sentence’s text, Spanish normalisation, FlashInfer and int8.',
      'OmniVoice solo para inferencia, el modelo TTS masivamente multilingüe: diseño de voz, streaming por oración con su texto, normalización de español, FlashInfer e int8.',
    ),
    facts: [
      { label: t('Language', 'Lenguaje'), value: 'Python · CUDA' },
      { label: t('PyPI', 'PyPI'), value: '0.1.0' },
      { label: t('Upstream', 'Upstream'), value: 'k2-fsa/OmniVoice' },
    ],
    sections: [
      {
        heading: t('Bit for bit, minus the bugs', 'Bit a bit, sin los bugs'),
        text: t(
          'It keeps OmniVoice’s own API trimmed to inference. Upstream bugs are fixed in place; otherwise, with default settings, generate() gives upstream’s audio bit for bit.',
          'Mantiene la API propia de OmniVoice recortada a inferencia. Los bugs de upstream se arreglan en el lugar; fuera de eso, con la configuración por defecto, generate() da el mismo audio que upstream bit a bit.',
        ),
      },
    ],
    stack: ['Python', 'PyTorch', 'FlashInfer', 'int8'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nicokim/omnivoice-tts-inference' },
      { label: 'PyPI', href: 'https://pypi.org/project/omnivoice-tts-inference/' },
    ],
  },
  {
    slug: 'exllamav3-inference',
    doodle: 'chip',
    name: 'exllamav3-inference',
    lines: ['inference'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/exllamav3-inference',
    kind: t('Python · CUDA kernels · LLM inference', 'Python · kernels CUDA · inferencia de LLM'),
    summary: t(
      'Self-contained, optimised inference for ExLlamaV3 models: a minimal prefill-decode loop, custom fused CUDA kernels and an optional FP8 KV cache.',
      'Inferencia optimizada y autocontenida para modelos ExLlamaV3: un loop mínimo de prefill-decode, kernels CUDA fusionados propios y KV cache FP8 opcional.',
    ),
    facts: [
      { label: t('Language', 'Lenguaje'), value: 'Python · CUDA' },
      { label: t('PyPI', 'PyPI'), value: '0.4.0' },
      { label: t('CUDA', 'CUDA'), value: '≥ 12.8' },
    ],
    sections: [
      {
        heading: t('Fewer launches per token', 'Menos lanzamientos por token'),
        text: t(
          'A fused RMSNorm + residual kernel removes 36 kernel launches per token; temperature, top-k, Gumbel noise and argmax run as one sampling kernel. The upstream 1000-line generator is replaced by a direct prefill-decode loop with no job queue.',
          'Un kernel fusionado de RMSNorm + residual elimina 36 lanzamientos de kernel por token; temperatura, top-k, ruido de Gumbel y argmax corren en un solo kernel de sampling. El generador de 1000 líneas de upstream se reemplaza por un loop directo de prefill-decode sin cola de trabajos.',
        ),
      },
      {
        heading: t('Memory', 'Memoria'),
        text: t(
          'An E4M3FN FP8 KV cache saves about half the VRAM, and a prefix cache snapshots the system prompt’s KV and recurrent state to pinned CPU memory. Vision and video inputs are supported.',
          'Una KV cache FP8 E4M3FN ahorra cerca de la mitad de la VRAM, y una prefix cache guarda el KV y el estado recurrente del system prompt en memoria CPU pinned. Soporta entradas de imagen y video.',
        ),
      },
    ],
    stack: ['Python', 'CUDA', 'PyTorch', 'FP8'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nicokim/exllamav3-inference' },
      { label: 'PyPI', href: 'https://pypi.org/project/exllamav3-inference/' },
    ],
  },
  {
    slug: 'indextts2-inference',
    doodle: 'chip',
    name: 'indextts2-inference',
    lines: ['voice', 'inference'],
    schema: 'SoftwareSourceCode',
    repo: 'https://github.com/nicokim/indextts2-inference',
    kind: t('Python · TTS inference', 'Python · inferencia TTS'),
    summary: t(
      'A minimal pip package for IndexTTS2 inference: the official repo stripped down to only what inference needs.',
      'Un paquete pip mínimo para inferencia de IndexTTS2: el repo oficial reducido a lo que la inferencia necesita.',
    ),
    facts: [
      { label: t('Language', 'Lenguaje'), value: 'Python' },
      { label: t('PyPI', 'PyPI'), value: '2.1.1' },
      { label: t('Upstream', 'Upstream'), value: 'index-tts' },
    ],
    sections: [],
    stack: ['Python', 'PyTorch'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nicokim/indextts2-inference' },
      { label: 'PyPI', href: 'https://pypi.org/project/indextts2-inference/' },
    ],
  },
  {
    slug: 'sun-bros-bazar',
    doodle: 'bag',
    tone: 'skin',
    name: 'Sun Bros BAZAR',
    lines: ['web'],
    schema: 'WebSite',
    kind: t(
      'Freelance · e-commerce, designed and built end to end',
      'Freelance · e-commerce, diseñado y construido de punta a punta',
    ),
    summary: t(
      'The online store and phone-first admin of a home-goods shop in Belgrano, Buenos Aires, live at sunbrosbazar.com.',
      'La tienda online y el admin pensado para el celular de un bazar en Belgrano, Buenos Aires, en vivo en sunbrosbazar.com.',
    ),
    facts: [
      { label: t('Stack', 'Stack'), value: 'Astro · Hono · Postgres' },
      { label: t('Payments', 'Pagos'), value: 'Mercado Pago' },
    ],
    sections: [
      {
        heading: t('The store', 'La tienda'),
        text: t(
          'Customers browse the catalogue and order online with pickup at the shop or delivery priced by zone, paying with Mercado Pago, bank transfer with an uploaded proof, or cash. It works inside the Instagram in-app browser with storage blocked, where many of its shoppers arrive.',
          'Los clientes recorren el catálogo y compran online con retiro en el local o envío con precio por zona, pagando con Mercado Pago, transferencia con comprobante o efectivo. Funciona dentro del navegador de Instagram con el storage bloqueado, que es por donde llegan muchos compradores.',
        ),
      },
      {
        heading: t('The admin', 'El admin'),
        text: t(
          'I work directly with the owner, from requirements to production. She runs the whole shop from her phone: orders through their full lifecycle, payment confirmation, stock, catalogue and customers, with WhatsApp and counter sales recorded as manual orders so stock stays right. Shipping integrations and catalogue feeds connect it to the rest of her business.',
          'Trabajo directo con la dueña, desde los requerimientos hasta producción. Ella maneja todo el negocio desde el celular: pedidos en todo su ciclo de vida, confirmación de pagos, stock, catálogo y clientes, con las ventas por WhatsApp y mostrador cargadas como pedidos manuales para que el stock cierre. Integraciones de envío y feeds de catálogo la conectan con el resto del negocio.',
        ),
      },
    ],
    stack: ['Astro', 'React', 'Tailwind', 'Hono', 'Drizzle', 'Neon Postgres', 'Sentry', 'Vercel'],
    links: [{ label: 'sunbrosbazar.com', href: 'https://sunbrosbazar.com' }],
  },
];

const order = [
  'modo',
  'bimova',
  'sun-bros-bazar',
  'bostie',
  'voice-agent',
  'pyaudiocast',
  'indextts25-inference',
  'exllamav3-inference',
  'omnivoice-tts-inference',
  'indextts2-inference',
];
projects.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
