import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const dist = path.join(root, 'dist');
let buildCounter = 0;

export async function build() {
  // As importações recebem uma versão para atualizar o conteúdo no servidor local.
  // Cada build em produção parte de um novo processo.
  const { pages, renderPage } = await import(`../src/render.mjs?build=${Date.now()}-${buildCounter++}`);
  const { site } = await import('../src/data.mjs');
  await mkdir(dist, { recursive: true });
  await rm(path.join(dist, 'assets'), { recursive: true, force: true });
  await cp(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
  await mkdir(path.join(dist, 'js'), { recursive: true });
  for (const file of ['app.mjs', 'data.mjs', 'pixel.mjs', 'search.mjs', 'shader-cards.mjs']) await cp(path.join(root, 'src', file), path.join(dist, 'js', file));
  for (const file of ['styles.css', 'portal.css', 'landing.css']) await cp(path.join(root, 'src', file), path.join(dist, file));
  for (const page of pages) {
    const file = page.path.endsWith('.html') ? path.join(dist, page.path) : path.join(dist, page.path, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, renderPage(page));
  }
  const { materials } = await import('../src/materials.mjs');
  const downloadDirectory = path.join(dist, 'assets', 'downloads');
  await mkdir(downloadDirectory, { recursive: true });
  for (const material of materials) {
    const content = material.download.filename.endsWith('.csv') ? `\uFEFF${material.download.content}` : material.download.content;
    await writeFile(path.join(downloadDirectory, material.download.filename), content);
  }
  const calendarEvents = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aurea Pre-Vestibular//Calendario 2027//PT-BR', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Áurea - Início das aulas 2027',
    ...[
      ['enem-med', '20270201', '20270202', 'Áurea - Início das aulas Enem Med'],
      ['matematica', '20270217', '20270218', 'Áurea - Início do curso de Matemática'],
      ['redacao', '20270218', '20270219', 'Áurea - Início do curso de Redação'],
      ['unimontes-pro', '20270301', '20270302', 'Áurea - Início das aulas Unimontes Pró'],
    ].flatMap(([id, start, end, summary]) => ['BEGIN:VEVENT', `UID:${id}-2027@aurea-pre-vestibular`, 'DTSTAMP:20261124T120000Z', `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:${summary}`, 'DESCRIPTION:Consulte horários e detalhes com a equipe do Áurea.', 'END:VEVENT']),
    'END:VCALENDAR', '',
  ];
  await writeFile(path.join(downloadDirectory, 'calendario-aurea-2027.ics'), calendarEvents.join('\r\n'));
  const areas = { home: 'Início', courses: 'Turmas', institutional: 'O Áurea', preparation: 'Preparação', materials: 'Materiais', support: 'Atendimento' };
  const searchIndex = pages.filter(page => page.key !== '404').map(page => ({ path: page.path, label: page.label, title: page.title, category: areas[page.area], description: page.description, keywords: page.render().replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').slice(0, 12000) }));
  await writeFile(path.join(dist, 'search-index.json'), JSON.stringify(searchIndex));
  const { securityHeaders } = await import('./server.mjs');
  await writeFile(path.join(dist, '_headers'), `/*\n${Object.entries(securityHeaders).map(([key, value]) => `  ${key}: ${value}`).join('\n')}\n`);
  let robots = 'User-agent: *\nAllow: /\n';
  if (site.domain) {
    const sitemapUrl = new URL('/sitemap.xml', site.domain).href;
    robots += `\nSitemap: ${sitemapUrl}\n`;
    const locations = pages.filter(p => p.key !== '404').map(p => `<url><loc>${new URL(p.path, site.domain).href.replaceAll('&', '&amp;')}</loc></url>`).join('');
    await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locations}</urlset>`);
  } else {
    await rm(path.join(dist, 'sitemap.xml'), { force: true });
  }
  await writeFile(path.join(dist, 'robots.txt'), robots);
  console.log(`Áurea pronto: ${pages.length} páginas em dist/.`);
  return pages;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
}
