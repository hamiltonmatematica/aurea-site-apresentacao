import { site, courses, plans, journey, questions, getProfile, campaignActive, contactUrl } from './data.mjs';
import { normalizeSearch, searchPages } from './search.mjs';

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const e = escapeHTML;

let toastTimer;
function toast(message) {
  const element = $('#toast');
  clearTimeout(toastTimer);
  element.textContent = message;
  element.hidden = false;
  toastTimer = setTimeout(() => { element.hidden = true; }, 4000);
}

// Navegação responsiva e menu de turmas com controles nativos.
const menu = $('.menu-toggle');
const nav = $('#main-nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a, [data-open-quiz]')) closeMenu();
});
$$('.nav-dropdown').forEach(dropdown => {
  dropdown.addEventListener('toggle', () => {
    if (!dropdown.open) return;
    $$('.nav-dropdown').filter(other => other !== dropdown).forEach(other => { other.open = false; });
  });
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) {
    closeMenu();
    $$('.nav-dropdown[open]').forEach(item => { item.open = false; });
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
    $$('.nav-dropdown[open]').forEach(item => { item.open = false; $('summary', item).focus(); });
  }
});

// As ofertas deixam de aparecer após o prazo, mesmo em uma versão estática.
function refreshCampaign() {
  const active = campaignActive();
  $$('[data-campaign]').forEach(element => { element.hidden = !active; });
  const fallback = $('.topbar-evergreen');
  if (fallback) fallback.hidden = active;
}
refreshCampaign();
setInterval(refreshCampaign, 60000);

// Balão do cupom: aparece durante a campanha até o visitante fechar (vale pela sessão).
const couponBalloon = $('#coupon-balloon');
if (couponBalloon) {
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('aurea-coupon-closed') === '1'; } catch {}
  if (!dismissed && campaignActive()) setTimeout(() => { couponBalloon.hidden = false; }, 1200);
  $('[data-close-coupon]', couponBalloon).addEventListener('click', () => {
    couponBalloon.hidden = true;
    try { sessionStorage.setItem('aurea-coupon-closed', '1'); } catch {}
  });
  $('[data-copy-coupon]', couponBalloon).addEventListener('click', async event => {
    const code = event.currentTarget.dataset.copyCoupon;
    try { await navigator.clipboard.writeText(code); toast(`Cupom ${code} copiado. Cole no checkout da sua turma.`); }
    catch { toast(`Seu cupom: ${code}. Use no checkout da sua turma.`); }
  });
}

// Filtros das turmas, sem depender de serviços externos.
$$('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    $$('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    $$('[data-course-category]').forEach(card => {
      const visible = filter === 'all' || card.dataset.courseCategory.split(' ').includes(filter);
      card.hidden = !visible;
      if (visible) count += 1;
    });
    $('#filter-status').textContent = `${count} ${count === 1 ? 'turma disponível' : 'turmas disponíveis'}`;
  });
});

function selectJourney(id, focus = false) {
  $$('[data-journey]').forEach(tab => {
    const selected = tab.dataset.journey === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    $(`#journey-panel-${tab.dataset.journey}`).hidden = !selected;
    if (selected && focus) tab.focus();
  });
}
$$('[data-journey]').forEach((tab, index) => {
  tab.addEventListener('click', () => selectJourney(tab.dataset.journey));
  tab.addEventListener('keydown', event => {
    let next;
    if (['ArrowDown', 'ArrowRight'].includes(event.key)) next = (index + 1) % journey.length;
    if (['ArrowUp', 'ArrowLeft'].includes(event.key)) next = (index - 1 + journey.length) % journey.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = journey.length - 1;
    if (next !== undefined) { event.preventDefault(); selectJourney(journey[next].id, true); }
  });
});

const planCourse = $('#plan-course');
function updatePlanLinks() {
  if (!planCourse) return;
  const course = courses.some(c => c.id === planCourse.value) ? planCourse.value : '';
  $$('.plan-contact').forEach(link => {
    const query = new URLSearchParams({ ...(course ? { turma: course } : {}), pacote: link.dataset.planId });
    link.href = `/contato/?${query}`;
  });
}
planCourse?.addEventListener('change', updatePlanLinks);
if (planCourse) {
  const requestedCourse = new URLSearchParams(window.location.search).get('turma');
  if (courses.some(c => c.id === requestedCourse)) planCourse.value = requestedCourse;
  updatePlanLinks();
}

