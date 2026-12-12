// Blocos da página de matrículas 2027 (copy "Áurea Pré-Vestibular 2027").
import { site, courses, plans, pricing, installments, mentors, testimonials, weeklyLive, team, enrollMessage, campaignActive, contactUrl, iaraUrl, checkoutUrl, personUrl } from './data.mjs';
import { e, icon } from './components.mjs';
import { approvedPosts } from './approved-list.mjs';

export const courseCopy = {
  'enem-med': {
    kicker: 'TURMA 2027', words: 'ENEM MED',
    tagline: 'Matrícula feita, preparação imediata!',
    sub: 'Juntos até os últimos dias de preparação.',
    lead: 'Um ecossistema construído para você chegar no Enem 2027 com uma preparação focada nas suas dificuldades e com acompanhamento do seu desempenho quinzenalmente.',
    facts: [['Início da preparação', 'Imediato'], ['Início das aulas', '1º de fevereiro']],
    platform: 'Plataforma Enem Med',
    services: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Videoaulas', 'Aulas online quinzenais (também presenciais)', 'Cursos de Redação e Matemática semanal (online ou presenciais)', '6 simulados completos e 6 simulados compactos', 'Capítulos de conteúdo teórico em todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Fala Áurea Enem Med: Geopolítica e Repertório de Redação (podcast semanal)', 'Relatórios Enem Med: relatórios semanais de desempenho', 'Sistema de Preparação Diária em Plataforma (6 horas por dia)', 'Correção de Redação com professor: 1x por semana (modelo Enem)', 'Correção de Redação com IA: 2x por semana (modelo Enem)', 'Lives quinzenais de orientação de estudos e acompanhamento de turmas', 'Mentora MED: mentorias mensais de planejamento de estudos, método e desempenho em simulados', 'Banco com 200 mil questões e gerador de testes', 'Revisa Enem 30 dias'],
  },
  'unimontes-pro': {
    kicker: 'TURMA 2027', words: 'UNIMONTES PRÓ',
    tagline: 'Matrícula feita, preparação imediata!',
    sub: 'Juntos até os últimos dias de preparação para a Unimontes.',
    lead: 'Um ecossistema construído para você se adequar à realidade do maior vestibular de Minas Gerais e conquistar a sua vaga!',
    facts: [['Início da preparação', 'Imediato'], ['Início das aulas', '1º de março']],
    platform: 'Plataforma Unimontes Pró',
    services: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Videoaulas', 'Preparação nas 4 áreas Unimontes: Biológicas, Humanas, Exatas e Sociais', 'Cursos de Redação e Matemática semanal (online ou presenciais)', '6 simulados completos e 6 simulados compactos', 'Capítulos de conteúdo teórico em todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Fala Áurea Unimontes: Geopolítica e Repertório de Redação (podcast semanal)', 'Relatórios Unimontes Pró: relatórios semanais de desempenho', 'Sistema de Preparação Diária em Plataforma (4 horas por dia)', 'Correção de Redação com professor: 1x por semana (modelo Unimontes)', 'Correção de Redação com IA: 2x por semana (modelo Unimontes)', 'Lives quinzenais de orientação de estudos e acompanhamento de turmas', 'Mentora UNI: mentorias mensais de planejamento de estudos, método e desempenho em simulados', 'Banco com 200 mil questões e gerador de testes', 'Revisa Unimontes 30 dias'],
  },
  'mix-enem-unimontes': {
    kicker: 'TURMA 2027', words: 'MIX ENEM + UNIMONTES',
    tagline: 'Todo o pacote Enem e Unimontes.',
    sub: 'Um planejamento combinado para as duas preparações.',
    lead: 'Calendário especial com dias de foco no Enem e dias de foco na Unimontes 2027, e mentorias LigaMed com atendimento individualizado e quinzenal com a mentora Bárbara, aprovada em 10 cursos de Medicina pelo Brasil.',
    facts: [['Calendário', 'Enem + Unimontes'], ['Mentoria', 'LigaMed quinzenal']],
    platform: 'Plataforma Mix Enem + Unimontes',
    services: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Videoaulas', 'Aulas online quinzenais (também presenciais)', 'Cursos de Redação e Matemática semanal (online ou presenciais)', '12 simulados completos e 12 simulados compactos', 'Capítulos de conteúdo teórico em todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Fala Áurea: Geopolítica e Repertório de Redação (podcast semanal)', 'Relatórios semanais de desempenho', 'Sistema de Preparação Diária em Plataforma (6 horas por dia Enem e 4 horas Unimontes)', 'Correção de Redação com professor: 1x por semana', 'Correção de Redação com IA: 2x por semana', 'Lives quinzenais de orientação de estudos e acompanhamento de turmas', 'Mentora LigaMed: mentorias mensais de planejamento de estudos, método e desempenho em simulados', 'Banco com 200 mil questões e gerador de testes', 'Revisa Enem 30 dias e Revisa Unimontes 30 dias'],
  },
  'ufvjm-pro': {
    kicker: 'TURMA 2027', words: 'UFVJM PRÓ',
    tagline: 'Matrícula feita, preparação imediata!',
    sub: 'Juntos até os últimos dias de preparação.',
    lead: 'Um ecossistema construído para você chegar na UFVJM 2027 com uma preparação focada nas suas dificuldades e com acompanhamento do seu desempenho quinzenalmente. Aqui você se prepara e sabe em que precisa melhorar e como investir o seu tempo de preparação.',
    facts: [['Início da preparação', 'Imediato'], ['Pacotes', 'Infinity e Smart Digital']],
    platform: 'Plataforma UFVJM Pró',
    services: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Videoaulas', '3 simulados completos', 'Capítulos de conteúdo teórico em todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Fala Áurea: Geopolítica e Repertório de Redação (podcast semanal)', 'Relatórios semanais de desempenho', 'Correção de Redação com IA: 2x por semana (modelo Enem)', 'Mentora MED: mentorias mensais de planejamento de estudos e acompanhamento metodológico e de desempenho de simulados', 'Banco com 200 mil questões e gerador de testes'],
  },
  redacao: {
    kicker: 'CURSO DE REDAÇÃO', words: 'REDAÇÃO',
    tagline: 'Com o professor Alysson Luiz.',
    sub: 'Escreva toda semana e receba a correção.',
    lead: 'Curso específico de Redação para vestibulares e concursos. Aula ao vivo semanal, presencial e online, com correção com professor e com IA toda semana.',
    facts: [['Aulas', 'Quintas, 17h–19h'], ['Formato', 'Presencial e online']],
    platform: 'Plataforma de Redação',
    services: ['Relatório de Estudos e Perfil Preparatório', 'Videoaulas de Redação', 'Aula ao vivo com Alysson: quintas, das 17h às 19h (presencial e online)', '4 simulados completos de Redação', 'Capítulos de conteúdo teórico de Redação', 'Fala Áurea em Repertório de Redação (podcast semanal)', 'Correção de Redação com professor: 1x por semana', 'Correção de Redação com IA: 2x por semana'],
  },
  matematica: {
    kicker: 'CURSO DE MATEMÁTICA', words: 'MATEMÁTICA',
    tagline: 'Com o professor Hamilton Vinícius.',
    sub: 'Base, prática e segurança para a prova.',
    lead: 'Curso específico de Matemática para vestibulares e concursos. Aula ao vivo semanal, presencial e online, com banco de 200 mil questões para praticar.',
    facts: [['Aulas', 'Quartas, 14h–17h'], ['Formato', 'Presencial e online']],
    platform: 'Plataforma de Matemática',
    services: ['Relatório de Estudos e Perfil Preparatório', 'Videoaulas de Matemática', 'Aula ao vivo com Hamilton: quartas, das 14h às 17h (presencial e online)', '4 simulados completos de Matemática', 'Capítulos de conteúdo teórico de Matemática', 'Banco com 200 mil questões e gerador de testes'],
  },
};

