# Arquitetura do portal Áurea

A página inicial apresenta os caminhos do site. O conteúdo completo fica em páginas próprias, acessíveis pelo menu superior, pela navegação de cada área e pelo rodapé.

| Área | Páginas |
| --- | --- |
| Início | `/` |
| Turmas e cursos | `/turmas/`, quatro páginas de turmas e `/guia-de-turmas/` |
| O Áurea | `/sobre/`, `/quem-somos/`, `/equipe/` |
| Preparação | `/metodologia/`, `/mentorias/`, `/preparacao-hibrida/`, `/turma-ideal/`, `/raio-x/`, `/calendario/`, `/pacotes/` |
| Materiais | `/materiais/`, seis páginas de guias e `/fala-aurea/` |
| Atendimento | `/duvidas/`, `/contato/`, `/privacidade/` |
| Erro | `/404.html` |

## Turmas

Cada turma preserva os recursos do briefing e os distribui em cinco abas:

- Visão geral: objetivo, público, destaques e acesso aos pacotes.
- Conteúdos e materiais: aulas, conteúdo teórico e recursos de prática.
- Simulados e Redação: estrutura de treino, correções e revisão da prova.
- Acompanhamento: diagnóstico, relatórios, lives e mentorias.
- Calendário: início, referências de tempo e organização da preparação.

As abas funcionam com teclado e têm endereços diretos, como `/turmas/enem-med/#conteudos`. As âncoras anteriores `#recursos`, `#para-quem` e `#planejamento` continuam identificando o conteúdo correspondente.

## Biblioteca

Os seis guias abertos abordam planejamento, análise de simulados, rotina de Redação, caderno de erros, revisão e preparação para Enem e Unimontes. São conteúdos de organização criados para o portal. Eles não substituem os materiais acadêmicos exclusivos dos pacotes.

Cada guia tem navegação interna, impressão e um modelo de apoio. Os arquivos CSV e TXT são gerados a partir de `src/materials.mjs`. O calendário ICS contém somente os dois inícios de aulas informados: Enem Med em 1º de fevereiro e Unimontes Pró em 1º de março de 2027.

## Busca

O build gera `search-index.json` com os metadados e o conteúdo público das páginas. A busca carrega esse índice e compara os termos no navegador, com normalização de acentos. Não há serviço externo de pesquisa nem envio do termo digitado.

## Manutenção

Os componentes da identidade original foram preservados em `src/components.mjs`. A navegação fica em `src/navigation.mjs`, as páginas em `src/pages/` e a disposição institucional em `src/portal.css`. O registro em `src/render.mjs` define rotas, títulos, áreas e descrições.

O build publica apenas a saída estática. Os documentos originais, os testes e os arquivos de trabalho ficam fora da pasta pública.
