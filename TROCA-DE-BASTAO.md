# Troca de bastão · Smash Mídias Premium Experience

Atualizado em 17/12/2026 (refinamento cromático azul e prata). Leia inteiro antes de mexer.

## Estado
- Redesign completo da home do site da Smash Mídias, **só local**, na branch `redesign-premium`.
- Pasta de trabalho: `C:\Users\Usuário\Downloads\smash-midias-site-redesign` (worktree do repositório `smash-midias-site`).
- **Nada foi publicado. Nenhum `git push`.** Publicar só com o "Pode publicar" do Kennedy (o envio para `main` publica no GitHub Pages por causa do `CNAME`).
- A pasta original `C:\Users\Usuário\Downloads\smash-midias-site` ficou intocada: `index.html` modificado e `SMASH_MIDIAS_TECHNICAL_HANDOFF.md` e `smash-leads.html` não rastreados continuam lá, sem commit.
- Backup antes de começar: `C:\Users\Usuário\Downloads\backup-smash-midias-site-2026-12-17.zip` (inclui `.git`).
- Entrega para o Kennedy (fora do git): `C:\Users\Usuário\Downloads\smash-midias-redesign-entrega\` (capturas, comparativo, vídeos, relatório).

## Como rodar
- Servidor simples: `python -m http.server 5310 --bind 127.0.0.1` nesta pasta → http://127.0.0.1:5310/
- Para medir como no GitHub Pages (gzip): `node .trabalho/servidor-gzip.cjs` → http://127.0.0.1:5311/ (pasta `.trabalho/` fica fora do git, junto com os scripts de captura e validação).
- Objeto 3D: o arquivo final `assets/js/anel-3d.js` é gerado de `fonte/anel-3d.src.js` com
  `node fonte/construir-anel.mjs "C:/Users/Usuário/Desktop/Smash Design Lab/node_modules"` (usa o Vite e o three do lab, sem instalar nada aqui).

## Decisões
- Continua **estático** (HTML/CSS/JS puros, sem build no deploy), como o site atual no GitHub Pages.
- **Cores oficiais (pedido do Kennedy, 17/12/2026): as do logotipo.** Preto profundo #08090C, azul noturno #101C30, azul elétrico #168BFF, azul luminoso #65C7FF, prata metálico #C4CDD8, branco premium #F5F7FA. O verde-limão foi reprovado e saiu de tudo (botões, títulos, ícones, animações, 3D, imagem de compartilhamento).
  - Botões: degradê azul elétrico → azul luminoso com texto preto (5,85:1 no pior ponto; branco sobre #168BFF dá só 3,2:1 e reprova).
  - Destaques em itálico: degradê azul elétrico → luminoso → prata. Textos pequenos de destaque em #65C7FF (10,6:1).
  - Telas flutuantes e anel 3D: reflexo e brilho azulados discretos, molduras azul-grafite.
  - Serviços: cada um com um tom da família azul/prata.
  - Registrado no Design System Universal do lab (`src/ds/tokens.ts`, marca `smash`, commit no master do lab). Outras marcas intactas.
- Fontes: Instrument Serif + Inter Tight (OFL, self-hosted).
- Só telas reais: capturas das páginas públicas (Placa em Dia PRO, Esquadrão Smash, BTC, Beleza em sua Mão), site local da Fast Veículos, imagem do app Tartarugas Running e trechos dos tutoriais reais do Placa em Dia PRO (dados de demonstração "Auto Center Silva").
- Smash OS: sem telas (sistema interno com dados reais de clientes e atrás de login). Aparece só como texto.
- Depoimentos do site antigo **não** foram levados: eram anônimos; esperar depoimentos com nome e autorização.
- 3D: Three.js carregado só quando a seção chega perto, com WebGL, sem movimento reduzido e sem economia de dados; senão fica a imagem estática `assets/img/anel-poster.webp`.
- `smash-leads.html` foi copiado sem alteração da pasta original para o link da home não quebrar.

## Commits (branch redesign-premium)
| Commit | Etapa |
|---|---|
| c1f8c3b | Ativos reais: capturas, mockups Blender, gravações, fontes |
| 613b916 | Nova página inicial |
| fe6ee97 | Cópia da página Smash Leads |
| 2e6569c | SEO (OG, robots, sitemap, 404) e ajustes de composição |
| 4ac3168 | Título do hero visível desde o primeiro quadro (LCP) |
| deda188 | Troca de bastão e nota de origem do 3D |
| (último) | Refinamento cromático: azul e prata do logotipo |

## Antes de publicar (pendências reais)
1. Kennedy avaliar o visual e dizer "Pode publicar".
2. Confirmar se a Fast Veículos tem site no ar (hoje o capítulo não traz link) e se pode aparecer no portfólio; idem BTC, Esquadrão e Tartarugas (são projetos da própria Smash/Kennedy, mas confirmar).
3. Decidir se `TROCA-DE-BASTAO.md` e a pasta `fonte/` vão para o ar (o GitHub Pages serviria esses arquivos). Sugestão: tirar do commit de publicação ou criar `_config.yml` com `exclude`.
4. Depoimentos reais com nome e autorização, se quiser essa seção de volta.
5. Smash OS: capturas com dados de demonstração precisam do Kennedy logado.
6. O `index.html` modificado da pasta original (card do Smash Leads) já está coberto pela home nova; quando publicar, resolver o que fazer com as mudanças não commitadas daquela pasta.

## Próxima tarefa
Esperar a avaliação do Kennedy. Ajustes visuais pedidos por ele entram nesta branch, um commit por etapa.
