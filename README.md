# Áurea Pré-Vestibular

Portal institucional e comercial das turmas 2027, com 28 páginas e navegação por áreas. Usa a marca oficial, as fontes Anton e Inter e o conteúdo do briefing Word da pasta principal.

## Abrir a versão local

No Mac, dê dois cliques em **ABRIR SITE AUREA.command**, nesta pasta. A janela inicia o site em uma porta local livre e abre o navegador. Mantenha a janela do Terminal aberta durante a navegação e use Control + C para encerrar.

Pelo terminal, dentro desta pasta:

```sh
npm run dev
```

Acesse `http://localhost:4173`. As alterações em `src/` e `assets/` são recompiladas automaticamente; atualize a página para vê-las. É necessário Node.js 22 ou superior. O site, o build e os testes de regras funcionam sem instalar dependências. A verificação opcional de interface em DOM simulado usa jsdom.

## O que está incluído

- Inicial com acesso às áreas, seletor de turmas, destaques da biblioteca e calendário.
- Menu superior com submenus de Turmas, O Áurea, Preparação e Materiais, além de Início e Contato. Busca global nas páginas do portal.
- Catálogo e páginas próprias de Enem Med, Unimontes Pró, Mix Enem + Unimontes e Redação e Matemática, com abas de visão geral, conteúdos, prática, acompanhamento e calendário.
- Guia comparativo com versão de impressão para salvar em PDF pelo navegador.
- Áreas institucionais separadas para Sobre nós, Quem somos e Equipe.
- Páginas de metodologia, mentorias, preparação digital e presencial, pacotes, calendário, Fala Áurea e perguntas frequentes.
- Biblioteca com busca e filtros, seis guias originais e seis modelos de apoio para baixar. Calendário dos inícios de aulas em formato ICS.
- Teste Turma ideal (`/turma-ideal/`) com seis perguntas, orientação de turma, sugestão inicial de estudos e relatório para baixar ou imprimir.
- Página do Raio-X Áurea (`/raio-x/`) para alunos matriculados: apresenta o nivelamento de 30 dias e leva ao sistema do Raio-X (endereço em `site.raioX`, em `src/data.mjs`; vazio = botão de WhatsApp).
- Página de contato que prepara uma mensagem de acordo com turma e pacote, para envio pelo visitante no WhatsApp oficial **(38) 3213-3244**.
- Privacidade e erro 404 real.
- Fontes locais otimizadas em WOFF2, foto local em WebP, metadados por página, navegação por teclado e regras de responsividade.

## Editar

| Arquivo | Conteúdo |
| --- | --- |
| `src/data.mjs` | Turmas, recursos, pacotes, equipe, perguntas, regras do teste Turma ideal, endereço do Raio-X, contato e campanha |
| `src/render.mjs` | Registro das 28 páginas, metadados e composição global |
| `src/navigation.mjs` | Menus, navegação de áreas, rodapé e busca |
| `src/pages/` | Conteúdo e composição de cada área do portal |
| `src/components.mjs` | Componentes compartilhados e conteúdo aprovado reorganizado |
| `src/materials.mjs` | Guias originais e conteúdo dos modelos para baixar |
| `src/styles.css` e `src/portal.css` | Identidade visual, componentes e disposição institucional responsiva |
| `src/app.mjs` | Menus, abas, filtros, busca, teste de perfil, impressão e mensagens |
| `src/search.mjs` | Normalização e ordenação dos resultados da busca local |
| `assets/brand/` | SVGs oficiais da identidade |

Os arquivos em `dist/` são gerados. Faça alterações em `src/` ou `assets/` e compile novamente.

## Verificar e gerar publicação

```sh
npm run build
npm run check
npm test
```

O build gera 28 páginas estáticas, o índice da busca e os sete arquivos para baixar em `dist/`. Essa pasta contém somente os arquivos públicos do site. O Word, o manual da marca e os arquivos de trabalho originais não são publicados.

Para uma hospedagem estática, publique o conteúdo de `dist/` após executar o build. Essa pasta é gerada localmente e não é versionada no Git. Não é necessário executar Node.js na hospedagem. Node.js é usado apenas para desenvolvimento e geração dos arquivos.

Há configurações para Netlify e Vercel. No Cloudflare Pages, use `npm run build` e a saída `dist`. Os cabeçalhos de segurança também são gerados em `dist/_headers`.

Antes de publicar no domínio oficial, preencha `site.domain` em `src/data.mjs` com a URL HTTPS confirmada. Isso ativa URLs canônicas, imagem de compartilhamento e sitemap com endereços reais. O projeto não inventa um domínio de produção.

Para executar também a verificação de interface em DOM simulado, instale a dependência opcional e rode:

```sh
npm install --no-save --package-lock=false jsdom
npm run test:ui
```

Essa verificação cobre menus, abas, filtros, busca, diagnóstico e atendimento. Ela não substitui a inspeção visual de tamanhos de tela no navegador.

## Conteúdo a completar com o Áurea

- Tabela de investimentos e relação exata dos serviços de cada pacote. O Word informa os pacotes e as quantidades de soluções, mas não apresenta a tabela de preços nem o detalhamento das inclusões. Por isso, o site encaminha a consulta à equipe.
- Fotos reais da equipe e de aprovados, depoimentos autorizados e vídeos de apresentação. A versão atual usa monogramas na equipe e uma foto ilustrativa de estudo. Nenhum aluno, aprovação, nota ou depoimento foi inventado.
- Link oficial da área do aluno. O botão só será exibido quando `site.studentPortal` estiver preenchido.
- Conteúdo dos posts recentes do Instagram, que não pôde ser obtido pelo acesso automatizado disponível nesta sessão.
- Confirmação editorial das referências de revisão: o Word menciona uma revisão final geral de 15 dias e descreve os produtos Revisa com 30 dias nas turmas. As páginas específicas usam os 30 dias definidos para cada produto.

O nome **Raio-X Áurea** foi criado para a orientação inicial de perfil. Não é um teste de conhecimento, não prevê aprovação e não substitui o simulado diagnóstico acadêmico após a matrícula. A orientação usa regras locais e não depende de uma chamada de IA.

O desconto de 33% foi transposto do briefing e configurado até **31 de dezembro de 2026**, considerando as matrículas antecipadas das turmas 2027. Ele deixa de aparecer após o prazo. Valores, abrangência e condições são consultados com a equipe.

## Validação desta versão

Os 14 testes de regras passaram, abrangendo os quatro objetivos de preparação, as 2.304 combinações do Raio-X, limites de tempo, recusa de respostas inválidas, prazo da campanha, codificação do WhatsApp, bloqueio de arquivos privados, busca sem acentos, navegação do portal, preservação dos recursos aprovados e consistência dos modelos para baixar.

A checagem estática confirmou as 28 páginas e 2.312 referências internas, incluindo âncoras, links, imagens, downloads e fontes. A verificação em DOM simulado inicializou todas as páginas e concluiu 11 verificações de interface, cobrindo submenus, seletor de turmas, busca, catálogo, abas com URLs diretas, metodologia, pacotes, biblioteca, dúvidas, Raio-X e atendimento.

A resposta HTTP local foi validada. A inspeção visual em navegador não pôde ser concluída porque o serviço de acesso ao navegador estava indisponível. As verificações em DOM simulado não substituem essa revisão visual.

As fontes foram reduzidas de aproximadamente 1,1 MB para 142 KB, preservando os caracteres necessários para português e os pesos usados.

Consulte `docs/arquitetura-do-site.md` para o mapa do portal e `docs/fontes-e-decisoes.md` para a origem do conteúdo e das imagens.