// Abas de navegação nas turmas e na apresentação da página inicial.
$$('[data-tab-group]').forEach(group => {
  const tabs = $$('[role="tab"][data-tab]', group);
  const panels = tabs.map(tab => document.getElementById(tab.dataset.tab));
  function activate(tab, moveFocus = false, updateUrl = false) {
    tabs.forEach((item, index) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
    if (moveFocus) tab.focus();
    if (updateUrl && group.hasAttribute('data-tab-history')) {
      const url = new URL(window.location.href);
      url.hash = tab.dataset.tab;
      window.history.replaceState(null, '', url);
    }
  }
  function followHash() {
    let id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    const target = id ? document.getElementById(id) : null;
    const panel = target?.closest('[role="tabpanel"]');
    const index = panels.indexOf(panel);
    if (index >= 0) activate(tabs[index]);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab, false, true));
    tab.addEventListener('keydown', event => {
      let next;
      if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % tabs.length;
      if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activate(tabs[next], true, true); }
    });
  });
  followHash();
  window.addEventListener('hashchange', followHash);
});

const materialSearch = $('#material-search');
if (materialSearch) {
  let category = 'all';
  function filterMaterials() {
    const terms = normalizeSearch(materialSearch.value).split(/\s+/).filter(Boolean);
    let count = 0;
    $$('[data-material-category]', $('#material-grid')).forEach(card => {
      const visible = (category === 'all' || card.dataset.materialCategory === category) && terms.every(term => normalizeSearch(card.textContent).includes(term));
      card.hidden = !visible;
      if (visible) count += 1;
    });
    $('#material-count').textContent = `${count} ${count === 1 ? 'guia disponível' : 'guias disponíveis'}`;
    $('#material-empty').hidden = count > 0;
  }
  $$('[data-material-filter]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.materialFilter;
    $$('[data-material-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    filterMaterials();
  }));
  materialSearch.addEventListener('input', filterMaterials);
}

const faqSearch = $('#faq-search');
faqSearch?.addEventListener('input', () => {
  const terms = normalizeSearch(faqSearch.value).split(/\s+/).filter(Boolean);
  let count = 0;
  $$('[data-faq-item]').forEach(item => {
    const visible = terms.every(term => normalizeSearch(item.textContent).includes(term));
    item.hidden = !visible;
    if (visible) count += 1; else item.open = false;
  });
  $('#faq-count').textContent = `${count} ${count === 1 ? 'resposta disponível' : 'respostas disponíveis'}`;
  $('#faq-empty').hidden = count > 0;
});

// Turma ideal: orientação por regras transparentes, sem nota acadêmica ou previsão de aprovação.
const dialog = $('#quiz-dialog');
const quizContent = $('#quiz-content');
let quizStep = 0;
let answers = {};
let lastProfile;
let previousFocus;

function drawQuestion(focus = true) {
  const question = questions[quizStep];
  const value = answers[question.id];
  quizContent.innerHTML = `<div class="quiz-progress-label"><span>TURMA IDEAL</span><span>PERGUNTA ${quizStep + 1} DE ${questions.length}</span></div><progress class="quiz-progress" value="${quizStep + 1}" max="${questions.length}" aria-label="Progresso do teste"></progress><form id="quiz-form"><fieldset><legend id="quiz-title" tabindex="-1">${e(question.title)}</legend><p class="quiz-hint">${e(question.hint)}</p><div class="quiz-options">${question.options.map(([option, title, detail]) => `<label class="quiz-option"><input type="radio" name="quiz-answer" value="${e(option)}" required ${value === option ? 'checked' : ''}><span class="radio-visual" aria-hidden="true"></span><span><strong>${e(title)}</strong><small>${e(detail)}</small></span></label>`).join('')}</div></fieldset><div class="quiz-controls"><button type="button" class="text-link quiz-back" data-quiz-back ${quizStep === 0 ? 'hidden' : ''}>Voltar</button><span class="quiz-step-caption">Seu plano começa conhecendo você.</span><button type="submit" class="btn btn-primary" ${value ? '' : 'disabled'}>${quizStep === questions.length - 1 ? 'Ver meu resultado' : 'Continuar'}</button></div></form>`;
  if (focus) $('#quiz-title').focus({ preventScroll: true });
  quizContent.scrollTop = 0;
}

