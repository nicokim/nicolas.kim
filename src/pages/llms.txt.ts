// llms.txt (llmstxt.org): the site in plain Markdown for AI assistants, generated from the same data as the pages.
import type { APIRoute } from 'astro';
import { about, certifications, languages, skills, stations, underConstruction } from '../data/career';
import { projects } from '../data/projects';
import { links, ui } from '../i18n';

const SITE = import.meta.env.SITE;
const en = ui.en;

export const GET: APIRoute = () => {
  const career = [...stations]
    .reverse()
    .map((s) => `- ${s.years.replace(/-$/, '-now')}: ${s.role.en}, ${s.org}. ${s.detail.en}`);
  const work = projects.map((p) => `- [${p.name}](${SITE}/projects/${p.slug}): ${p.summary.en}`);
  const body = `# Nicolas Kim

> ${en.tagline}

${about.statement.en}

${about.notice.map((p) => p.en).join('\n\n')}

${about.interests.en} Based in ${en.based}. The site is bilingual: English at ${SITE}, Spanish at ${SITE}/es.

## Result

- ${about.modoResult.en}

## Career

${career.join('\n')}
- Next: ${underConstruction.role.en}, ${underConstruction.org} (${underConstruction.status.en}).

## Projects

${work.join('\n')}

## Skills

${skills.map((s) => `- ${s.area.en}: ${s.items}`).join('\n')}

## Education and languages

- ${underConstruction.role.en}, ${underConstruction.org} (${underConstruction.status.en})
- Information Systems Engineering, Universidad Tecnológica Nacional (2015-2022)
- Certifications: ${certifications.join('; ')}
- Languages: ${languages.en}

## Pages

- [Home](${SITE}): who he is, what he builds, how he works, the career line
- [CV](${SITE}/cv): the same facts as one printable page
- [Spanish](${SITE}/es)

## Contact

- [LinkedIn](${links.linkedin}) (preferred)
- [GitHub](${links.github})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
