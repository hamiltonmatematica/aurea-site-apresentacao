import { site, courses } from './data.mjs';
import { materials, materialPath } from './materials.mjs';
import { e } from './components.mjs';
import { header, footer, dialogs } from './navigation.mjs';
import { homePage } from './pages/home.mjs';
import { coursesPage, coursePage, guidePage } from './pages/courses.mjs';
import { aboutPage, identityPage, teamPage } from './pages/institutional.mjs';
import { methodologyPage, mentoringPage, hybridPage, plansPage, calendarPage, diagnosisPage, raioXPage, questionsPage } from './pages/preparation.mjs';
import { libraryPage, articlePage, podcastPage } from './pages/materials.mjs';
import { contactPage, privacyPage, notFoundPage } from './pages/support.mjs';

export { escapeHTML } from './components.mjs';

const page = (path, key, label, area, description, render, title = `${label} | Áurea Pré-Vestibular`) => ({ path, key, label, area, description, render, title });

export const pages = [
  page('/', 'home', 'Início', 'home', 'Um ecossistema de preparação para Enem e Unimontes. Explore turmas, equipe, metodologia, calendário e materiais de estudo do Áurea.', homePage, 'Áurea Pré-Vestibular | Seu caminho para Enem e Unimontes 2027'),
  page('/turmas/', 'courses', 'Turmas e cursos 2027', 'courses', 'Encontre a preparação para o seu objetivo. Conheça Enem Med, Unimontes Pró, Mix, UFVJM Pró e os cursos de Redação e Matemática.', coursesPage),
  ...courses.map(c => page(`/turmas/${c.id}/`, `course-${c.id}`, c.name, 'courses', c.description, () => coursePage(c), `${c.name} 2027 | Áurea Pré-Vestibular`)),
  page('/guia-de-turmas/', 'guide', 'Guia comparativo de turmas', 'courses', 'Compare o foco, o calendário, os simulados e o acompanhamento das preparações Áurea 2027.', guidePage),
  page('/sobre/', 'about', 'Sobre nós', 'institutional', 'Conheça o Áurea por inteiro: a proposta de preparação, nossa essência e a equipe que constrói a trajetória com você.', aboutPage),
  page('/quem-somos/', 'identity', 'Quem somos', 'institutional', 'A essência do Áurea: uma preparação construída com o aluno, com individualidade, direção e proximidade.', identityPage),
  page('/equipe/', 'team', 'Nossa equipe', 'institutional', 'Conheça Alysson Luiz, Hamilton Vinícius, as coordenações, a secretaria e o apoio da Iara na preparação do Áurea.', teamPage),
  page('/metodologia/', 'methodology', 'Nosso ecossistema de preparação', 'preparation', 'Entenda a metodologia do Áurea: diagnóstico, planejamento, prática e evolução conectam aulas, simulados e orientação.', methodologyPage),
  page('/mentorias/', 'mentoring', 'Mentorias e acompanhamento', 'preparation', 'Conheça Mentora MED, Mentora UNI, LigaMed, os relatórios de desempenho e as lives de orientação da preparação.', mentoringPage),
  page('/preparacao-hibrida/', 'hybrid', 'Digital e presencial', 'preparation', 'Explore as possibilidades de preparação digital e a Experiência Híbrida, com apoio e atividades presenciais.', hybridPage),
  page('/pacotes/', 'plans', 'Pacotes e valores 2027', 'preparation', 'Tabela de investimentos 2027: Infinity, Select, Smart e Experiência Híbrida para cada turma, à vista ou em 6 parcelas.', plansPage),
  page('/calendario/', 'calendar', 'Calendário 2027', 'preparation', 'Confira os inícios das aulas de Enem Med e Unimontes Pró e conheça o ritmo da preparação Áurea em 2027.', calendarPage),
  page('/turma-ideal/', 'diagnosis', 'Descubra sua turma ideal', 'preparation', 'Seis perguntas sobre objetivo e rotina para descobrir a turma ideal para você e os primeiros passos, sem cadastro.', diagnosisPage),
  page('/raio-x/', 'raiox', 'Raio-X Áurea', 'preparation', 'Matriculou? Comece a se preparar agora: pré-teste de teoria e conteúdos de base, o seu Raio-X e uma agenda individual de 30 dias para nivelar antes das aulas.', raioXPage),
  page('/materiais/', 'materials', 'Biblioteca de materiais e guias', 'materials', 'Explore guias abertos e modelos para baixar: planejamento, simulados, Redação, Matemática, revisão e estratégia para duas provas.', libraryPage),
  ...materials.map(m => page(materialPath(m), `material-${m.id}`, m.shortTitle, 'materials', m.description, () => articlePage(m), `${m.title} | Biblioteca Áurea`)),
  page('/fala-aurea/', 'podcast', 'Fala Áurea', 'materials', 'Geopolítica, atualidades e repertório de Redação no podcast semanal previsto nas preparações do Áurea.', podcastPage),
  page('/duvidas/', 'questions', 'Perguntas frequentes', 'support', 'Encontre respostas sobre turmas, preparação online ou presencial, acompanhamento, diagnóstico e matrículas do Áurea.', questionsPage),
  page('/contato/', 'contact', 'Fale com o Áurea', 'support', 'Converse com a equipe pelo WhatsApp (38) 3213-3244 sobre turmas, pacotes, valores e condições de matrícula para 2027.', contactPage),
  page('/privacidade/', 'privacy', 'Privacidade', 'support', 'Entenda como funcionam a busca, o teste Turma ideal, o Raio-X e o contato com a equipe neste site.', privacyPage),
  page('/404.html', '404', 'Página não encontrada', 'support', 'Retome seu caminho e conheça as turmas do Áurea.', notFoundPage),
];

export function renderPage(page) {
  const canonical = site.domain ? new URL(page.path, site.domain).href : '';
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#2000f5"><title>${e(page.title)}</title><meta name="description" content="${e(page.description)}">${page.key === '404' ? '<meta name="robots" content="noindex">' : ''}${canonical ? `<link rel="canonical" href="${e(canonical)}"><meta property="og:url" content="${e(canonical)}">` : ''}<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Áurea Pré-Vestibular"><meta property="og:title" content="${e(page.title)}"><meta property="og:description" content="${e(page.description)}">${site.domain ? `<meta property="og:image" content="${e(new URL('/assets/images/social-cover.png', site.domain).href)}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Áurea Pré-Vestibular: o seu sonho, o seu ritmo, a sua aprovação. Turmas 2027."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(page.title)}"><meta name="twitter:description" content="${e(page.description)}"><meta name="twitter:image" content="${e(new URL('/assets/images/social-cover.png', site.domain).href)}">` : ''}<link rel="icon" href="/assets/brand/symbol.svg" type="image/svg+xml"><link rel="preload" href="/assets/fonts/anton.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/inter-regular.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/portal.css"><link rel="stylesheet" href="/landing.css"><script type="module" src="/js/app.mjs"></script>${site.metaPixel ? '<script type="module" src="/js/pixel.mjs"></script>' : ''}</head><body class="portal-site" data-page="${page.key}" data-area="${page.area}">${header(page)}<main id="conteudo">${page.render()}</main>${footer()}${dialogs()}${site.metaPixel ? `<noscript><img height="1" width="1" alt="" src="https://www.facebook.com/tr?id=${e(site.metaPixel)}&amp;ev=PageView&amp;noscript=1"></noscript>` : ''}</body></html>`;
}