function reportText(profile) {
  const date = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  return `TURMA IDEAL ÁUREA | SEU PONTO DE PARTIDA\n${date}\n\n${profile.headline}\n\nPREPARAÇÃO INDICADA\n${profile.course.name}\n${profile.reason}\n\nSUA PRIORIDADE\n${profile.priority}\n\nPRIMEIROS PASSOS\n${profile.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\nSUGESTÃO DE BLOCO DIÁRIO (${profile.minutes} MINUTOS)\n${profile.blocks.map(([label, minutes]) => `${label}: ${minutes} minutos`).join('\n')}\nAumente os blocos aos poucos e ajuste os dias de estudo à sua rotina.\n\nFORMATO\n${profile.format}\n\nSUAS RESPOSTAS\n${questions.map(q => `${q.title} ${q.options.find(([v]) => v === answers[q.id])[1]}`).join('\n')}\n\n${profile.note}\n\nÁurea Pré-Vestibular | Turmas 2027\nWhatsApp: (38) 3213-3244\nInstagram: @aureavestibulares\n`;
}

function drawResult() {
  lastProfile = getProfile(answers);
  const p = lastProfile;
  quizContent.innerHTML = `<div class="quiz-result"><span class="eyebrow">SEU RESULTADO ESTÁ PRONTO</span><h2 id="quiz-title" tabindex="-1">${e(p.headline)}</h2><p class="quiz-result-intro">Sua trajetória é única. Esta é uma sugestão de ponto de partida para conversar com a equipe.</p><div class="result-course theme-${p.course.theme}"><span>PREPARAÇÃO INDICADA PARA O SEU OBJETIVO</span><h3>${e(p.course.name)}</h3><p>${e(p.reason)}</p><a href="/turmas/${p.course.id}/">Conhecer esta turma</a></div><div class="result-priority"><span class="mini-label">SUA PRIORIDADE AGORA</span><h3>${e(p.priority)}</h3><ol>${p.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol></div><div class="result-routine"><h3>Um bloco possível para começar</h3><p>Sugestão de ${p.minutes} minutos, respeitando o tempo que você informou.</p><div class="routine-blocks">${p.blocks.map(([label, minutes]) => `<div><strong>${minutes}<span> min</span></strong><span>${e(label)}</span></div>`).join('')}</div><p class="fine-print">Aumente os blocos aos poucos e ajuste os dias de estudo à sua rotina.</p></div><p class="result-format">${e(p.format)}</p><div class="result-actions"><a class="btn btn-primary" href="/contato/?turma=${p.course.id}">Conversar sobre minha preparação</a><button class="btn btn-outline" data-download-report>Baixar meu relatório</button><button class="text-link" data-print-report>Imprimir ou salvar em PDF</button></div><p class="fine-print result-note">${e(p.note)}</p><p class="fine-print">Depois da matrícula, o <a href="/raio-x/">Raio-X Áurea</a> faz o diagnóstico das suas bases e monta uma agenda de 30 dias.</p><button class="text-link quiz-restart" data-restart-quiz>Refazer o teste</button></div>`;
  $('#quiz-title').focus({ preventScroll: true });
  quizContent.scrollTop = 0;
}

function openQuiz(opener) {
  if (dialog.open) return;
  closeMenu();
  $$('.nav-dropdown[open]').forEach(item => { item.open = false; });
  previousFocus = opener;
  quizStep = 0;
  answers = {};
  lastProfile = undefined;
  drawQuestion(false);
  dialog.showModal();
  document.body.classList.add('modal-open');
  $('#quiz-title').focus({ preventScroll: true });
}

// Busca nas páginas públicas do próprio site. Os termos ficam no navegador.
const searchDialog = $('#search-dialog');
const searchInput = $('#site-search-input');
const searchResults = $('#site-search-results');
const searchStatus = $('#site-search-status');
let searchIndexPromise;
let searchSequence = 0;
let searchOpener;
const searchSuggestions = searchResults.innerHTML;

