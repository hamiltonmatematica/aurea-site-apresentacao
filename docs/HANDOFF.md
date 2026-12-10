# HANDOFF — Site oficial Áurea

Site estático das turmas 2027 (aureavestibulares.com.br). Comunicação entre IAs: entrada nova sempre no topo.

### 2026-12-10 00:11 — Claude
- Feito (ramo `turma-ideal-e-raio-x`): o teste de 6 perguntas deixou de se chamar "Raio-X" e virou **Turma ideal** (`/turma-ideal/`; menu, rodapé, navegação de Preparação, landing, FAQ, privacidade, relatório e diálogo). `/raio-x/` agora apresenta o **Raio-X Áurea** de verdade (sistema dos alunos matriculados: entrevista, pré-teste, Raio-X e agenda de 30 dias — projeto `Sites/raio-x aurea`), com o mote "Comece a se preparar agora". Link "Raio-X do aluno" na barra do topo. Seção da landing atualizada (passos 01–04 + botão "Conhecer o Raio-X"). Novo campo `site.raioX` em `src/data.mjs`: vazio = botão "Quero meu acesso" abre o WhatsApp; preenchido = "Entrar no Raio-X". Arquivos: data, components, landing(.css), navigation, render, pages/preparation, pages/courses, pages/support, app, portal.css, ui-check, README, docs/arquitetura.
- Testado: build (30 páginas), `npm test` 14 ok, `npm run check` ok (2.072 links) depois de apagar `dist/assets/.DS_Store`; páginas `/raio-x/`, `/turma-ideal/` e a seção da inicial vistas no navegador; o teste abre e mostra "TURMA IDEAL". `npm run test:ui` não rodado (precisa do jsdom).
- Pendente: juntar o ramo ao `main` para ir ao ar (aprovação do Hamilton). Quando o Raio-X estiver publicado, preencher `site.raioX` com o endereço (ex.: https://raiox.aureavestibulares.com.br).
- Atenção: `assets/.DS_Store` existe na pasta (ignorado pelo Git) e faz o `npm run check` local falhar; não afeta a Vercel.
- Próximo passo: aprovar o ramo → publicar o Raio-X → preencher `site.raioX`.