const enrollUrl = (course, plan) => contactUrl(course && plan
  ? `Olá! Gostaria de marcar um atendimento para matrícula na turma ${course.name}, pacote ${plan.name}.`
  : course ? `Olá! Gostaria de marcar um atendimento para matrícula na turma ${course.name}.` : enrollMessage);
const external = 'target="_blank" rel="noopener noreferrer"';
export const enrollButton = (label = 'Marcar atendimento', cls = 'btn-orange', course, plan) => `<a class="btn ${cls}" href="${e(enrollUrl(course, plan))}" ${external}>${icon('whatsapp')}<span>${e(label)}</span></a>`;
const fromPrice = id => Object.values(pricing[id]).map(([cash]) => cash).sort((a, b) => parseFloat(a.replace('.', '').replace(',', '.')) - parseFloat(b.replace('.', '').replace(',', '.')))[0];
const sectionHead = (eyebrow, title, text = '') => `<div class="lp-head"><span class="eyebrow">${e(eyebrow)}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;

export function heroSection() {
  const words = ['ENEM MED.', 'UNIMONTES PRÓ.', 'ENEM + UNIMONTES.', 'UFVJM PRÓ.', 'MEDICINA.', 'REDAÇÃO.', 'MATEMÁTICA.'];
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  return `<section class="lp-hero"><div class="container lp-hero-grid">
    <div class="lp-hero-copy"><span class="eyebrow">ÁUREA PRÉ-VESTIBULAR • 2027</span>
      <h1><span class="sr-only">Um ecossistema de preparação para Enem Med, Unimontes Pró, Enem + Unimontes, UFVJM Pró, Medicina, Redação e Matemática.</span><span aria-hidden="true">UM ECOSSISTEMA<br>DE PREPARAÇÃO PARA</span><span class="rotator" data-rotator aria-hidden="true"><span class="rotator-sizer">${longest}</span>${words.map((w, i) => `<span class="rotator-word${i ? '' : ' is-active'}">${w}</span>`).join('')}</span></h1>
      <p class="lp-hero-lead">Com tudo que você precisa para ser o próximo aprovado.</p>
      <div class="lp-actions"><a class="btn btn-white" href="#turmas">Escolher minha turma</a>${enrollButton('Marcar atendimento', 'btn-orange')}</div>
    </div>
    <div class="lp-hero-photo"><img src="/assets/images/estudante.webp" alt="Estudante do Áurea fazendo anotações ao lado do computador" width="1400" height="933" fetchpriority="high">
      ${testimonials[0] ? `<figure class="lp-hero-quote"><blockquote>“${e(testimonials[0].quote)}”</blockquote><figcaption><strong>${e(testimonials[0].name)}</strong> ${e(testimonials[0].result)}</figcaption></figure>` : `<div class="lp-hero-quote"><span class="eyebrow">FALA, PRÓXIMO APROVADO</span><p>A trajetória é sua. A gente constrói com você.</p></div>`}
    </div>
  </div>
  <nav class="container lp-quick" aria-label="Atalhos da matrícula">
    <a href="#turmas"><span>01</span><strong>Turmas</strong><small>Enem, Unimontes, Mix, Redação e Matemática</small>${icon('chevron')}</a>
    <a href="#pacotes"><span>02</span><strong>Pacotes e valores</strong><small>Infinity, Select, Smart e Experiência Híbrida</small>${icon('chevron')}</a>
    <a href="#condicoes"><span>03</span><strong>Condições</strong><small>${campaignActive() ? '33% de desconto até 31/12' : 'À vista ou em 6 parcelas'}</small>${icon('chevron')}</a>
  </nav></section>`;
}

export function approvedSection() {
  const card = ([name, course, school, code]) => `<li><a href="https://www.instagram.com/p/${code}/" target="_blank" rel="noopener noreferrer" tabindex="-1"><img src="/assets/images/aprovados/${code}.webp" alt="${e(name)}, aprovação em ${e(course)}${school ? ` (${e(school)})` : ''}" width="440" height="440" loading="lazy" decoding="async"></a></li>`;
  const rows = [approvedPosts.filter((_, i) => i % 2 === 0), approvedPosts.filter((_, i) => i % 2 === 1)];
  return `<section class="lp-section lp-approved" id="aprovados"><div class="container lp-approved-head">${sectionHead('FALA, APROVADO', 'O PRÓXIMO<br><span class="text-blue">PODE SER VOCÊ.</span>')}<a class="text-link" href="${site.instagram}" target="_blank" rel="noopener noreferrer">Ver todos no Instagram</a></div>
    <div class="marquee" aria-label="Alunos aprovados do Áurea">${rows.map((row, r) => `<div class="marquee-row${r ? ' is-reverse' : ''}"><ul class="marquee-track">${row.map(card).join('')}</ul><ul class="marquee-track" aria-hidden="true">${row.map(card).join('').replaceAll(' alt="', ' data-alt="').replaceAll('<img ', '<img alt="" ')}</ul></div>`).join('')}</div></section>`;
}

export function ecosystemSection() {
  const freedoms = [
    ['clock', 'Qual o seu melhor horário para assistir aulas?', 'Então, assista nesse horário!'],
    ['target', 'Quantas questões você deve resolver por dia ou por semana?', 'Então, resolva em nosso sistema!'],
    ['chart', 'Seu desempenho mudou?', 'Mude o seu planejamento junto com ele.'],
    ['compass', 'Fez um simulado?', 'Reorganize a sua forma de estudar e as suas estratégias a partir dele.'],
  ];
  return `<section class="lp-section lp-eco" id="ecossistema"><div class="container lp-eco-grid">
    <div>${sectionHead('AFINAL, O QUE É UM', 'ECOSSISTEMA<br><span class="text-orange">DE PREPARAÇÃO?</span>')}
      <p class="lp-eco-lead">Não somos um pré-vestibular tradicional, em que você se matricula, assiste aula todo dia, faz um simulado por mês e segue assim de fevereiro a novembro.</p>
      <p class="lp-eco-lead"><strong>Acreditamos que cada aluno deve ter o seu próprio cursinho. Montado para você e por você.</strong></p>
      <button class="btn btn-primary" data-open-quiz>Faça seu primeiro teste em 5 minutos</button>
      <p class="fine-print">Gratuito, sem cadastro. Você recebe um relatório com o seu perfil de estudo.</p>
    </div>
    <div class="lp-eco-list">${freedoms.map(([ic, q, a]) => `<div>${icon(ic)}<p><strong>${e(q)}</strong> ${e(a)}</p></div>`).join('')}
      <p class="lp-eco-sign">Crie uma trilha que seja sua, em vez de se adaptar ao que o cursinho deseja. A trajetória é sua, guiada por um ecossistema que tem tudo.</p>
    </div></div></section>`;
}

export function inclusionsSection() {
  const items = [['laptop', 'Aulas online e ao vivo'], ['target', 'Simulados e materiais exclusivos'], ['book', 'Capítulos teóricos de todos os conteúdos'], ['folder', 'Fichas-resumo ao final de cada aula'], ['chart', 'Relatórios de desempenho semanal'], ['people', 'Mentorias individuais'], ['headphones', 'Lives de orientação e acompanhamento'], ['compass', 'Ambiente de estudos presencial'], ['calendar', 'Revisão final pré-prova']];
  return `<section class="lp-section lp-inclusions"><div class="container">${sectionHead('ENEM E UNIMONTES', 'ESTUDE PARA OS PRINCIPAIS<br><span class="text-blue">VESTIBULARES DO PAÍS.</span>', 'Preparação digital e apoio presencial, com absolutamente tudo que você precisa para conquistar a sua vaga.')}
    <ul class="lp-chips">${items.map(([ic, label]) => `<li>${icon(ic)}<span>${e(label)}</span></li>`).join('')}<li class="lp-chip-more"><span>E muito mais!</span></li></ul>
    <p class="lp-inclusions-note">Preparação individualizada, da sua matrícula até a última semana de aulas.</p></div></section>`;
}

export function raioXSection() {
  const steps = [
    ['01', 'Turma ideal', 'Em 5 minutos, descubra a turma ideal para você e receba um relatório.', '<button class="text-link" data-open-quiz>Fazer agora</button>'],
    ['02', 'Pré-teste diagnóstico', 'Logo após a matrícula, veja o que você já domina em teoria e conteúdos de base.', ''],
    ['03', 'Seu Raio-X', 'O que nivelar, o que revisar e o que já está firme, com o peso de cada base no seu ano.', ''],
    ['04', '30 dias de preparação', 'Uma agenda individual com aulas, questões e revisões, antes mesmo das aulas começarem.', ''],
  ];
  return `<section class="lp-section lp-raiox" id="raio-x"><div class="container">
    <div class="lp-raiox-top">${sectionHead('AO MATRICULAR, COMECE A SE PREPARAR AGORA', 'RAIO X<br><span class="text-orange">ÁUREA.</span>', 'Não deixe para fevereiro. Dedique alguns minutos do seu dia para construir as bases do seu sonho: o seu diagnóstico de preparação fica pronto antes das aulas começarem.')}</div>
    <ol class="lp-steps">${steps.map(([n, t, d, a]) => `<li><span class="lp-step-n">${n}</span><h3>${e(t)}</h3><p>${e(d)}</p>${a}</li>`).join('')}</ol>
    <div class="lp-raiox-cta"><a class="btn btn-orange" href="/raio-x/">Conhecer o Raio-X</a>${site.raioX ? `<a class="text-link" href="${e(site.raioX)}">Já sou aluno: entrar no Raio-X</a>` : ''}</div></div></section>`;
}

export function shaderCourseCard(course) {
  const copy = courseCopy[course.id];
  return `<a class="shader-card" href="/turmas/${course.id}/" data-shader="${course.id}">
    <canvas class="shader-canvas" aria-hidden="true"></canvas><span class="shader-fallback theme-${course.theme}" aria-hidden="true"></span>
    <span class="shader-card-body"><span class="shader-kicker">${e(copy.kicker)}</span><strong class="shader-title">${e(copy.words)}</strong><span class="shader-text">${e(copy.tagline)} ${e(copy.sub)}</span>
      <span class="shader-facts">${copy.facts.map(([k, v]) => `<span><small>${e(k)}</small>${e(v)}</span>`).join('')}</span>
      <span class="shader-foot"><span class="shader-price"><small>a partir de</small>R$ ${fromPrice(course.id)}</span><span class="shader-go">Ver turma ${icon('chevron')}</span></span></span></a>`;
}

export function coursesSection() {
  return `<section class="lp-section lp-courses" id="turmas"><div class="container">${sectionHead('TURMAS 2027', 'ESCOLHA A SUA<br><span class="text-blue">TURMA.</span>', 'Clique na turma ou no curso para ver tudo o que está incluído, os pacotes e os valores.')}
    <div class="shader-grid">${courses.map(shaderCourseCard).join('')}</div></div></section>`;
}

export function priceTable(course, { heading = true } = {}) {
  const rows = plans.filter(p => pricing[course.id][p.id]);
  const isSpecific = course.category.includes('especificos');
  return `<div class="price-table">${heading ? `<h3 class="price-table-title">${e(course.name)}</h3>` : ''}${rows.map(p => {
    const [cash, part] = pricing[course.id][p.id];
    const featured = p.id === 'infinity';
    return `<article class="price-row${featured ? ' is-featured' : ''}"${featured ? ` data-shader="infinity"` : ''}>${featured ? '<canvas class="shader-canvas" aria-hidden="true"></canvas>' : ''}
      <div class="price-name">${featured ? '<span class="price-badge">Recomendado</span>' : ''}<h4>${isSpecific ? (p.id === 'hybrid' ? 'Turma presencial' : 'Turma online') : `Pacote ${e(p.name)}`}</h4><p>${e(isSpecific ? (p.id === 'hybrid' ? 'Aulas presenciais no Áurea, com todas as soluções do curso digital.' : 'Aulas ao vivo online, com videoaulas e todas as soluções do curso.') : course.planNotes?.[p.id] || p.key)}</p>${isSpecific && course.startISO ? `<span class="price-count">Turma extensiva • início ${course.startISO.slice(8, 10)}/${course.startISO.slice(5, 7)}</span>` : ''}${!isSpecific && p.id !== 'hybrid' && !course.planNotes ? `<span class="price-count">${p.count} ${e(p.label)}</span>` : ''}</div>
      <div class="price-cash"><small>À vista</small><strong>R$ ${cash}</strong></div>
      <div class="price-part"><small>ou parcelado</small><strong>${installments}x R$ ${part}</strong></div>
      <div class="price-actions">${checkoutUrl(course.id, p.id) ? `<a class="btn ${featured ? 'btn-white' : 'btn-primary'}" href="${e(checkoutUrl(course.id, p.id))}">Matricular agora</a>` : ''}<a class="price-wa" href="${e(enrollUrl(course, p))}" ${external}>${icon('whatsapp')}<span>Tirar dúvidas no WhatsApp</span></a></div></article>`;
  }).join('')}</div>`;
}

export function packagesSection({ courseId = '' } = {}) {
  const list = courseId ? courses.filter(c => c.id === courseId) : courses;
  return `<section class="lp-section lp-packages" id="pacotes"><div class="container">${sectionHead('TABELA DE INVESTIMENTOS 2027', '4 PACOTES<br><span class="text-blue">PARA CADA TURMA.</span>', 'Você decide quanto pode investir e quais são as principais soluções para a sua preparação.')}
    <div class="plan-explain">${plans.map(p => `<article class="${p.id === 'infinity' ? 'is-featured' : ''}"><span class="plan-explain-tag">${e(p.tag)}</span><h3>${e(p.name)}</h3><p>${e(p.description)}</p>${p.id !== 'hybrid' ? `<strong>${p.count} <small>${e(p.label)}</small></strong>` : `<strong>Digital <small>+ presencial</small></strong>`}</article>`).join('')}</div>
    ${list.length > 1 ? `<div class="price-switch" data-tab-group="prices"><div class="portal-tabs price-tabs" role="tablist" aria-label="Escolha a turma para ver os valores">${list.map((c, i) => `<button id="price-tab-${c.id}" role="tab" data-tab="preco-${c.id}" aria-controls="preco-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}">${e(c.name)}</button>`).join('')}</div>${list.map((c, i) => `<div id="preco-${c.id}" role="tabpanel" aria-labelledby="price-tab-${c.id}" ${i ? 'hidden' : ''}>${priceTable(c, { heading: false })}${c.category.includes('especificos') ? '<p class="price-note">Redação e Matemática são cursos extensivos e separados, com o mesmo valor: turma online ou turma presencial (a presencial tem valor maior). Quer fazer os dois? Pergunte no atendimento.</p>' : ''}</div>`).join('')}</div>` : priceTable(list[0], { heading: false })}
  </div></section>`;
}

export function conditionsSection() {
  const active = campaignActive();
  return `<section class="lp-conditions" id="condicoes"><div class="container lp-conditions-inner">
    <div class="lp-conditions-copy">${active ? `<span class="lp-big-percent">33<span>%</span></span><div><span class="eyebrow">MATRÍCULAS ANTECIPADAS ATÉ ${e(site.campaign.deadlineLabel.replace(' de 2026', '').toUpperCase())}</span><h2>COM 33% DE DESCONTO.</h2>` : '<div><span class="eyebrow">CONDIÇÕES DE MATRÍCULA</span><h2>COMECE AGORA.</h2>'}
      <p>Faça agora a sua matrícula, comece o seu planejamento e a sua preparação de forma imediata, e inicie a sua trajetória para conquistar a vaga dos seus sonhos.</p>
      <ul class="lp-conditions-list">${active ? `<li>${icon('check')} Cupom <strong>${e(site.campaign.coupon)}</strong> no checkout: ${site.campaign.discount}% em qualquer turma</li>` : ''}<li>${icon('check')} À vista ou em ${installments} parcelas</li><li>${icon('check')} Preparação imediata após a matrícula</li><li>${icon('check')} Atendimento individual com Manu e Duda, do comercial</li></ul></div></div>
    <div class="lp-conditions-cta">${enrollButton('Marcar atendimento no WhatsApp', 'btn-white')}<span>Resposta da equipe comercial no horário de atendimento.</span></div>
  </div></section>`;
}

export function mentorsSection() {
  return `<section class="lp-section lp-mentors" id="mentorias"><div class="container">${sectionHead('MENTORIA INDIVIDUAL • EXCLUSIVA DO INFINITY', 'SEU MENTOR<br><span class="text-blue">CONHECE OS CAMINHOS.</span>', 'Três mentorias exclusivas, cada uma com a especialidade do seu mentor. Mentoria no Áurea é sempre individual.')}
    <div class="lp-mentor-grid">${mentors.map(m => `<article class="lp-mentor theme-${m.theme}"><div class="lp-mentor-top">${m.photo ? `<img class="lp-mentor-photo" src="${e(m.photo)}" alt="Foto de ${e(m.name)}, ${e(m.role.toLowerCase())}" width="640" height="640" loading="lazy">` : `<span class="lp-mentor-initials" aria-hidden="true">${m.initials}</span>`}<span class="lp-mentor-area">${e(m.area)}</span></div><blockquote>“${e(m.line)}”</blockquote><h3>${e(m.name)}</h3><p>${e(m.role)}. ${e(m.bio)}</p>${m.whatsapp ? `<a class="lp-mentor-wa" href="${e(personUrl(m.whatsapp, m.name.split(' ')[0]))}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}<span>Conversar com ${e(m.name.split(' ')[0])}</span></a>` : ''}</article>`).join('')}</div></div></section>`;
}

export function weeklyLiveSection() {
  const next = weeklyLive.topic ? `<p class="lp-live-next"><strong>Próximo tema:</strong> ${e(weeklyLive.topic)}${weeklyLive.when ? ` · ${e(weeklyLive.when)}` : ''}</p>` : '<p class="lp-live-next">O tema e o horário de cada semana são divulgados antes no nosso Instagram.</p>';
  return `<section class="lp-live"><div class="container lp-live-inner"><span class="lp-live-dot" aria-hidden="true"></span><div><span class="eyebrow">TODA SEMANA, AO VIVO</span><h2>CONHEÇA NOSSAS SOLUÇÕES PEDAGÓGICAS.</h2><p>Apresentação semanal aberta a todos, no Google Meet e no Instagram, com Hamilton e Alysson.</p>${next}</div><a class="btn btn-outline" href="${site.instagram}" ${external}>${icon('instagram')}<span>Acompanhar no Instagram</span></a></div></section>`;
}

export function spaceSection() {
  return `<section class="lp-section lp-space" id="espaco"><div class="container lp-space-grid">
    <div class="lp-space-photo"><img src="/assets/images/estudante.webp" alt="Aluna estudando no ambiente do Áurea" width="1400" height="933" loading="lazy"></div>
    <div>${sectionHead('EXPERIÊNCIA HÍBRIDA', 'ESTUDE TAMBÉM<br><span class="text-orange">NO ÁUREA.</span>', 'A preparação é digital, mas você não precisa estudar sozinho. No pacote Experiência Híbrida, você usa o nosso ambiente de estudos e participa das lives e dos cursos de Matemática e Redação presenciais.')}
    <a class="text-link" href="#pacotes">Ver valores da Experiência Híbrida</a></div></div></section>`;
}

export function teamCompactSection() {
  return `<section class="lp-section lp-team" id="equipe"><div class="container">${sectionHead('CONHEÇA A NOSSA EQUIPE', 'GENTE QUE<br><span class="text-blue">CAMINHA COM VOCÊ.</span>')}
    <div class="lp-team-grid">${team.map(p => `<article class="${p.assistant ? 'is-assistant' : ''}">${p.photo ? `<img class="lp-team-photo" src="${e(p.photo)}" alt="Foto de ${e(p.name)}" width="640" height="640" loading="lazy">` : `<span class="lp-team-initials" aria-hidden="true">${p.assistant ? icon('spark') : p.initials}</span>`}<div><h3>${e(p.name)}</h3><p>${e(p.role)}${p.discipline ? `<br><small>${e(p.discipline)}</small>` : ''}</p>${p.whatsapp ? `<a class="lp-iara-link" href="${e(personUrl(p.whatsapp, p.firstName))}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Conversar com ${e(p.firstName)}</a>` : ''}${p.assistant ? `<a class="lp-iara-link" href="${e(iaraUrl())}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Tirar dúvida: ${e(site.iaraPhone)}</a>` : ''}</div></article>`).join('')}</div></div></section>`;
}

export function finalCtaSection() {
  return `<section class="lp-final"><div class="container lp-final-inner"><img src="/assets/brand/symbol.svg" alt="" width="72" height="72" aria-hidden="true"><h2>SUA VAGA<br>COMEÇA AQUI.</h2><p>Fale com a Manu e a Duda, do nosso comercial, e escolha a turma e o pacote certos para você.</p><p class="lp-final-iara">Só uma dúvida rápida? <a href="${e(iaraUrl())}" target="_blank" rel="noopener noreferrer">Chame a Iara, nossa assistente 24 horas: ${e(site.iaraPhone)}</a></p><div class="lp-actions">${enrollButton('Marcar atendimento', 'btn-orange')}<a class="btn btn-white" href="#turmas">Ver turmas</a></div></div></section>`;
}
