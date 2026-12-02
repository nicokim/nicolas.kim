// JSON-LD graph pieces. One Person entity with a stable @id, referenced from every page,
// so search engines and AI assistants resolve every project to the same author.
import type { Project } from './data/projects';
import { type Locale, langTag, links, localePath, ui } from './i18n';

const SITE = import.meta.env.SITE;
export const PERSON_ID = `${SITE}/#person`;
const url = (locale: Locale, path: string) => SITE + localePath(locale, path).replace(/^\/$/, '');

export const person = (locale: Locale) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Nicolas Kim',
  url: SITE,
  image: `${SITE}/og/en/index.jpg`,
  jobTitle: ui[locale].role,
  description: ui[locale].tagline,
  worksFor: { '@type': 'Organization', name: 'MODO', url: 'https://modo.com.ar' },
  hasOccupation: { '@type': 'Occupation', name: 'Forward Deployed Engineer' },
  homeLocation: { '@type': 'Place', name: 'Buenos Aires, Argentina' },
  knowsLanguage: ['es', 'en'],
  knowsAbout: [
    'AI agents',
    'LangGraph',
    'Model Context Protocol',
    'LLM evaluation',
    'Rust',
    'Python',
    'Text-to-speech',
    'LLM inference',
    'CUDA',
    'WebAssembly',
    'BIM',
    'IFC',
  ],
  sameAs: [links.github, links.linkedin],
});

export const profilePage = (locale: Locale) => ({
  '@type': 'ProfilePage',
  '@id': `${url(locale, '/')}#page`,
  url: url(locale, '/'),
  name: ui[locale].homeTitle,
  inLanguage: langTag[locale],
  mainEntity: { '@id': PERSON_ID },
});

export const projectEntity = (p: Project, locale: Locale) => {
  const pageUrl = url(locale, `/projects/${p.slug}`);
  const base = {
    '@id': `${pageUrl}#project`,
    name: p.name,
    description: p.summary[locale],
    url: p.links[0]?.href ?? pageUrl,
    inLanguage: langTag[locale],
    keywords: p.stack.join(', '),
  };
  switch (p.schema) {
    case 'SoftwareSourceCode':
      return {
        '@type': 'SoftwareSourceCode',
        ...base,
        author: { '@id': PERSON_ID },
        codeRepository: p.repo,
        programmingLanguage: p.facts[0]?.value.split(' · '),
      };
    case 'SoftwareApplication':
      return {
        '@type': 'SoftwareApplication',
        ...base,
        author: { '@id': PERSON_ID },
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Linux, Windows, macOS, Web',
      };
    case 'WebSite':
      return { '@type': 'WebSite', ...base, creator: { '@id': PERSON_ID } };
    case 'Occupation':
      return {
        '@type': 'OrganizationRole',
        ...base,
        roleName: 'Forward Deployed Engineer',
      };
  }
};

export const breadcrumbs = (p: Project, locale: Locale) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Nicolas Kim', item: url(locale, '/') },
    { '@type': 'ListItem', position: 2, name: p.name, item: url(locale, `/projects/${p.slug}`) },
  ],
});
