// Conteúdo editorial centralizado. Os detalhes acadêmicos vêm do briefing 2027.
export const site = {
  name: 'Áurea Pré-Vestibular',
  year: 2027,
  instagram: 'https://www.instagram.com/aureavestibulares/',
  instagramChat: 'https://ig.me/m/aureavestibulares',
  email: 'aureavestibulares@gmail.com',
  // Preencher somente com os destinos oficiais confirmados pela equipe.
  whatsapp: '553832133244',
  // Iara: assistente 24 horas para dúvidas sobre o Áurea.
  iaraWhatsapp: '553884366953', iaraPhone: '(38) 8436-6953',
  studentPortal: '',
  // Raio-X Áurea: sistema dos alunos matriculados (pré-teste + agenda de 30 dias), em endereço próprio.
  // Preencher quando estiver no ar, ex.: 'https://raiox.aureavestibulares.com.br'. Vazio = botão leva ao WhatsApp.
  raioX: '',
  // Checkout de matrícula. Cada turma + pacote vira /aurea/<turma>-<pacote>-2027.
  // A campanha é o cupom site.campaign.coupon, cadastrado no checkout com o mesmo % e a mesma data.
  checkout: 'https://checkoutaurea.vercel.app/aurea',
  domain: 'https://aureavestibulares.com.br',
  metaPixel: '820138179681824', // Pixel da Meta (anúncios)
  campaign: { enabled: true, discount: 33, coupon: 'AUREA33', deadline: '2026-12-31T23:59:59-03:00', deadlineLabel: '31 de dezembro de 2026' },
};