function openSearch(opener) {
  if (searchDialog.open || dialog.open) return;
  closeMenu();
  $$('.nav-dropdown[open]').forEach(item => { item.open = false; });
  searchOpener = opener;
  searchInput.value = '';
  searchResults.innerHTML = searchSuggestions;
  searchStatus.textContent = 'Digite para encontrar páginas e materiais.';
  searchDialog.showModal();
  document.body.classList.add('modal-open');
  searchInput.focus();
}
$$('[data-open-search]').forEach(button => button.addEventListener('click', () => openSearch(button)));
$('[data-close-search]').addEventListener('click', () => searchDialog.close());
searchDialog.addEventListener('close', () => {
  searchSequence += 1;
  searchInput.value = '';
  searchResults.innerHTML = searchSuggestions;
  document.body.classList.remove('modal-open');
  searchOpener?.focus({ preventScroll: true });
});
searchDialog.addEventListener('click', event => {
  if (event.target !== searchDialog) return;
  const bounds = searchDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) searchDialog.close();
});
$('#site-search-form').addEventListener('submit', event => event.preventDefault());
searchInput.addEventListener('input', async () => {
  const sequence = ++searchSequence;
  const query = searchInput.value.trim();
  if (query.length < 2) {
    searchResults.innerHTML = searchSuggestions;
    searchStatus.textContent = query ? 'Digite pelo menos duas letras para buscar.' : 'Digite para encontrar páginas e materiais.';
    return;
  }
  searchStatus.textContent = 'Buscando nas páginas do Áurea…';
  try {
    searchIndexPromise ||= fetch('/search-index.json').then(response => {
      if (!response.ok) throw new Error('Índice indisponível');
      return response.json();
    }).catch(error => { searchIndexPromise = undefined; throw error; });
    const index = await searchIndexPromise;
    if (sequence !== searchSequence || !searchDialog.open) return;
    const results = searchPages(index, query).filter(item => item.path.startsWith('/') && !item.path.startsWith('//'));
    searchStatus.textContent = `${results.length} ${results.length === 1 ? 'página encontrada' : 'páginas encontradas'}`;
    searchResults.innerHTML = results.length ? results.map(item => `<a class="search-result" href="${e(item.path)}"><span>${e(item.category)}</span><h3>${e(item.label)}</h3><p>${e(item.description)}</p></a>`).join('') : '<div class="search-empty"><h3>Vamos tentar outro caminho?</h3><p>Experimente palavras como Enem, equipe, redação ou planejamento.</p><a class="text-link" href="/duvidas/">Explorar a central de dúvidas</a></div>';
  } catch {
    if (sequence !== searchSequence) return;
    searchStatus.textContent = 'A busca não pôde ser carregada agora.';
    searchResults.innerHTML = searchSuggestions;
  }
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !dialog.open) {
    event.preventDefault();
    openSearch($('[data-open-search]'));
  }
});

