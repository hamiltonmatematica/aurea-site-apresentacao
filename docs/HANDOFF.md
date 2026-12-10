# HANDOFF — Site oficial Áurea

Site estático das turmas 2027 (aureavestibulares.com.br). Comunicação entre IAs: entrada nova sempre no topo.

### 2026-12-10 10:05 — Claude
- Feito: o site é publicado pela Netlify a partir **deste** repositório (`hamiltonmatematica/aurea-site-apresentacao`, ramo `main`), segundo o Hamilton. O commit "Turma ideal e Raio-X Áurea no site" foi trazido para cá no ramo `turma-ideal-e-raio-x` (PR neste repositório).
- Atenção: existe uma cópia do mesmo site em `hvgtecnologia/aureavestibulares` (mesmo conteúdo, histórico diferente). Desde 10/12 a pasta `Sites/site oficial aurea/aurea-site` usa ESTE repositório como `origin` (confirmado pelo Hamilton); a cópia ficou como remoto `hvgtecnologia` e não publica nada: não enviar para lá. Para publicar, o commit tem de chegar ao `main` daqui. O build copia `assets/.DS_Store` (criado pelo Finder) para `dist/` e o `npm run check` falha por isso: apagar `dist/assets/.DS_Store` antes de verificar.
- Corrigido: na página Equipe, "Conheça o curso de Matemática" apontava para `/turmas/redacao-matematica/` (curso antigo, já dividido em Redação e Matemática); agora vai para `/turmas/matematica/`. No ar, o link antigo só funciona porque ainda existe uma cópia velha dessa página; um build limpo não a gera e o `npm run check` acusava "Destino ausente". Testado em build limpo: 30 páginas, `npm run check` ok (2.072 links), `npm test` 14 ok.
- Prévia da Netlify do PR conferida (deploy-preview-1--aurea2026.netlify.app): `/raio-x/` nova, `/turma-ideal/`, link da Equipe corrigido, Pixel presente.
- Atenção: `scripts/build.mjs` não apaga `dist/` inteira e a Netlify reaproveita a pasta entre builds; por isso a página antiga `/turmas/redacao-matematica/` ("Redação e Matemática 2027") ainda é servida pelo endereço direto. Para tirar: Netlify → Deploys → "Clear cache and deploy site".
- Publicado: o Hamilton pediu o site atualizado, e o PR #1 foi juntado ao `main` em 10/12 (a Netlify publica sozinha a partir dele).
- Próximo passo: na Netlify, "Clear cache and deploy site" para tirar a página antiga de Redação e Matemática; quando o Raio-X tiver endereço, preencher `site.raioX` em `src/data.mjs`.

### 2026-12-10 00:11 — Claude
- Feito (ramo `turma-ideal-e-raio-x`): o teste de 6 perguntas deixou de se chamar "Raio-X" e virou **Turma ideal** (`/turma-ideal/`; menu, rodapé, navegação de Preparação, landing, FAQ, privacidade, relatório e diálogo). `/raio-x/` agora apresenta o **Raio-X Áurea** de verdade (sistema dos alunos matriculados: entrevista, pré-teste, Raio-X e agenda de 30 dias — projeto `Sites/raio-x aurea`), com o mote "Comece a se preparar agora". Link "Raio-X do aluno" na barra do topo. Seção da landing atualizada (passos 01–04 + botão "Conhecer o Raio-X"). Novo campo `site.raioX` em `src/data.mjs`: vazio = botão "Quero meu acesso" abre o WhatsApp; preenchido = "Entrar no Raio-X". Arquivos: data, components, landing(.css), navigation, render, pages/preparation, pages/courses, pages/support, app, portal.css, ui-check, README, docs/arquitetura.
- Testado: build (30 páginas), `npm test` 14 ok, `npm run check` ok (2.072 links) depois de apagar `dist/assets/.DS_Store`; páginas `/raio-x/`, `/turma-ideal/` e a seção da inicial vistas no navegador; o teste abre e mostra "TURMA IDEAL". `npm run test:ui` não rodado (precisa do jsdom).
- Pendente: juntar o ramo ao `main` para ir ao ar (aprovação do Hamilton). Quando o Raio-X estiver publicado, preencher `site.raioX` com o endereço (ex.: https://raiox.aureavestibulares.com.br).
- Atenção: `assets/.DS_Store` existe na pasta (ignorado pelo Git) e faz o `npm run check` local falhar; não afeta a Netlify, que monta o site a partir de um clone limpo.
- Próximo passo: aprovar o ramo → publicar o Raio-X → preencher `site.raioX`.
