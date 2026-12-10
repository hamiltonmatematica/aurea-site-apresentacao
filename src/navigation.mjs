import { site, courses, campaignActive, contactUrl, enrollMessage, iaraUrl } from './data.mjs';
import { e, icon, courseLink } from './components.mjs';

// Menu direto: poucos destinos, todos visíveis, sem submenus.
export const navigation = [
  { path: '/turmas/', label: 'Turmas', area: 'courses' },
  { path: '/pacotes/', label: 'Pacotes e valores', key: 'plans' },
  { path: '/metodologia/', label: 'Como funciona', key: 'methodology' },
  { path: '/turma-ideal/', label: 'Turma ideal', key: 'diagnosis' },
  { path: '/equipe/', label: 'Equipe', key: 'team' },
  { path: '/duvidas/', label: 'Dúvidas', key: 'questions' },
];

export function header(page) {
  return `<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div class="portal-utility"><div class="container"><span>Áurea Pré-Vestibular <span class="utility-separator">/</span> Sua trajetória começa aqui.</span><div><a href="/#condicoes" data-campaign ${campaignActive() ? '' : 'hidden'}>Matrículas antecipadas: 33% de desconto até 31/12</a><a href="${contactUrl()}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} (38) 3213-3244</a><a href="${e(site.raioX || '/raio-x/')}">Raio-X do aluno</a>${site.studentPortal ? `<a href="${e(site.studentPortal)}" target="_blank" rel="noopener noreferrer">Área do aluno</a>` : ''}</div></div></div>
    <header class="site-header portal-header"><div class="container header-inner">
      <a href="/" class="brand" aria-label="Áurea Pré-Vestibular, início"><img src="/assets/brand/logo-blue.svg" alt="Áurea, cursos e pré-vestibular" width="208" height="46"></a>
      <button class="menu-toggle" aria-label="Abrir menu de navegação" aria-expanded="false" aria-controls="main-nav"><span></span><span></span></button>
      <nav class="main-nav" id="main-nav" aria-label="Navegação principal">
        ${navigation.map(link => `<a href="${link.path}" ${(link.key && page.key === link.key) || (link.area && page.area === link.area) ? 'aria-current="page"' : ''}>${e(link.label)}</a>`).join('')}
        <button class="portal-search-button" data-open-search aria-label="Buscar no site">${icon('search')}</button>
        <a class="btn btn-orange nav-enroll" href="${e(contactUrl(enrollMessage))}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Marcar atendimento</span></a>
      </nav>
    </div></header>`;
}

export function breadcrumbs(items = []) {
  return `<nav class="portal-breadcrumbs" aria-label="Caminho de navegação"><a href="/">Início</a>${items.map(([label, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${href}">${e(label)}</a>` : `<span aria-current="page">${e(label)}</span>`}`).join('')}</nav>`;
}

const areaLinks = {
  institutional: [['Sobre nós', '/sobre/'], ['Quem somos', '/quem-somos/'], ['Equipe', '/equipe/'], ['Nosso ecossistema', '/metodologia/']],
  preparation: [['Ecossistema', '/metodologia/'], ['Mentorias', '/mentorias/'], ['Digital e presencial', '/preparacao-hibrida/'], ['Turma ideal', '/turma-ideal/'], ['Raio-X Áurea', '/raio-x/'], ['Calendário', '/calendario/'], ['Pacotes', '/pacotes/']],
  courses: [['Todas as turmas', '/turmas/'], ...courses.map(c => [c.name, courseLink(c)]), ['Comparar', '/guia-de-turmas/']],
  materials: [['Biblioteca', '/materiais/'], ['Planejamento', '/materiais/planejamento-de-estudos/'], ['Simulados', '/materiais/como-usar-simulados/'], ['Redação', '/materiais/rotina-de-redacao/'], ['Fala Áurea', '/fala-aurea/']],
};

export function sectionNav(area, currentPath) {
  return `<nav class="portal-section-nav" aria-label="Navegar em ${area === 'institutional' ? 'O Áurea' : area === 'courses' ? 'Turmas' : area === 'materials' ? 'Materiais' : 'Preparação'}"><div class="container">${(areaLinks[area] || []).map(([label, href]) => `<a href="${href}" ${currentPath === href ? 'aria-current="page"' : ''}>${e(label)}</a>`).join('')}</div></nav>`;
}

export function pageIntro({ eyebrow, title, description, crumbs = [], aside = '', theme = '' }) {
  return `<section class="portal-page-intro ${theme}"><div class="container">${breadcrumbs(crumbs)}<div class="portal-page-intro-grid"><div><span class="eyebrow">${e(eyebrow)}</span><h1>${title}</h1>${description ? `<p>${e(description)}</p>` : ''}</div>${aside ? `<div class="portal-intro-aside">${aside}</div>` : ''}</div></div></section>`;
}

export function helpBand(title = 'Vamos encontrar seu próximo passo?', description = 'Converse com a equipe sobre turmas, pacotes e possibilidades para sua preparação.') {
  return `<section class="portal-help-band"><div class="container"><div>${icon('whatsapp')}<div><h2>${e(title)}</h2><p>${e(description)}</p></div></div><a class="btn btn-primary" href="${e(contactUrl(enrollMessage))}" target="_blank" rel="noopener noreferrer">Marcar atendimento</a></div></section>`;
}