$$('[data-open-quiz]').forEach(button => button.addEventListener('click', () => openQuiz(button)));
$('[data-close-quiz]').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  document.body.classList.remove('printing-report');
  $('#print-report')?.remove();
  quizContent.replaceChildren();
  answers = {};
  lastProfile = undefined;
  previousFocus?.focus({ preventScroll: true });
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
quizContent.addEventListener('change', event => {
  if (event.target.name !== 'quiz-answer') return;
  const question = questions[quizStep];
  if (!question.options.some(([value]) => value === event.target.value)) return;
  answers[question.id] = event.target.value;
  $('button[type="submit"]', quizContent).disabled = false;
});
quizContent.addEventListener('submit', event => {
  event.preventDefault();
  if (!answers[questions[quizStep].id]) return;
  if (quizStep < questions.length - 1) { quizStep += 1; drawQuestion(); } else drawResult();
});
quizContent.addEventListener('click', event => {
  if (event.target.closest('[data-quiz-back]') && quizStep > 0) { quizStep -= 1; drawQuestion(); }
  if (event.target.closest('[data-restart-quiz]')) { quizStep = 0; answers = {}; lastProfile = undefined; drawQuestion(); }
  if (event.target.closest('[data-download-report]') && lastProfile) {
    const blob = new Blob([reportText(lastProfile)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'minha-turma-ideal-aurea.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    toast('Seu relatório foi preparado para download.');
  }
  if (event.target.closest('[data-print-report]') && lastProfile) {
    let printReport = $('#print-report');
    if (!printReport) { printReport = document.createElement('article'); printReport.id = 'print-report'; document.body.append(printReport); }
    const p = lastProfile;
    printReport.innerHTML = `<img src="/assets/brand/logo-blue.svg" alt="Áurea" width="190" height="42"><h1>Turma ideal Áurea</h1><h2>${e(p.headline)}</h2><h3>Preparação indicada: ${e(p.course.name)}</h3><p>${e(p.reason)}</p><h3>Sua prioridade: ${e(p.priority)}</h3><ol>${p.steps.map(step => `<li>${e(step)}</li>`).join('')}</ol><h3>Sugestão de bloco diário: ${p.minutes} minutos</h3><ul>${p.blocks.map(([label, minutes]) => `<li>${e(label)}: ${minutes} minutos</li>`).join('')}</ul><p>${e(p.format)}</p><h3>Seu ponto de partida</h3>${questions.map(q => `<p><strong>${e(q.title)}</strong><br>${e(q.options.find(([v]) => v === answers[q.id])[1])}</p>`).join('')}<p>${e(p.note)}</p><p>Áurea Pré-Vestibular • Turmas 2027<br>WhatsApp: (38) 3213-3244 • @aureavestibulares</p>`;
    document.body.classList.add('printing-report');
    window.print();
  }
});
window.addEventListener('afterprint', () => { document.body.classList.remove('printing-report'); $('#print-report')?.remove(); });
$$('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));

// O formulário prepara o texto, mas só o usuário pode enviá-lo no canal oficial.
const contactForm = $('#contact-form');
if (contactForm) {
  const params = new URLSearchParams(window.location.search);
  const courseSelect = $('#contact-course');
  const planSelect = $('#contact-plan');
  if (courses.some(c => c.id === params.get('turma'))) courseSelect.value = params.get('turma');
  if (plans.some(p => p.id === params.get('pacote'))) planSelect.value = params.get('pacote');
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const course = courses.find(c => c.id === courseSelect.value);
    const plan = plans.find(p => p.id === planSelect.value);
    const note = $('#contact-note').value.trim().slice(0, 1200);
    const message = `Olá! Quero conhecer as preparações 2027 do Áurea.\n\n${course ? `Turma de interesse: ${course.name}.` : 'Gostaria de ajuda para escolher minha turma.'}\n${plan ? `Pacote de interesse: ${plan.name}.` : 'Quero entender os pacotes disponíveis.'}\n\n${note || 'Podem me informar os valores, os serviços incluídos e as condições de matrícula?'}`;
    $('#contact-message').value = message;
    $('#contact-send').href = contactUrl(message);
    $('#contact-result').hidden = false;
    contactForm.hidden = true;
    $('#contact-send').focus({ preventScroll: true });
  });
  $('[data-edit-contact]').addEventListener('click', () => {
    $('#contact-result').hidden = true;
    contactForm.hidden = false;
    courseSelect.focus({ preventScroll: true });
  });
  $('[data-copy-message]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#contact-message').value);
      toast('Mensagem copiada. Você pode colar no atendimento.');
    } catch {
      $('#contact-message').focus();
      $('#contact-message').select();
      toast('Selecione e copie a mensagem para levar ao atendimento.');
    }
  });
}

// Título da inicial com os nomes das turmas em rotação.
const rotator = $('[data-rotator]');
if (rotator && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = $$('.rotator-word', rotator);
  let current = 0;
  setInterval(() => {
    if (document.hidden) return;
    const leaving = words[current];
    leaving.classList.remove('is-active');
    leaving.classList.add('is-leaving');
    setTimeout(() => leaving.classList.remove('is-leaving'), 700);
    current = (current + 1) % words.length;
    words[current].classList.add('is-active');
  }, 2200);
}

// Fundos animados dos cards de escolha, carregados só quando existem na página.
if ($('[data-shader]')) import('./shader-cards.mjs').then(module => module.initShaderCards()).catch(() => {});
