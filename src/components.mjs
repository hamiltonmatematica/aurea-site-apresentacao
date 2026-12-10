import { site, courses, plans, journey, faq, team, campaignActive, contactUrl, iaraUrl, personUrl } from './data.mjs';

export const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const e = escapeHTML;
const paths = {
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
  book: '<path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m2 10v-3a6 6 0 0 0-3-5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-14 5h2m4 0h2"/>',
  chart: '<path d="M4 3v17h17M8 15l4-5 4 2 5-7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  laptop: '<rect x="4" y="3" width="16" height="13" rx="2"/><path d="m4 16-2 4h20l-2-4M9 20h6"/>',
  pen: '<path d="m16 3 5 5-12 12-6 1 1-6L16 3Zm-2 2 5 5M4 15l5 5"/>',
  math: '<path d="M4 7h6M7 4v6m7-4h6M4 17h6m4-3 6 6m0-6-6 6"/>',
  headphones: '<path d="M3 13v-1a9 9 0 0 1 18 0v1"/><rect x="2" y="12" width="5" height="9" rx="2"/><rect x="17" y="12" width="5" height="9" rx="2"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
  whatsapp: '<path d="M21 11.5a9 9 0 0 1-13.5 8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z"/><path d="M8 7c-2 3 3 9 6 9l2-2-3-2-1 1-2-2 1-1-2-3H8Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  spark: '<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8L12 2Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  folder: '<path d="M3 7V4h6l3 3h9v13H3V7Z"/>',
};
export function icon(name, className = '') { return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`; }
const pill = (text, cls = '') => `<span class="eyebrow ${cls}">${e(text)}</span>`;
const quizButton = (label = 'Descobrir meu caminho', cls = 'btn-primary') => `<button class="btn ${cls}" data-open-quiz>${e(label)}</button>`;
const heading = (eyebrow, title, body = '', cls = '') => `<div class="section-heading ${cls}">${pill(eyebrow)}<h2>${title}</h2>${body ? `<p>${body}</p>` : ''}</div>`;
const courseLink = course => `/turmas/${course.id}/`;
const contactLink = (course = '', plan = '') => `/contato/${course || plan ? `?${new URLSearchParams({ ...(course ? { turma: course } : {}), ...(plan ? { pacote: plan } : {}) })}` : ''}`;

function courseCard(c) {
  const words = c.id === 'enem-med' ? 'ENEM<br>MED.' : c.id === 'unimontes-pro' ? 'UNIMONTES<br>PRÓ.' : c.id === 'mix-enem-unimontes' ? 'ENEM +<br>UNIMONTES.' : c.title.join('<br>');
  return `<article class="course-card" data-course-category="${c.category.join(' ')}"><div class="course-card-art theme-${c.theme}"><span class="course-card-kicker">${c.category.includes('especificos') ? 'CURSO ESPECÍFICO' : 'TURMA 2027'}</span><span class="course-art-orbit" aria-hidden="true"></span><h3><a href="${courseLink(c)}">${words}</a></h3><span class="course-art-bottom">${c.id === 'mix-enem-unimontes' ? 'Duas provas. Um planejamento.' : c.category.includes('especificos') ? 'Um curso, uma disciplina.' : 'Sua preparação. Seu caminho.'}</span></div><div class="course-card-body"><p>${e(c.cardDescription)}</p><div class="course-card-meta">${icon('calendar')}<span>${e(c.startShort)}</span></div><a class="btn btn-card" href="${courseLink(c)}">Conhecer a turma</a></div></article>`;
}


function ecosystem() {
  return `<section class="section ecosystem-section" id="ecossistema"><div class="container"><div class="ecosystem-intro">${heading('UM ECOSSISTEMA DE PREPARAÇÃO', 'UM CURSINHO QUE<br>SE ADAPTA A <span class="text-blue">VOCÊ.</span>', 'Uma rotina pronta nem sempre cabe na sua vida. E estudar sem saber onde melhorar faz você repetir os mesmos passos. Aqui, seu objetivo e seu desempenho ajudam a construir a sua preparação.')}<p class="ecosystem-side-note">Você escolhe o caminho.<br><strong>O Áurea conecta tudo<br>para você avançar.</strong></p></div><div class="ecosystem-content"><div class="journey-tabs" role="tablist" aria-label="Etapas do ecossistema" aria-orientation="vertical">${journey.map((j, i) => `<button id="journey-tab-${j.id}" role="tab" class="journey-tab" aria-selected="${i === 0}" aria-controls="journey-panel-${j.id}" tabindex="${i === 0 ? '0' : '-1'}" data-journey="${j.id}"><span class="journey-tab-icon">${icon(j.icon)}</span><span><strong>${e(j.label)}</strong><small>${['Entenda o seu ponto de partida', 'Organize uma rotina possível', 'Aprenda, aplique e revise', 'Acompanhe e ajuste a rota'][i]}</small></span>${icon('plus', 'journey-plus')}</button>`).join('')}</div><div class="journey-panels">${journey.map((j, i) => `<div role="tabpanel" id="journey-panel-${j.id}" aria-labelledby="journey-tab-${j.id}" class="journey-panel" ${i ? 'hidden' : ''}><div class="journey-panel-copy"><span class="mini-label">SEU CAMINHO NO ÁUREA</span><h3>${e(j.title)}</h3><p>${e(j.body)}</p></div><div class="journey-visual"><span class="visual-orbit" aria-hidden="true"></span><div class="journey-sheet"><span class="sheet-label">${icon(j.icon)} ${e(j.label)}</span><h4>${e(j.heading)}</h4><ul>${j.items.map(item => `<li>${icon('check')} ${e(item)}</li>`).join('')}</ul><div class="sheet-footer">${e(j.footer)}</div></div></div></div>`).join('')}</div></div><div class="ecosystem-resources"><span>TUDO CONECTADO À SUA PREPARAÇÃO</span><ul><li>${icon('book')} Videoaulas</li><li>${icon('target')} Questões e simulados</li><li>${icon('pen')} Redação</li><li>${icon('people')} Mentorias</li><li>${icon('chart')} Relatórios</li></ul></div></div></section>`;
}


function diagnosisSection() {
  return `<section class="section diagnosis-section" id="diagnostico"><div class="container diagnosis-grid"><div class="diagnosis-art" aria-hidden="true"><div class="diagnosis-circle circle-one"></div><div class="diagnosis-circle circle-two"></div><div class="diagnosis-ticket"><span>UM PONTO DE PARTIDA SÓ SEU</span><strong>TURMA<br>IDEAL</strong><div class="ticket-line"></div><div class="ticket-bottom"><span>SEU OBJETIVO<br>SUA ROTINA<br>SEU PRÓXIMO PASSO</span>${icon('compass')}</div></div><span class="diagnosis-star">✳</span></div><div class="diagnosis-copy">${pill('ANTES DA PRIMEIRA AULA, VOCÊ.')}<h2>O PRIMEIRO PASSO<br>É ENTENDER<br><span class="text-orange">O SEU MOMENTO.</span></h2><p>Em poucos minutos, o teste Turma ideal conecta seu objetivo e sua rotina a uma indicação de turma e a sugestões para começar a estudar.</p><ul class="check-list"><li>${icon('check')} Uma indicação de preparação para o seu objetivo</li><li>${icon('check')} Prioridades para organizar os primeiros estudos</li><li>${icon('check')} Um relatório que você pode salvar</li></ul>${quizButton('Descobrir minha turma ideal', 'btn-orange')}<p class="fine-print">Gratuito, sem cadastro. Orientação inicial de perfil; o diagnóstico acadêmico completo é o Raio-X Áurea, feito após a matrícula.</p></div></div></section>`;
}


function planSection(courseId = '') {
  return `<section class="section plans-section" id="pacotes"><div class="container"><div class="section-heading-row">${heading('SEU OBJETIVO. SUA ESCOLHA.', 'ESCOLHA COMO<br>QUER <span class="text-blue">SE PREPARAR.</span>')}<p>Do essencial digital à experiência com apoio presencial. Escolha a estrutura que combina com seu momento.</p></div>${courseId ? `<p class="plan-context">Você está conhecendo: <strong>${e(courses.find(c => c.id === courseId).name)}</strong></p>` : `<div class="plan-course-picker"><label for="plan-course">Qual é a sua turma?</label><div class="select-wrap"><select id="plan-course"><option value="">Quero ajuda para escolher</option>${courses.map(c => `<option value="${c.id}">${e(c.name)}</option>`).join('')}</select>${icon('chevron')}</div></div>`}<div class="plans-grid">${plans.map(p => `<article class="plan-card ${p.theme}"><span class="plan-tag">${e(p.tag)}</span><h3>${e(p.name)}</h3><div class="plan-count"><strong>${e(p.count)}</strong><span>${e(p.label)}</span></div><p>${e(p.description)}</p><span class="plan-kind">${icon(p.id === 'hybrid' ? 'people' : 'laptop')} ${e(p.kind)}</span><a class="btn ${p.theme ? 'btn-white' : 'btn-outline'} plan-contact" data-plan-id="${p.id}" data-fixed-course="${courseId}" href="${contactLink(courseId, p.id)}">Consultar este pacote</a></article>`).join('')}</div><p class="plans-note">Os recursos apresentados nas turmas descrevem o ecossistema disponível. A inclusão de cada serviço varia conforme o pacote. Consulte a relação completa, os valores e a disponibilidade com a equipe.</p><div class="campaign-banner" data-campaign ${campaignActive() ? '' : 'hidden'}><div><span class="campaign-percent">33<span>%</span></span><div><strong>SEU COMEÇO PODE SER AGORA.</strong><p>Matrículas antecipadas até 31 de dezembro de 2026 com 33% de desconto.</p></div></div><a class="btn btn-dark" href="${contactLink(courseId)}">Consultar condições</a></div></div></section>`;
}


function teamSection(full = false) {
  return `<section class="section team-section" id="equipe"><div class="container"><div class="section-heading-row">${heading('GENTE QUE CONSTRÓI COM VOCÊ', 'TECNOLOGIA APROXIMA.<br><span class="text-blue">GENTE FAZ A DIFERENÇA.</span>')}<p>Por trás de cada aula, relatório e orientação, uma equipe comprometida com a sua trajetória.</p></div><div class="founders-grid">${team.slice(0, 2).map((p, i) => `<article class="founder-card"><div class="founder-art theme-${p.theme}" aria-hidden="true"><span class="founder-orbit"></span>${p.photo ? `<img class="founder-photo" src="${p.photo}" alt="" width="640" height="640" loading="lazy">` : `<span class="founder-initials">${p.initials}</span>`}<span class="founder-subject">${i ? 'MATEMÁTICA<br>+ TECNOLOGIA' : 'REDAÇÃO<br>+ ESTRATÉGIA'}</span>${icon(i ? 'math' : 'pen')}</div><div class="founder-info"><span class="mini-label">${e(p.discipline)}</span><h3>${e(p.name)}</h3><p>${e(p.role)}</p>${p.whatsapp ? `<a class="btn btn-whatsapp founder-wa" href="${e(personUrl(p.whatsapp, p.firstName))}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Conversar com ${e(p.firstName)}</span></a>` : ''}</div></article>`).join('')}</div>${full ? `<div class="team-grid">${team.slice(2).filter(p => !p.assistant).map(p => `<article class="team-member"><span class="team-monogram" aria-hidden="true">${p.initials}</span><h3>${e(p.name)}</h3><p>${e(p.role)}</p></article>`).join('')}</div><div class="iara-banner"><span class="iara-symbol">${icon('spark')}</span><div><span class="mini-label">PODE CHAMAR A IARA</span><h3>Uma assistente para as dúvidas que aparecem pelo caminho.</h3><p>A Iara é a assistente 24 horas do Áurea. Chame no WhatsApp e tire suas dúvidas a qualquer hora.</p></div><a href="${iaraUrl()}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Falar com a Iara: ${site.iaraPhone}</a></div>` : `<div class="team-section-bottom"><p>Direção, coordenação, secretaria e a Iara: uma rede de apoio para a sua preparação.</p><a href="/equipe/" class="text-link">Conheça toda a equipe</a></div>`}</div></section>`;
}


function faqSection() {
  return `<section class="section faq-section" id="duvidas"><div class="container faq-grid">${heading('VAMOS DEIXAR TUDO CLARO', 'SUAS DÚVIDAS<br>TÊM <span class="text-blue">ESPAÇO AQUI.</span>', 'Escolher uma preparação é um passo importante. Entenda como o Áurea pode fazer parte do seu caminho.')}<div class="faq-list">${faq.map(([q, a]) => `<details name="faq" class="faq-item"><summary>${e(q)}${icon('plus')}</summary><p>${e(a)}</p></details>`).join('')}<a href="/contato/" class="text-link faq-contact">Ainda tem dúvidas? Converse com a equipe.</a></div></div></section>`;
}

export { e, pill, quizButton, heading, courseLink, contactLink, courseCard, ecosystem, diagnosisSection, planSection, teamSection, faqSection };