export const courses = [
  {
    id: 'enem-med', name: 'Enem Med', short: 'ENEM MED', theme: 'blue', category: ['enem'],
    eyebrow: 'SEU FOCO NO ENEM', title: ['ENEM', 'MED.'],
    intro: 'O seu objetivo é uma vaga. A sua preparação precisa ter direção.',
    description: 'Um ecossistema para chegar ao Enem 2027 com foco nas suas dificuldades, prática orientada e acompanhamento da sua evolução.',
    cardDescription: 'Sua preparação para o Enem, com estratégia, redação e acompanhamento de perto.',
    audience: 'Para quem busca uma preparação completa para o Enem, incluindo os cursos mais concorridos, como Medicina.',
    start: '1º de fevereiro de 2027', startShort: '01 FEV 2027', startISO: '2027-02-01',
    workload: 'Referência de 6 horas por dia na plataforma, ajustada ao planejamento.',
    mentorship: 'Mentora MED: encontros mensais de planejamento, método e análise dos simulados.',
    complete: '6', compact: '6', correction: 'Modelo Enem', revision: 'Revisa Enem: 30 dias',
    highlights: [['6', 'simulados completos'], ['6', 'simulados compactos'], ['200 mil', 'questões no banco'], ['Semanal', 'correção com professor']],
    features: [
      { title: 'Um começo com direção', icon: 'compass', items: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Preparação imediata após a matrícula', 'Planejamento a partir das suas dificuldades'] },
      { title: 'Conteúdo que vira prática', icon: 'book', items: ['Videoaulas e capítulos teóricos de todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Aulas quinzenais online, também com opção presencial', 'Cursos semanais de Matemática e Redação, online ou presenciais', 'Banco com 200 mil questões e gerador de testes', 'Sistema de preparação diária em plataforma, com referência de 6 horas por dia'] },
      { title: 'Treino no modelo da prova', icon: 'target', items: ['6 simulados completos e 6 simulados compactos', '1 correção de redação por semana com professor, no modelo Enem', '2 correções de redação por semana com IA, no modelo Enem', 'Revisa Enem nos 30 dias anteriores à prova'] },
      { title: 'Acompanhamento de verdade', icon: 'people', items: ['Relatórios semanais de desempenho', 'Acompanhamento quinzenal da preparação', 'Lives quinzenais de orientação e acompanhamento da turma', 'Mentora MED: mentorias mensais de planejamento e método', 'Fala Áurea Enem Med: podcast semanal de Geopolítica e repertório de Redação'] },
    ],
  },
  {
    id: 'unimontes-pro', name: 'Unimontes Pró', short: 'UNIMONTES PRÓ', theme: 'orange', category: ['unimontes'],
    eyebrow: 'FOCO NA SUA VAGA NA UNIMONTES', title: ['UNIMONTES', 'PRÓ.'],
    intro: 'Uma prova com suas particularidades. Uma preparação pensada para ela.',
    description: 'Estude para a Unimontes com um planejamento que considera a sua área, a redação da prova e os pontos em que você precisa evoluir.',
    cardDescription: 'Uma trilha voltada à Unimontes, com preparação nas quatro áreas do vestibular.',
    audience: 'Para quem tem a Unimontes como objetivo e quer estudar de acordo com as exigências desse vestibular.',
    start: '1º de março de 2027', startShort: '01 MAR 2027', startISO: '2027-03-01',
    workload: 'Referência de 4 horas por dia na plataforma, ajustada ao planejamento.',
    mentorship: 'Mentora UNI: encontros mensais de planejamento, método e análise dos simulados.',
    complete: '6', compact: '6', correction: 'Modelo Unimontes', revision: 'Revisa Unimontes: 30 dias',
    highlights: [['4', 'áreas de preparação'], ['6 + 6', 'simulados completos e compactos'], ['200 mil', 'questões no banco'], ['Semanal', 'redação modelo Unimontes']],
    features: [
      { title: 'Sua trajetória, desde o início', icon: 'compass', items: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Preparação imediata após a matrícula', 'Preparação nas áreas Biológicas, Humanas, Exatas e Sociais'] },
      { title: 'Base e aprofundamento', icon: 'book', items: ['Videoaulas e capítulos teóricos de todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Cursos semanais de Matemática e Redação, online ou presenciais', 'Banco com 200 mil questões e gerador de testes', 'Sistema de preparação diária em plataforma, com referência de 4 horas por dia'] },
      { title: 'Prática para a Unimontes', icon: 'target', items: ['6 simulados completos e 6 simulados compactos', '1 correção de redação por semana com professor, no modelo Unimontes', '2 correções de redação por semana com IA, no modelo Unimontes', 'Revisa Unimontes nos 30 dias anteriores à prova'] },
      { title: 'Seu desempenho orienta o caminho', icon: 'people', items: ['Relatórios semanais de desempenho', 'Lives quinzenais de orientação e acompanhamento da turma', 'Mentora UNI: mentorias mensais de planejamento e método', 'Fala Áurea Unimontes: podcast semanal de Geopolítica e repertório de Redação'] },
    ],
  },
  {
    id: 'mix-enem-unimontes', name: 'Mix Enem + Unimontes', short: 'MIX ENEM + UNI', theme: 'dark', category: ['enem', 'unimontes'],
    eyebrow: 'DOIS OBJETIVOS. UMA ESTRATÉGIA.', title: ['ENEM +', 'UNIMONTES.'],
    intro: 'Amplie seus caminhos com uma preparação que conecta as duas provas.',
    description: 'Todos os benefícios de Enem Med e Unimontes Pró em um planejamento combinado, com dias de foco em cada prova e carga de estudos ajustada ao seu perfil.',
    cardDescription: 'As duas preparações em um calendário integrado, com mentorias LigaMed.',
    audience: 'Para quem vai fazer Enem e Unimontes e precisa conciliar as duas preparações com clareza.',
    start: 'Calendário integrado das duas preparações', startShort: 'CALENDÁRIO INTEGRADO',
    workload: 'Referências de 6h para Enem e 4h para Unimontes, distribuídas conforme o calendário e o perfil do aluno.',
    mentorship: 'LigaMed: atendimento individualizado quinzenal e acompanhamento metodológico mensal. Mentora Bárbara, acadêmica de Medicina na Unimontes.',
    complete: '12', compact: '12', correction: 'Enem e Unimontes, conforme o planejamento', revision: 'Revisa Enem + Revisa Unimontes: 30 dias cada',
    highlights: [['2', 'preparações integradas'], ['12 + 12', 'simulados completos e compactos'], ['Quinzenal', 'atendimento LigaMed'], ['200 mil', 'questões no banco']],
    features: [
      { title: 'Um planejamento para duas provas', icon: 'compass', items: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Calendário com dias de foco em Enem e Unimontes', 'Carga de estudos adequada ao perfil do aluno', 'Preparação imediata após a matrícula'] },
      { title: 'O ecossistema das duas turmas', icon: 'book', items: ['Videoaulas e capítulos teóricos de todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Aulas quinzenais online, também com opção presencial', 'Cursos semanais de Matemática e Redação, online ou presenciais', 'Banco com 200 mil questões e gerador de testes', 'Preparação diária em plataforma, com 6h de referência Enem e 4h Unimontes, distribuídas no calendário'] },
      { title: 'Treino com as duas provas no radar', icon: 'target', items: ['12 simulados completos e 12 simulados compactos', '1 correção de redação por semana com professor', '2 correções de redação por semana com IA', 'Revisa Enem e Revisa Unimontes: 30 dias para cada prova'] },
      { title: 'Mentoria LigaMed', icon: 'people', items: ['Atendimento individualizado quinzenal pelo LigaMed', 'Mentora exclusiva: Bárbara, aprovada em 10 cursos de Medicina e acadêmica de Medicina na Unimontes', 'Acompanhamento metodológico e de simulados em mentorias mensais', 'Relatórios semanais de desempenho', 'Lives quinzenais de orientação e acompanhamento', 'Fala Áurea: podcast semanal de Geopolítica e repertório de Redação'] },
    ],
  },
  {
    id: 'ufvjm-pro', name: 'UFVJM Pró', short: 'UFVJM PRÓ', theme: 'blue', category: ['ufvjm'],
    eyebrow: 'FOCO NA SUA VAGA NA UFVJM', title: ['UFVJM', 'PRÓ.'],
    intro: 'Saiba em que precisa melhorar e como investir o seu tempo de preparação.',
    description: 'Um ecossistema construído para você chegar na UFVJM 2027 com uma preparação focada nas suas dificuldades e com acompanhamento do seu desempenho quinzenalmente.',
    cardDescription: 'Sua preparação para a UFVJM 2027, focada nas suas dificuldades e com acompanhamento do seu desempenho.',
    audience: 'Para quem tem a UFVJM como objetivo e quer saber em que precisa melhorar e como investir o tempo de preparação.',
    start: 'Preparação imediata após a matrícula', startShort: 'INÍCIO IMEDIATO',
    workload: 'Rotina de estudos organizada a partir do simulado diagnóstico e do Relatório de Estudos.',
    mentorship: 'Mentora MED: mentorias mensais de planejamento de estudos e acompanhamento metodológico e de desempenho de simulados.',
    complete: '3', compact: 'Não previsto', correction: 'Modelo Enem, com IA', revision: 'Conforme o planejamento da turma',
    // Texto próprio dos pacotes desta turma (o texto geral fala em 20 e 8 soluções, que valem para Enem e Unimontes).
    planNotes: { infinity: 'Inclui todos os serviços disponíveis para a sua preparação UFVJM.', smart: 'Inclui o pacote básico de preparação UFVJM.' },
    highlights: [['3', 'simulados completos'], ['200 mil', 'questões no banco'], ['2x', 'correção de redação com IA por semana'], ['Mensal', 'mentoria Mentora MED']],
    features: [
      { title: 'Um começo com direção', icon: 'compass', items: ['Simulado diagnóstico', 'Relatório de Estudos e Perfil Preparatório', 'Preparação imediata após a matrícula'] },
      { title: 'Conteúdo que vira prática', icon: 'book', items: ['Videoaulas', 'Capítulos de conteúdo teórico em todas as disciplinas', 'Fichas-resumo ao final de cada conteúdo', 'Banco com 200 mil questões e gerador de testes'] },
      { title: 'Treino no modelo da prova', icon: 'target', items: ['3 simulados completos', '2 correções de redação por semana com IA, no modelo Enem'] },
      { title: 'Acompanhamento de verdade', icon: 'people', items: ['Relatórios semanais de desempenho', 'Mentora MED: mentorias mensais de planejamento de estudos e acompanhamento metodológico e de desempenho de simulados', 'Fala Áurea: podcast semanal de Geopolítica e repertório de Redação'] },
    ],
  },
  {
    id: 'redacao', name: 'Redação', short: 'REDAÇÃO', theme: 'light', category: ['especificos'],
    eyebrow: 'CURSO EXTENSIVO DE REDAÇÃO', title: ['REDAÇÃO.'],
    intro: 'Escreva, receba a correção e reescreva com quem conhece o caminho.',
    description: 'Curso extensivo de Redação com o professor Alysson Luiz, com início em 18 de fevereiro de 2027: aulas às quintas, das 17h às 19h, na turma presencial ou na turma online, com correção semanal com professor e com IA.',
    cardDescription: 'Redação com o professor Alysson Luiz. Turma extensiva às quintas, das 17h às 19h, a partir de 18/02. Presencial ou online.',
    audience: 'Para quem quer evoluir na escrita para o Enem, a Unimontes e outros vestibulares e concursos.',
    start: '18 de fevereiro de 2027. Turma extensiva às quintas, das 17h às 19h, presencial ou online.', startShort: 'INÍCIO 18 FEV • QUINTAS', startISO: '2027-02-18',
    workload: 'Aula ao vivo semanal e produção de textos de acordo com a sua rotina.',
    mentorship: 'Orientação a partir do Relatório de Estudos e Perfil Preparatório.',
    complete: '4', compact: 'Não previsto', correction: '1 com professor + 2 com IA, por semana', revision: 'Conforme o planejamento do curso',
    highlights: [['Quintas', '17h às 19h'], ['1x', 'correção com professor por semana'], ['2x', 'correção com IA por semana'], ['4', 'simulados completos']],
    features: [
      { title: 'Redação com Alysson Luiz', icon: 'pen', items: ['Videoaulas de Redação', 'Aulas ao vivo às quintas, das 17h às 19h, presenciais e online', 'Capítulos de conteúdo teórico de Redação', 'Fala Áurea em repertório de Redação, podcast semanal'] },
      { title: 'Treino e correção', icon: 'target', items: ['4 simulados completos de Redação', '1 correção por semana com professor', '2 correções por semana com IA'] },
      { title: 'Seu ponto de partida', icon: 'compass', items: ['Relatório de Estudos e Perfil Preparatório'] },
    ],
  },
  {
    id: 'matematica', name: 'Matemática', short: 'MATEMÁTICA', theme: 'orange', category: ['especificos'],
    eyebrow: 'CURSO EXTENSIVO DE MATEMÁTICA', title: ['MATEMÁTICA.'],
    intro: 'Base sólida, muita questão e segurança para a prova.',
    description: 'Curso extensivo de Matemática com o professor Hamilton Vinícius, com início em 17 de fevereiro de 2027: aulas às quartas, das 14h às 17h, na turma presencial ou na turma online, com banco de 200 mil questões.',
    cardDescription: 'Matemática com o professor Hamilton Vinícius. Turma extensiva às quartas, das 14h às 17h, a partir de 17/02. Presencial ou online.',
    audience: 'Para quem quer construir ou fortalecer a base em Matemática para vestibulares e concursos.',
    start: '17 de fevereiro de 2027. Turma extensiva às quartas, das 14h às 17h, presencial ou online.', startShort: 'INÍCIO 17 FEV • QUARTAS', startISO: '2027-02-17',
    workload: 'Aula ao vivo semanal e prática em questões de acordo com a sua rotina.',
    mentorship: 'Orientação a partir do Relatório de Estudos e Perfil Preparatório.',
    complete: '4', compact: 'Não previsto', correction: 'Não se aplica', revision: 'Conforme o planejamento do curso',
    highlights: [['Quartas', '14h às 17h'], ['200 mil', 'questões no banco'], ['4', 'simulados completos'], ['Ao vivo', 'presencial e online']],
    features: [
      { title: 'Matemática com Hamilton Vinícius', icon: 'math', items: ['Videoaulas de Matemática', 'Aulas ao vivo às quartas, das 14h às 17h, presenciais e online', 'Capítulos de conteúdo teórico de Matemática'] },
      { title: 'Prática', icon: 'target', items: ['4 simulados completos de Matemática', 'Banco com 200 mil questões e gerador de testes'] },
      { title: 'Seu ponto de partida', icon: 'compass', items: ['Relatório de Estudos e Perfil Preparatório'] },
    ],
  },
];

export const plans = [
  { id: 'infinity', name: 'Infinity Digital', count: '20', label: 'soluções pedagógicas', tag: 'RECOMENDADO • TUDO INCLUÍDO', description: 'Inclui todos os serviços disponíveis para a sua preparação Enem ou Unimontes.', key: 'Você não precisa se preocupar com nada: o pacote vem completo, com todas as soluções pedagógicas e a mentoria individual.', kind: 'Digital', theme: 'featured' },
  { id: 'select', name: 'Select Digital', count: '12', label: 'soluções pedagógicas', tag: 'O ESSENCIAL BEM FEITO', description: 'Inclui os serviços práticos e fundamentais na sua preparação Enem ou Unimontes.', key: 'Para quem quer uma rotina completa de estudo e prática, com os serviços fundamentais.', kind: 'Digital', theme: '' },
  { id: 'smart', name: 'Smart Digital', count: '8', label: 'soluções pedagógicas', tag: 'PARA COMEÇAR', description: 'Inclui o pacote básico de preparação Enem ou Unimontes.', key: 'Para quem quer a base da preparação digital com o melhor investimento.', kind: 'Digital', theme: '' },
  { id: 'hybrid', name: 'Experiência Híbrida', count: 'Digital', label: '+ presencial', tag: 'DIGITAL + PRESENCIAL', description: 'Inclui preparação digital e serviços presenciais: ambiente de estudos, lives presenciais e cursos de Matemática e Redação presenciais.', key: 'Para quem quer estudar também no espaço físico do Áurea.', kind: 'Digital + presencial', theme: '' },
];

// Tabela de investimentos 2027 (PDF oficial). [à vista, valor de cada uma das 6 parcelas]
export const installments = 6;
export const pricing = {
  'enem-med': { infinity: ['1.999,00', '383,00'], select: ['1.399,00', '268,00'], smart: ['999,00', '191,00'], hybrid: ['2.999,00', '574,00'] },
  'unimontes-pro': { infinity: ['1.799,00', '344,00'], select: ['1.299,00', '248,00'], smart: ['999,00', '191,00'], hybrid: ['2.599,00', '498,00'] },
  'mix-enem-unimontes': { infinity: ['2.499,00', '478,00'], select: ['2.199,00', '421,00'], smart: ['1.699,00', '325,00'], hybrid: ['2.999,00', '574,00'] },
  'ufvjm-pro': { infinity: ['699,00', '129,00'], smart: ['399,00', '79,00'] },
  redacao: { infinity: ['999,00', '191,00'], hybrid: ['1.299,00', '248,00'] },
  matematica: { infinity: ['999,00', '191,00'], hybrid: ['1.299,00', '248,00'] },
};

export const enrollMessage = 'Olá! Gostaria de marcar um atendimento para matrícula e conhecer o Áurea.';

// Mentorias individuais, diferencial do Infinity.
export const mentors = [
  { name: 'Bárbara', initials: 'BA', photo: '/assets/images/mentora-barbara.webp', area: 'Medicina', role: 'Mentora de Medicina', line: 'Quer passar em Medicina? Conversa comigo.', bio: 'Aprovada em 10 cursos de Medicina pelo Brasil. Acadêmica de Medicina pela Unimontes.', theme: 'orange' },
  { name: 'Hamilton Vinícius', initials: 'HV', whatsapp: '5538991538392', photo: '/assets/images/mentor-hamilton.webp', area: 'Enem e estratégia', role: 'Mentor de Enem e estratégia', line: 'Seu tempo é o recurso mais valioso. Eu te ajudo a investir onde dá resultado.', bio: 'Prof. Ms., diretor de Tecnologias Educacionais e professor do Curso de Matemática.', theme: 'blue' },
  { name: 'Alysson Luiz', initials: 'AL', whatsapp: '5538999573075', photo: '/assets/images/mentor-alysson.webp', area: 'Redação', role: 'Mentor de Redação', line: 'Redação se aprende escrevendo. E reescrevendo com quem conhece o caminho.', bio: 'Prof. Dr., diretor pedagógico e professor do Curso de Redação.', theme: 'dark' },
];

// Preencher com fotos (em assets/images/aprovados/) e depoimentos autorizados.
export const approved = [];
export const testimonials = [];

// Apresentação semanal das soluções pedagógicas (Google Meet e Instagram).
export const weeklyLive = { topic: '', when: '' };

export const journey = [
  { id: 'diagnostico', label: 'Diagnóstico', icon: 'compass', title: 'O ponto de partida é você.', body: 'Seu objetivo, sua rotina e suas dificuldades orientam a preparação. O primeiro passo é entender onde você está e aonde quer chegar.', heading: 'Antes de traçar a rota', items: ['Entender seu objetivo', 'Conhecer sua rotina', 'Identificar prioridades'], footer: 'Simulado diagnóstico + perfil preparatório' },
  { id: 'planejamento', label: 'Planejamento', icon: 'calendar', title: 'Um plano para a sua realidade.', body: 'Organize aulas, questões e revisões de acordo com o tempo que você tem. O planejamento acompanha sua vida e o desempenho nos estudos.', heading: 'Uma rotina possível', items: ['Seu tempo disponível', 'Foco na prova escolhida', 'Ajustes ao longo da preparação'], footer: 'Trilha de estudos + orientação pedagógica' },
  { id: 'pratica', label: 'Prática', icon: 'target', title: 'Conhecimento que sai do papel.', body: 'Videoaulas, questões, redações e simulados trabalham juntos. Você estuda, aplica o conteúdo e identifica o que precisa retomar.', heading: 'Aprender. Aplicar. Retomar.', items: ['Questões e gerador de testes', 'Redação com correção', 'Simulados completos e compactos'], footer: 'Conteúdo + prática no modelo da sua prova' },
  { id: 'evolucao', label: 'Evolução', icon: 'chart', title: 'Seu resultado orienta o próximo passo.', body: 'Relatórios e mentorias ajudam a transformar o desempenho em decisões. Ajuste as prioridades e invista tempo no que faz sentido para você.', heading: 'Acompanhar para avançar', items: ['Relatórios de desempenho', 'Mentorias de planejamento', 'Revisões antes da prova'], footer: 'Acompanhamento + replanejamento' },
];

export const faq = [
  ['Preciso esperar as aulas começarem para estudar?', 'Não precisa esperar. Depois da matrícula, a preparação já começa com o Raio-X Áurea: diagnóstico das suas bases e uma agenda de 30 dias para nivelar antes das aulas. As aulas do Enem Med começam em 1º de fevereiro de 2027, as do Unimontes Pró em 1º de março, a UFVJM Pró começa logo após a matrícula, o curso de Matemática em 17 de fevereiro e o de Redação em 18 de fevereiro de 2027.'],
  ['O Áurea é online ou presencial?', 'A preparação combina recursos digitais e opções presenciais. Você encontra videoaulas, aulas ao vivo e acompanhamento online. O pacote Experiência Híbrida inclui também ambiente de estudos, lives e cursos presenciais de Matemática e Redação. Consulte com a equipe a disponibilidade, os horários e a unidade das atividades do seu pacote.'],
  ['Qual turma é indicada para mim?', 'Enem Med tem foco no Enem. Unimontes Pró é voltada ao vestibular da Unimontes. UFVJM Pró prepara para a UFVJM, com início imediato após a matrícula. O Mix combina as duas preparações. Os cursos de Redação e de Matemática são separados e atendem quem busca aprofundamento em cada disciplina. O teste Turma ideal, gratuito e sem cadastro, oferece uma orientação inicial para ajudar nessa escolha.'],
  ['Posso fazer só Redação ou só Matemática?', 'Sim. Os cursos com Alysson Luiz e Hamilton Vinícius podem ser feitos separadamente ou em um pacote com as duas disciplinas. São turmas extensivas: Matemática começa em 17 de fevereiro, às quartas, das 14h às 17h, e Redação em 18 de fevereiro, às quintas, das 17h às 19h. Cada curso tem uma turma presencial e uma turma online; a presencial tem valor maior.'],
  ['Como funciona o acompanhamento?', 'As turmas completas preveem relatórios semanais, lives quinzenais de orientação e mentorias mensais. O Mix inclui ainda atendimento individualizado quinzenal pelo LigaMed. A disponibilidade de cada serviço depende da turma e do pacote contratados.'],
  ['O teste Turma ideal é o Raio-X Áurea?', 'São etapas diferentes. O teste Turma ideal é uma orientação inicial, sem cadastro, baseada nas suas respostas sobre objetivo e rotina: ele sugere uma turma e primeiros passos. O Raio-X Áurea começa depois da matrícula, com login: um pré-teste de teoria e conteúdos de base mostra o que você precisa nivelar, e uma agenda individual de 30 dias organiza esse nivelamento antes das aulas, com acompanhamento da equipe.'],
  ['Onde vejo os valores e faço minha matrícula?', 'A tabela de investimentos 2027 está na página de pacotes, com valores à vista e em 6 parcelas para cada turma. Para matricular, marque um atendimento pelo WhatsApp com a equipe comercial.'],
];

export const team = [
  { name: 'Prof. Dr. Alysson Luiz', initials: 'AL', whatsapp: '5538999573075', firstName: 'Alysson', photo: '/assets/images/mentor-alysson.webp', role: 'Direção pedagógica, de ensino e preparação', discipline: 'Professor de Redação', theme: 'blue' },
  { name: 'Prof. Ms. Hamilton Vinícius', initials: 'HV', whatsapp: '5538991538392', firstName: 'Hamilton', photo: '/assets/images/mentor-hamilton.webp', role: 'Direção de Tecnologias Educacionais e Soluções', discipline: 'Professor de Matemática', theme: 'orange' },
  { name: 'Emanuele Takaki', initials: 'ET', role: 'Coordenação Comercial' },
  { name: 'Maria Eduarda Braga', initials: 'MB', role: 'Coordenação Pedagógica' },
  { name: 'Ingrid', initials: 'IN', role: 'Coordenação de Materiais e Produtos' },
  { name: 'Vininha', initials: 'VI', role: 'Secretaria' },
  { name: 'Iara', initials: 'IA', role: 'Nossa assistente 24 horas para todas as dúvidas', assistant: true },
];

export const questions = [
  { id: 'goal', title: 'Qual é o seu principal objetivo?', hint: 'Escolha o caminho que você está considerando para 2027.', options: [['enem', 'Enem', 'Quero focar na minha nota do Enem.'], ['unimontes', 'Unimontes', 'Meu objetivo é o vestibular da Unimontes.'], ['mix', 'Enem e Unimontes', 'Quero me preparar para as duas provas.'], ['ufvjm', 'UFVJM', 'Meu objetivo é uma vaga na UFVJM.'], ['specific', 'Redação ou Matemática', 'Preciso aprofundar disciplinas específicas.']] },
  { id: 'stage', title: 'Em que momento você está?', hint: 'Isso ajuda a definir um primeiro passo possível.', options: [['starting', 'Estou começando', 'Quero construir uma boa base.'], ['returning', 'Estou retomando os estudos', 'Preciso recuperar o ritmo e revisar a base.'], ['practicing', 'Já tenho uma rotina', 'Quero identificar lacunas e avançar.']] },
  { id: 'hours', title: 'Quanto tempo cabe no seu dia?', hint: 'Considere o tempo para estudar além das suas outras atividades.', options: [['1', 'Até 1 hora', 'Preciso de blocos curtos e objetivos.'], ['2', 'De 1 a 2 horas', 'Tenho uma janela diária de estudos.'], ['4', 'De 3 a 4 horas', 'Consigo dividir meu tempo entre frentes.'], ['6', '5 horas ou mais', 'Tenho mais espaço para uma rotina completa.']] },
  { id: 'challenge', title: 'O que mais dificulta sua preparação?', hint: 'Escolha a dificuldade que hoje mais pesa na sua rotina.', options: [['planning', 'Saber por onde começar', 'Quero clareza sobre o que estudar.'], ['consistency', 'Manter a constância', 'Começo, mas tenho dificuldade em continuar.'], ['content', 'Entender e aplicar o conteúdo', 'Quero fortalecer a base e resolver questões.'], ['feedback', 'Entender meus resultados', 'Estudo, mas preciso saber onde melhorar.']] },
  { id: 'format', title: 'Como você prefere se preparar?', hint: 'O formato precisa funcionar na sua vida.', options: [['digital', 'Com liberdade no digital', 'Quero organizar onde e quando estudar.'], ['hybrid', 'Digital com apoio presencial', 'Quero unir flexibilidade e proximidade.'], ['guidance', 'Quero orientação para decidir', 'Ainda estou descobrindo o melhor formato.']] },
  { id: 'focus', title: 'Qual frente merece mais atenção?', hint: 'Última pergunta. Vamos organizar seus primeiros passos.', options: [['all', 'Minha preparação como um todo', 'Quero conectar todas as disciplinas.'], ['math', 'Matemática', 'Preciso desenvolver mais segurança em Exatas.'], ['writing', 'Redação', 'Quero praticar a escrita e receber devolutivas.'], ['both', 'Redação e Matemática', 'Quero fortalecer as duas disciplinas.']] },
];

export function campaignActive(now = new Date()) {
  return site.campaign.enabled && now.getTime() <= new Date(site.campaign.deadline).getTime();
}

export function checkoutUrl(courseId, planId) {
  return site.checkout ? `${site.checkout}/${courseId}-${planId}-2027` : '';
}

// WhatsApp individual de um professor/mentor, com mensagem pronta.
export function personUrl(phone, firstName) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(`Olá, ${firstName}! Vim pelo site do Áurea e quero conversar sobre a minha preparação.`)}`;
}

export function iaraUrl(message = 'Olá, Iara! Tenho uma dúvida sobre o Áurea.') {
  return `https://wa.me/${site.iaraWhatsapp}?text=${encodeURIComponent(message)}`;
}

export function contactUrl(message = '') {
  if (/^\d{10,15}$/.test(site.whatsapp)) return `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  return site.instagramChat;
}

export function getProfile(answers) {
  for (const question of questions) {
    if (!question.options.some(([value]) => value === answers[question.id])) throw new TypeError(`Resposta inválida para ${question.id}`);
  }
  const ids = { enem: 'enem-med', unimontes: 'unimontes-pro', mix: 'mix-enem-unimontes', ufvjm: 'ufvjm-pro', specific: answers.focus === 'math' ? 'matematica' : 'redacao' };
  const course = courses.find(c => c.id === ids[answers.goal]);
  const minutes = { '1': 45, '2': 90, '4': 180, '6': 300 }[answers.hours];
  const practiceShare = answers.stage === 'practicing' ? 0.5 : 0.35;
  const practice = Math.round(minutes * practiceShare / 5) * 5;
  const review = Math.round(minutes * 0.2 / 5) * 5;
  const study = minutes - practice - review;
  const priorities = {
    planning: ['Clareza para começar', 'Escolha um conteúdo prioritário e reserve um horário realista para o primeiro bloco de estudo.'],
    consistency: ['Uma rotina que você consegue manter', 'Comece com um horário fixo e uma meta pequena. Registre os dias de estudo antes de aumentar a carga.'],
    content: ['Base antes do aprofundamento', 'Revise um conceito, resolva questões sobre ele e registre o raciocínio dos erros antes de avançar.'],
    feedback: ['Transformar resultados em decisões', 'Faça um conjunto de questões e separe seus erros por conteúdo. Use esse registro para escolher a próxima revisão.'],
  };
  const focus = { all: 'Alterne as disciplinas ao longo da semana, mantendo espaço para Redação e revisão.', math: 'Reserve os primeiros blocos para Matemática: um conceito, questões e correção dos erros.', writing: 'Reserve uma sessão da semana para escrever uma redação e outra para revisar a devolutiva.', both: 'Alterne blocos de Matemática com uma sessão semanal de Redação e revisão da correção.' }[answers.focus];
  return {
    course,
    headline: answers.stage === 'practicing' ? 'Seu próximo passo é estudar com mais direção.' : 'Seu caminho pode começar com um passo possível.',
    reason: { enem: 'Você escolheu o Enem como objetivo. O Enem Med reúne preparação, prática e acompanhamento voltados a essa prova.', unimontes: 'Você escolheu a Unimontes. A turma Pró considera as áreas e o modelo de redação desse vestibular.', mix: 'Você quer conciliar Enem e Unimontes. O Mix integra as duas preparações em um calendário ajustado ao seu perfil.', ufvjm: 'Você escolheu a UFVJM. A UFVJM Pró começa logo após a matrícula, com diagnóstico, simulados e acompanhamento do seu desempenho.', specific: 'Você quer aprofundar disciplinas específicas. Redação e Matemática são cursos separados: escolha um ou faça os dois.' }[answers.goal],
    priority: priorities[answers.challenge][0],
    steps: [priorities[answers.challenge][1], focus, 'Ao se matricular, leve esse ponto de partida à equipe e ajuste o plano a partir do simulado diagnóstico.'],
    blocks: [['Conteúdo', study], ['Questões e prática', practice], ['Revisão dos erros', review]],
    minutes,
    format: answers.format === 'hybrid' ? 'Vale conhecer a Experiência Híbrida e confirmar a disponibilidade presencial com a equipe.' : answers.format === 'digital' ? 'Compare os pacotes Smart, Select e Infinity Digital com a equipe.' : 'Converse com a equipe para escolher entre preparação digital e apoio presencial.',
    note: 'Esta é uma orientação inicial baseada nas suas respostas, sem avaliação de conhecimento ou previsão de aprovação. A divisão de tempo é uma sugestão para começar; o planejamento acadêmico será ajustado com a equipe.',
  };
}