export function footer() {
  const columns = [
    ['O Áurea', [['Sobre nós', '/sobre/'], ['Quem somos', '/quem-somos/'], ['Nossa equipe', '/equipe/'], ['Contato', '/contato/']]],
    ['Turmas 2027', [...courses.map(c => [c.name, courseLink(c)]), ['Guia comparativo', '/guia-de-turmas/']]],
    ['Sua preparação', [['Pacotes e valores', '/pacotes/'], ['Como funciona', '/metodologia/'], ['Mentorias', '/mentorias/'], ['Digital e presencial', '/preparacao-hibrida/'], ['Turma ideal', '/turma-ideal/'], ['Raio-X Áurea', '/raio-x/'], ['Calendário', '/calendario/']]],
    ['Para explorar', [['Materiais e guias', '/materiais/'], ['Fala Áurea', '/fala-aurea/'], ['Perguntas frequentes', '/duvidas/'], ['Privacidade', '/privacidade/']]],
  ];
  return `<footer class="site-footer portal-footer"><div class="container"><div class="footer-main"><div class="footer-brand"><a href="/" aria-label="Áurea, início"><img src="/assets/brand/logo-white.svg" alt="Áurea, cursos e pré-vestibular" width="233" height="51" loading="lazy"></a><p>A trajetória é sua.<br>A gente constrói com você.</p><a class="social-link" href="${site.instagram}" target="_blank" rel="noopener noreferrer">${icon('instagram')} @aureavestibulares</a><a class="footer-phone" href="${contactUrl()}" target="_blank" rel="noopener noreferrer">(38) 3213-3244</a><a class="footer-phone" href="${iaraUrl()}" target="_blank" rel="noopener noreferrer">Iara, assistente 24h: ${site.iaraPhone}</a></div>${columns.map(([title, links]) => `<div class="footer-column"><h2>${title}</h2>${links.map(([label, href]) => `<a href="${href}">${e(label)}</a>`).join('')}</div>`).join('')}</div><div class="footer-bottom"><p>© ${new Date().getFullYear()} Áurea Pré-Vestibular. Todos os direitos reservados.</p><a href="mailto:${site.email}">${site.email}</a><span>Feito para trajetórias únicas.</span></div></div></footer>`;
}

export function dialogs() {
  const c = site.campaign;
  const balloon = c.coupon ? `<aside class="coupon-balloon" id="coupon-balloon" aria-label="Cupom de desconto" hidden><button class="coupon-close" type="button" data-close-coupon aria-label="Fechar aviso do cupom">${icon('close')}</button><span class="coupon-icon">${icon('spark')}</span><div><p>Use o cupom <strong>${e(c.coupon)}</strong> e ganhe <strong>${c.discount}% de desconto</strong> em qualquer turma.</p><small>Matrículas até ${e(c.deadlineLabel.replace(' de 2026', ''))}.</small><div class="coupon-actions"><button class="btn btn-orange" type="button" data-copy-coupon="${e(c.coupon)}">${icon('copy')}<span>Copiar cupom</span></button><a href="/pacotes/">Ver valores</a></div></div></aside>` : '';
  return balloon + `<dialog class="quiz-dialog" id="quiz-dialog" aria-labelledby="quiz-title"><div class="quiz-top"><a href="/turma-ideal/" class="quiz-brand" tabindex="-1"><img src="/assets/brand/logo-blue.svg" alt="Áurea" width="139" height="30"></a><button class="icon-button" data-close-quiz aria-label="Fechar teste">${icon('close')}</button></div><div id="quiz-content"></div><div class="quiz-privacy">${icon('compass')} Suas respostas ficam apenas nesta página. Sem cadastro.</div></dialog>
    <dialog class="search-dialog" id="search-dialog" aria-labelledby="search-title"><div class="search-dialog-top"><div><span class="eyebrow">EXPLORE O ÁUREA</span><h2 id="search-title">O que você procura?</h2></div><button class="icon-button" data-close-search aria-label="Fechar busca">${icon('close')}</button></div><form id="site-search-form" role="search"><label for="site-search-input" class="sr-only">Buscar turmas, materiais ou informações do Áurea</label><div class="search-input-wrap">${icon('search')}<input id="site-search-input" name="busca" type="search" autocomplete="off" placeholder="Busque uma turma, material ou assunto" aria-controls="site-search-results"></div></form><p class="search-status" id="site-search-status" role="status" aria-live="polite">Digite para encontrar páginas e materiais.</p><div id="site-search-results" class="search-results"><div class="search-suggestions"><span>CAMINHOS PARA EXPLORAR</span><a href="/turmas/">Turmas 2027</a><a href="/equipe/">Nossa equipe</a><a href="/materiais/">Materiais e guias</a><a href="/duvidas/">Perguntas frequentes</a></div></div><div class="search-dialog-foot"><span>Busca nas páginas do Áurea</span><span>Esc para fechar</span></div></dialog><div id="toast" class="toast" role="status" aria-live="polite" hidden></div>`;
}
