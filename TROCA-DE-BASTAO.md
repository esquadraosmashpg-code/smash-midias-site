# Troca de bastão · Smash Mídias Premium Experience

Última atualização: 17/12/2026, ~15h45 (perfil backup, depois de implementar a Smash Floating Showcase). O Kennedy está trocando de perfil do Claude, e este arquivo basta para continuar sem o histórico da conversa.
O Kennedy chama o assistente de **Brian**. Responda em português simples.

## 1. Caminhos e repositório
| O quê | Caminho |
|---|---|
| **Projeto (trabalhar aqui)** | `C:\Users\Usuário\Downloads\smash-midias-site-redesign` (worktree git) |
| Pasta original do repositório (**não mexer**) | `C:\Users\Usuário\Downloads\smash-midias-site` (branch `main`, com trabalho não commitado do Kennedy) |
| Smash Design Lab | `C:\Users\Usuário\Desktop\Smash Design Lab` (branch `master`) |
| Pasta de entrega (fora do git) | `C:\Users\Usuário\Downloads\smash-midias-redesign-entrega\` |
| Backup feito antes de começar | `C:\Users\Usuário\Downloads\backup-smash-midias-site-2026-12-17.zip` |

- **Repositório:** https://github.com/esquadraosmashpg-code/smash-midias-site.git (GitHub Pages, com `CNAME` smashmidias.com.br)
- **Branch de desenvolvimento:** `redesign-premium`
- **Último commit de código:** `13cc123` "Hero: Smash Floating Showcase (vitrine 3D com 5 projetos reais)". Depois dele vem só o commit deste arquivo (`git log -1` mostra o hash).
- **Último commit no lab:** `4c423be`, com a marca Smash registrada em azul e prata no Design System Universal.
- **Alterações não commitadas:** nenhuma na worktree `redesign-premium`. Na pasta original continuam, de propósito, `M index.html`, `?? SMASH_MIDIAS_TECHNICAL_HANDOFF.md` e `?? smash-leads.html`. São do Kennedy: **não descartar, não commitar, não alterar.**

## 2. Regras que continuam valendo
- **NUNCA fazer `git push`** (nem de branch) sem o Kennedy escrever **"Pode publicar"**. Enviar para `main` publica o site no ar.
- Nunca digitar senha, token ou dados de cartão. Login e pagamentos são com o Kennedy.
- No Smash Design Lab, apenas ler e reaproveitar. A exceção foi o registro da paleta Smash, pedido pelo Kennedy. Não troque de branch lá.
- `C:\Users\Usuário\Desktop\Esquadrão Smash`, `C:\Users\Usuário\Downloads\BTC ATUALIZADA` e `C:\Users\Usuário\Downloads\Tartarugas running`: só leitura.
- Não inventar clientes, números, resultados ou depoimentos. Usar só telas reais e imagens com direito de uso.
- Não contratar nem instalar serviço pago.
- Commits por etapa em `redesign-premium`, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Ao chegar perto do limite de uso: terminar o bloco em andamento, fazer o commit e atualizar este arquivo.

## 3. Skills e instruções globais
- Instruções globais: `C:\Users\Usuário\.claude\CLAUDE.md` (política de design, padrão visual Smash, preferências do Kennedy) e `C:\Users\Usuário\AGENTS.md`.
- Skills: `C:\Users\Usuário\.claude\skills\`. As principais para este projeto:
  - `smash-premium-design`: obrigatória. Ler também `VISUAL-STANDARDS.md` dentro dela.
  - `frontend-design`, `ui-ux-pro-max`, `design-taste-frontend` e `emil-design-eng`.
  - Para a próxima tarefa: `animate`, `apple-design` (molas e movimento físico) e `review-animations`.
- Mapa das coleções do lab: `C:\Users\Usuário\Desktop\Smash Design Lab\docs\COLECOES.md`.
- Memória do projeto: `C:\Users\Usuário\.claude\projects\C--Users-Usu-rio-Downloads-smash-midias-site\memory\`.

## 4. Estado atual
O redesign completo da página inicial está pronto e validado **localmente**. **Nada foi publicado.** O Kennedy aprovou a direção visual (telas flutuantes, composição, profundidade, projetos reais) e pediu a troca do verde-limão pelas cores do logotipo, o que já foi feito. Cada componente segue "em avaliação" até a aprovação individual dele.

## 5. Decisões aprovadas pelo Kennedy
1. Direção visual geral do novo site: aprovada, com telas flutuantes, composição, profundidade e projetos reais.
2. **Verde-limão reprovado.** Não pertence à marca e não deve voltar em lugar nenhum.
3. **Paleta oficial (cores do logotipo):**

| Nome | Hex | Uso no site |
|---|---|---|
| Preto profundo | `#08090C` | fundo (`--fundo`), texto dos botões (`--acao-tinta`) |
| Azul noturno | `#101C30` | superfícies (`--sup2`, `--noturno`), fundo do 3D |
| Azul elétrico | `#168BFF` | ação (`--acao`, `--eletrico`), início dos degradês, luz (`--luz-azul: 22,139,255`) |
| Azul luminoso | `#65C7FF` | destaques pequenos (`--destaque`), foco do teclado, ponto pulsante |
| Prata metálico | `#C4CDD8` | `--prata`, linhas (`--linha`/`--linha2` em rgba dela), fim dos degradês |
| Branco premium | `#F5F7FA` | texto (`--texto`) |
| Texto secundário (derivado) | `#9AA6B6` | `--suave` (8:1 no fundo) |

   - Degradês: `--degrade` vai do azul elétrico ao luminoso e termina em prata (palavras em itálico dos títulos). `--degrade-botao` vai do azul elétrico a `#3BA6FF` e termina no luminoso (botões, pílulas marcadas, botão fixo do WhatsApp).
   - Contraste: o pior caso é o azul elétrico sobre o preto, com 5,85:1. **Branco sobre `#168BFF` dá 3,2:1 e reprova**, por isso o texto dos botões é preto.
   - Reflexos azulados discretos e sem neon, tanto nas telas flutuantes quanto no 3D.
4. A paleta está registrada como padrão oficial da marca Smash Mídias no Design System Universal: `Smash Design Lab\src\ds\tokens.ts`, `id: 'smash'`, modos claro e escuro, todos os pares de `validarTema` ok. As outras marcas não foram alteradas.

## 6. Recursos do Smash Design Lab usados
- Design System Universal, marca `smash`: tokens, material vidro, forma reta.
- Coleção Visual Studio: telas flutuantes em perspectiva e scroll storytelling.
- Coleção Motion: curvas de movimento e regras de movimento reduzido.
- Scripts Blender `mockup_celular.py` e `mockup_pos.py`, que geraram os mockups de celular e tablet com telas reais (`assets/img/mockup-*.webp/.avif`). O Blender 5.3.1 portátil foi usado na sessão anterior.
- `node_modules` do lab (Vite 8, three r0.187, Playwright, axe-core), usados sem instalar nada no site.

## 7. Estrutura técnica
Site estático (HTML, CSS e JS puros), **sem build no deploy**, compatível com GitHub Pages.
```
index.html            página nova (todas as seções)
404.html              página de erro
assets/css/site.css   tokens + todas as seções; quebras em 1100, 1023 e 640 px
assets/js/site.js     parallax do hero, revelar ao rolar, capítulos↔cenas, abas+vídeo, formulário→WhatsApp, carrega o 3D
assets/js/anel-3d.js  3D gerado (NÃO editar à mão)
fonte/anel-3d.src.js  fonte do anel 3D (Three.js)
fonte/construir-anel.mjs  gera o anel-3d.js com o Vite do lab
assets/img/           telas reais (tela-*), mockups Blender (mockup-*), anel-poster.webp, og-smash-midias.jpg, logos
assets/video/         placa-atendimento|fila|caixa e esquadrao-mobile (mp4, webm e pôster)
assets/fonts/         Instrument Serif e Inter Tight (OFL), self-hosted
robots.txt, sitemap.xml, favicon.ico, apple-touch-icon.png, CNAME
corre-mais.html, smash-leads.html, *-tartarugas-running/, previews/   páginas preservadas
.trabalho/            (ignorado pelo git) scripts de captura e validação Playwright
```

**Seções do index.html**
- `#inicio`: o hero.
- `#projetos`: palco fixo `.historia-palco` com as cenas `.cena-projeto[data-cena=placa|esquadrao|campeonatos|btc|fast|tartarugas]`, mais 6 `article.capitulo` e a lista `.mais-projetos`.
- `#servicos`: 8 `li.servico`, cada um com `--tom` e um SVG próprio.
- `#demonstracao`: abas ARIA, o vídeo `#demoVideo` e o anel 3D `#anel`.
- `#processo`: 7 etapas.
- `#contato`: formulário `#briefing`, que abre o WhatsApp 5511993047126.

**Hero atual** (base da próxima tarefa). Fica em `index.html`, dentro de `#palco` / `#palcoCena`, com CSS em `site.css` a partir de `.palco`:
- `.palco`: `perspective: 1700px`, altura `min(74vh, 720px)`.
- `.palco-cena`: `preserve-3d`, com `rotateX(var(--rx))` e `rotateY(var(--ry))` controlados pelo ponteiro e pela rolagem em `site.js`.
- Camadas:
  - `.janela-fundo` (Esquadrão, `translateZ(-260px)`, opacidade .5);
  - `.janela-principal` (Placa em Dia PRO, imagem LCP com fetchpriority high, 76% de largura, `rotateY(-17deg) rotateX(5deg)`);
  - `.tela-solta` (dashboard do Placa, `translateZ(110px)`);
  - `.aparelho` (celular do Esquadrão renderizado no Blender, `translateZ(190px)`).
- `.brilho`: reflexo que varre a tela quando `html.pronto` entra.
- `.janela::after`: reflexo azul.
- Abaixo do palco, a faixa com os nomes dos projetos.

**Como gerar o 3D de novo**
Rode na pasta do projeto:
```powershell
node fonte/construir-anel.mjs "C:/Users/Usuário/Desktop/Smash Design Lab/node_modules"
```

## 8. Servidor local e prévia
```powershell
cd "C:\Users\Usuário\Downloads\smash-midias-site-redesign"
```
```powershell
python -m http.server 5310 --bind 127.0.0.1
```
- **Prévia:** http://127.0.0.1:5310/
- Para medir como no GitHub Pages (com gzip): `node .trabalho/servidor-gzip.cjs`, que abre em http://127.0.0.1:5311/

**Scripts de validação** (em `.trabalho/`, usam o Playwright do lab):
- `validar.cjs`: axe, desempenho, sem WebGL, sem JS, formulário, abas e links. Grava em `.trabalho/validacao.json`.
- `finais.cjs <pasta>`: as 36 capturas.
- `poster.cjs`: pôster do 3D.
- `og.cjs`: imagem de compartilhamento.
- `grava.cjs`: vídeos de navegação.

## 9. Testes realizados (último resultado, depois das cores azul e prata)
- **Acessibilidade:** axe com WCAG 2.2 AA e boas práticas, depois de rolar a página toda. **0 violações** em 1440, 820 e 390 px, sem rolagem lateral e sem erros no console.
- **Movimento reduzido:** sem 3D, vídeo parado, conteúdo visível.
- **Sem WebGL:** aparece o pôster do 3D, sem erros.
- **Sem JS:** todo o conteúdo visível.
- **Formulário:** sem o nome, mostra o erro e foca o campo. Preenchido, abre o WhatsApp com a mensagem montada.
- **Abas:** as setas do teclado trocam a aba e o vídeo.
- **Links:** os internos (corre-mais, smash-leads, as 3 páginas do Tartarugas) e todos os externos respondem 200.
- **Desempenho num celular simples simulado** (CPU 4× mais lenta, 150 ms de latência, 1,6 Mbps):

| Servidor | LCP | CLS | Peso inicial |
|---|---|---|---|
| Com gzip, como o GitHub Pages | ~1,5 s | 0 | ~270 KB (~680 KB com o 3D) |
| Python, sem gzip | ~2,0–2,1 s | 0 | ~318 KB |
| Site antigo no ar | ~1,5 s | | ~1,5 MB |

  O 3D, ao iniciar, trava por ~200–270 ms, uma única vez e só quando a seção aparece.
- **Contraste da paleta:** validado com `validarTema` do lab, todos os pares ok nos dois modos.

## 10. Commits em `redesign-premium` (nenhum enviado)
| Commit | Etapa |
|---|---|
| c1f8c3b | Ativos reais: capturas, mockups Blender, gravações, fontes |
| 613b916 | Nova página inicial |
| fe6ee97 | Cópia da página Smash Leads |
| 2e6569c | SEO (OG, robots, sitemap, 404) e ajustes de composição |
| 4ac3168 | Título do hero visível desde o primeiro quadro (LCP) |
| deda188 | Primeira troca de bastão e nota de origem do 3D |
| d3801bf | Refinamento cromático: azul e prata do logotipo |
| 5cba2b6 | Troca de bastão completa (perfil principal) |
| 13cc123 | Smash Floating Showcase no hero (perfil backup) |
| (último) | Esta troca de bastão atualizada |

## 11. Entregas já feitas (pasta de entrega)
- `RELATORIO-REDESIGN.md`: relatório completo, com a seção de atualização das cores.
- `capturas/`: 36 telas na versão azul e prata. A versão anterior está em `capturas-versao-limao/`.
- Comparativos:
  - site antigo × novo: `comparativo-desktop.jpg` e `comparativo-celular.jpg`, ainda na versão verde-limão;
  - verde-limão × azul e prata: `comparativo-cores-desktop.jpg` e `comparativo-cores-celular.jpg`.
- `video/navegacao-desktop.mp4` e `navegacao-celular.mp4`: **ainda na versão verde-limão**.
- `video/vitrine-desktop.mp4` e `vitrine-celular.mp4` (17/12, ~15h40): a Smash Floating Showcase girando pelos 5 projetos, para o Kennedy avaliar.

## 12. Pendências
**Técnicas**
1. Regravar os vídeos de navegação na versão azul e prata (`.trabalho/grava.cjs`) e refazer o comparativo antigo × novo, depois que o Kennedy aprovar as cores.
2. Antes de publicar, decidir se `TROCA-DE-BASTAO.md` e `fonte/` ficam fora do ar. Sugestão: um `_config.yml` com `exclude`, ou tirá-los do commit de publicação.
3. Os logos antigos sem uso (`assets/logo-*.png`, ~2,7 MB) seguem no repositório sem efeito no site. Decidir se apaga.
4. A cópia de `smash-leads.html` foi commitada na branch. Na publicação, conciliar com as mudanças não commitadas da pasta original.
5. O DNS de `www.smashmidias.com.br` ficou fora do escopo.

**De conteúdo e visuais (dependem do Kennedy)**
1. Aprovação final das cores e de cada componente, e depois o **"Pode publicar"**.
2. Autorização para mostrar as telas de BTC, Esquadrão, Beleza em sua Mão e Fast Veículos.
3. Fast Veículos não tem URL pública conhecida, por isso o capítulo ficou sem link.
4. Smash OS aparece só em texto. Capturas com dados de demonstração precisam do Kennedy logado.
5. Depoimentos com nome e autorização, se ele quiser essa seção de volta.

## 13. SMASH FLOATING SHOWCASE (feita em 17/12, commit 13cc123, **em avaliação**)
Pedido do Kennedy: as telas flutuantes do hero viram uma vitrine 3D que troca o projeto em destaque a cada 3 s, com as mesmas dimensões, composição, imagens reais e identidade.

**Como funciona**
- `index.html`: `#vitrine` envolve o `#palco` (continua `aria-hidden`) e os controles `.vitrine-controles`, que ficam fora dele.
- As 5 janelas `.janela-vitrine[data-projeto][data-slot]` (placa, esquadrao, campeonatos, fast, beleza) têm o mesmo tamanho e mudam de lugar trocando o `data-slot`:
  - `principal`: em destaque;
  - `fundo`: o próximo, atrás e esmaecido;
  - `saindo`: o anterior indo para a esquerda e para o fundo;
  - `espera`: fila invisível.
- **Atenção:** antes a janela do fundo ficava no fluxo e empurrava a principal. Por isso o `top` da principal soma `32,5cqw + 28px` (desktop) e `38,75cqw + 28px` (tablet). O primeiro quadro ficou idêntico ao anterior; foi conferido lado a lado nas 3 larguras.
- **O aparelho e a tela solta acompanham o projeto** (`.vitrine-item[data-projeto]`, `data-ativo`):
  - Placa: celular do Placa, com o dashboard na tela solta;
  - Esquadrão e Fast: os celulares do Blender;
  - Campeonatos: o tablet;
  - Beleza: moldura em CSS com a tela real do celular.
  A tela solta só aparece no Placa, porque nos outros ela repetiria a tela do celular.
- `site.css`: o bloco "Smash Floating Showcase" usa as variáveis `--x/--y/--z/--s/--giro/--incl` por lugar, em `cqw/cqh` (o `.palco` tem `container-type: size`). Curva `--mover` (0.77, 0, 0.175, 1), 1,2 s. Os controles e o progresso dos pontos também estão lá.
- `site.js`, bloco "Smash Floating Showcase":
  - as imagens dos outros projetos só carregam depois do `load` (`requestIdleCallback`), e a troca espera a imagem decodificar;
  - pausa quando há foco de **teclado** nos controles, mouse sobre eles, o hero fora da tela ou a aba escondida;
  - o botão Pausar/Retomar resolve o WCAG 2.2.2;
  - apertar Retomar vence a pausa de foco e de mouse até a pessoa sair dos controles (padrão APG);
  - legenda com `aria-live` só quando a pessoa troca manualmente.
- No celular os controles ficam abaixo do palco, sem as setas (os pontos navegam). O nome pode quebrar em 2 linhas, e os alvos têm 28×40 px.
- **Movimento reduzido:** começa parada, sem flutuar. A troca manual funciona, sem animação.

**Testes (17/12)**
- `.trabalho/validar.cjs` no servidor com gzip (5311):
  - axe 0 em 1440, 820 e 390 px, sem rolagem lateral e sem erros no console;
  - LCP de 1,46 a 1,51 s e CLS 0 no celular simples simulado;
  - funciona sem JS e sem WebGL.
- `.trabalho/vitrine-testes.cjs`:
  - a pausa segura por 7 s e retomar volta a girar;
  - teclado: Enter num ponto troca, anuncia e segura com foco;
  - fora da tela, para;
  - movimento reduzido conferido;
  - axe da vitrine no celular: 0.
- Outros scripts:
  - `.trabalho/estados.cjs`: captura os 5 estados;
  - `.trabalho/transicao.cjs`: quadros de uma troca;
  - `.trabalho/grava-vitrine.cjs`: os vídeos.

**Falta**
- Avaliação estética do Kennedy:
  - tempo de 3 s;
  - a barra de controles sobre a base da cena no computador;
  - o celular do projeto agora aparece no primeiro quadro (antes era o do Esquadrão).
- Gestos de arrastar para trocar no celular não foram feitos; a navegação é pelos pontos.
- Não foi testada em celular físico.
- Publicação só com o "Pode publicar".

## 15. SMASH MÍDIAS LIVING EXPERIENCE (17/12, ~16h15, **em avaliação**)
Pedido do Kennedy, em resumo:
- vitrine ainda mais profunda;
- o anel 3D da Demonstração girando sozinho, com a tela da frente em destaque;
- vídeos tocando sozinhos e alternando;
- auditoria de movimento do site;
- depois da aprovação, virar componentes no Smash Design Lab.

**Feito**
- **Vitrine:** principal com `--z: 220px; --s: 1.16` (no tablet `150px / 1.1`), halo fixo `.vitrine .palco::before` e borda prateada. Fundo com escala 0,5 e anterior com 0,44, mais apagados.
- **Anel** (`fonte/anel-3d.src.js` → `node fonte/construir-anel.mjs "<lab>/node_modules"`):
  - giro por etapas: parada de 1,8 s e viagem de 1,3 s com ease-in-out;
  - a tela da frente ganha escala de +20%, cor, moldura azul e reflexo;
  - arrastar e soltar encaixa na tela mais próxima.
- **Vídeos:**
  - sem `loop`; o `ended` passa para a próxima aba;
  - `aria-live` fica off na troca automática e polite na manual;
  - pausa com a aba escondida.
- **Processo:** `.etapas li::after` acende em sequência (`--i` vem do site.js).
- **Auditoria e propostas:** `smash-midias-redesign-entrega/AUDITORIA-MOVIMENTO.md`, com 5 oportunidades **não implementadas**, aguardando o ok.

**Testes**
- axe 0 nas 3 larguras;
- LCP de 1,44 a 1,51 s e CLS 0;
- funciona sem JS e sem WebGL;
- `vitrine-testes` ok;
- vídeos em ciclo: Atendimento → Fila → Caixa → Mobile → Atendimento;
- param fora da tela;
- movimento reduzido sem autoplay;
- anel com WebGL ok e sem erros;
- nada passa do hero, conferido em 1280, 1366, 1440, 1920, 820, 768 e 390 px.

**Vídeos para avaliar:** `entrega/video/vitrine-desktop.mp4`, `vitrine-celular.mp4` e `demonstracao-desktop.mp4`.

**Falta**
- a aprovação visual do Kennedy;
- depois dela, os componentes no lab (passo 6 do pedido);
- as oportunidades da auditoria, se ele aprovar.

## 16. Correção após o teste do Kennedy (17/12, ~16h45)
O Kennedy viu o anel parado e precisou apertar Play nos vídeos.

**Causa raiz (medida no Chrome dele)**
- `prefers-reduced-motion: reduce` = true, porque o Windows está com **Efeitos de animação desligado** (SPI_GETCLIENTAREAANIMATION = False).
- Com isso o site, de propósito, não carrega o anel 3D (mostra a imagem estática) e não toca vídeo sozinho.

**O que estava certo**
- WebGL ok (Intel UHD 620, D3D11);
- servidor entregando a versão nova;
- sem erros no console.

**Feito (commit desta etapa)**
- Abas agrupadas por produto: Placa em Dia PRO (Atendimento, Fila, Caixa) e Esquadrão Smash (No celular).
- Anel: 3 s em destaque e +34% na tela da frente.
- Aviso de movimento reduzido abaixo do botão do vídeo.

**Prova**
- Gravação de 34 s no Chrome instalado, com janela e GPU, sem flags de autoplay, só emulando `reduced-motion: no-preference`:
  - os vídeos tocam e alternam sozinhos (Atendimento → Fila → Caixa → No celular);
  - o anel gira e amplia.
- Arquivo: `entrega/video/demonstracao-chrome-real-34s.mp4`.

**Pendente**
- Não há gravação real do Placa em Dia PRO no celular. Precisa gravar no sistema real; não inventar.
- O Kennedy decidir se liga os Efeitos de animação no Windows: Configurações > Acessibilidade > Efeitos visuais.
- Alternativa CSS 3D para quando não há WebGL: avaliada, não feita, porque não era a causa.

## 17. Cinematic Zoom e Ultra HD (17/12, ~17h10, **em avaliação**)

### Imagens
- **Auditoria:** as telas desktop tinham no máximo 1280×800 (1440×900 capturadas a 1x) e as de celular 390×844 a 1x. A textura do anel era de 720 px.
- **Recaptura na origem** com `.trabalho/cap-hd.cjs`:
  - desktop a 1440×900 com densidade 2 = 2880×1800;
  - celular a 390×844 com densidade 3 = 1170×2532.
- Fontes de cada captura:
  - Placa: placaemdia.com.br/pro, com o banner de cookies recusado;
  - Esquadrão e Campeonatos: esquadrao-smash.web.app;
  - Fast: a pasta local `Downloads\fastveiculos`, servida só para a captura;
  - Beleza: belezaemsuamao.com.br;
  - BTC: btc-associados.web.app.
- Não foram recapturados:
  - Tartarugas no celular: sem URL conhecida;
  - os prints do Placa vindos das gravações (`tela-placa-dash`, `-fila`, `-caixa`, 540×900);
  - os vídeos, que continuam 540×900.
- **Descoberta:** nos testes headless (renderização por software) as telas 3D saem borradas, seja qual for a resolução. No Chrome real, com GPU, saem nítidas. **Confira nitidez sempre no Chrome instalado:** `.trabalho/nitidez-real.cjs`, `nit-anel.cjs`.

### Aproximação
- **Vitrine:**
  - o lugar `principal` tem como base o tamanho de chegada (`--s .72`);
  - a `@keyframes aproximar` anima `--zoom` (registrado com `@property`): a tela chega em 23%, aproxima até 42%, fica até 88% e recua até 100%;
  - ciclo de 5,6 s (`TEMPO` no JS = `--vitrine-tempo`);
  - a janela é desenhada no tamanho final (largura 86,8% e `--k` .806), com escala ≤ 1.
  - **Cuidado:** uma transição em andamento vence a animação na cascata. Por isso, durante o giro, a base do `--zoom` é 0 e o zoom só começa quando a troca termina.
  - Medido em 1920: 207 → 341 → **629 px (1,84×)**, depois recua.
- **Anel** (`fonte/anel-3d.src.js`):
  - parada de 4,5 s (≈0,9 s avançando, 3 s em destaque, 0,6 s recuando);
  - `AVANCO` 1,5, `AMPLIA` .34 e `SOBE` .42;
  - textura de 1920 px só na tela da frente e na próxima.

### Testes
- axe 0 nas 3 larguras;
- CLS 0;
- LCP igual à versão anterior medida no mesmo momento (~1,75 s com a máquina carregada);
- funciona sem JS;
- movimento reduzido mostra a vitrine parada e grande;
- `vitrine-testes` ok;
- nada sobre o texto nem para fora do hero, conferido em 1280, 1366, 1920, 2560, 820 e 390 px.

### Entrega
- `video/aproximacao-cinematografica-{1366,1920,2560}.mp4`, gravados no Chrome real, ~33 s;
- `comparativo-nitidez-antes-depois.jpg`.

### Observação
Em 2560 px o site inteiro fica limitado pela largura máxima do layout (`--max`), então a vitrine não cresce além do que aparece em 1920. Mudar isso seria outra tarefa.

## 18. Correção do título do hero e Visual Quality Standard (17/12, ~20h40, **em avaliação**)

### Causa raiz do título
1. `line-height: .94` fazia o descendente do "g"/"q" encostar no acento de "você" e no "f" itálico da linha de baixo.
2. O `<em>` com degradê (`background-clip: text`) quebrava entre "vê" e "funcionando", e o pedaço "vê" perdia a ponta do itálico (o "ê" aparecia cortado). Em 1920 isso acontecia sempre.

### Correção
- Entrelinha passou a 1.
- `"que você"` e `"vê funcionando"` não quebram mais (`span.junto` + `nowrap`).
- O degradê ganhou folga nos quatro lados, com `box-decoration-break: clone`.
- A fonte e o tamanho continuam os mesmos.
- Comparativo: `entrega/hero-titulo-antes-depois.jpg`.

### Celular e tela solta
Agora ficam nos cantos inferiores da tela principal (desktop, tablet e celular têm regras próprias). Medido a cada 250 ms durante ~17 s:
- cobrem no máximo 9% da principal no desktop, 13% no tablet e 20% no celular;
- folga até o título de 49 a 62 px;
- não passam dos controles nem da borda em 1280, 1366, 1920, 2560, 820, 390 e 360 px.

### Validação
- Quadros do ciclo inteiro no Chrome real, em 1366 e 390;
- vídeos `aproximacao-cinematografica-{1920,1366,390}.mp4` regravados;
- axe 0;
- CLS 0;
- LCP igual ao da versão anterior medida no mesmo momento (~2,1 s com a máquina carregada);
- `vitrine-testes` ok, funciona sem JS e com menos movimento.

### Visual Quality Standard
Registrado em:
- `Smash Design Lab/docs/QUALIDADE-VISUAL.md`, com as diretrizes e 7 técnicas reutilizáveis em avaliação;
- `docs/COLECOES.md`;
- `docs/ds/INTEGRACAO.md`, no commit 78279e4 do lab;
- `~/.claude/CLAUDE.md`;
- skill `smash-premium-design`.

## 19. Protocolo SMASH STUDIO QUALITY, primeira auditoria (17/12, ~21h30)

### Onde o protocolo foi registrado
- `Smash Design Lab/docs/STUDIO-QUALITY.md`, mais `COLECOES.md` e `docs/ds/INTEGRACAO.md` (commit 289e15d do lab);
- `~/.claude/CLAUDE.md`;
- skill `smash-premium-design`.

O protocolo vale para os dois perfis.

### Auditoria do site
Pasta: `entrega/STUDIO-QUALITY-PENDENTES/`, com 10 cópias numeradas e o relatório `STUDIO-QUALITY.md`.
- **Nenhuma imagem vai para o ChatGPT.** O site não tem foto própria, e telas de sistema são recapturadas na fonte.
- **Depende do Kennedy:**
  1. print 3x do app Tartarugas;
  2. painel do Placa PRO no celular a 3x;
  3. regravar os 4 vídeos de demonstração em ≥1080×1920;
  4. arquivo vetorial do logo, se existir.
- **Interno, depois disso:**
  - render novo do `mockup-tartarugas` a 1440;
  - nova imagem de compartilhamento (OG) depois da aprovação do hero;
  - remover 7 arquivos sem uso.
- **Já feito:** logotipo a 3x, `srcset` nas telas dos capítulos no celular e BTC 3x no capítulo.

## 20. Studio Quality resolvido sem depender do Kennedy (17/12, ~22h)
Regra nova: esgotar as possibilidades técnicas antes de pedir algo ao Kennedy.
- **Hero (commit caff833):** o título passa a ser limitado pela largura da coluna (`container-type: inline-size` em `.hero-texto`, `font-size: clamp(46px, min(5.9vw, (100cqi - 32px) / 6.45), 96px)`).
  - Em 1536×864 o celular encostava no fim de "você".
  - Agora a folga mínima é de 57 a 77 px durante todo o ciclo (`.trabalho/varre-titulo.cjs`).
  - Nenhuma camada sobre o título (elementFromPoint).
- **Ativos (commit 4347e5c):**
  - Placa em Dia rodando localmente: cópia de `oficina-conectada`, `DATA_DIR` temporário, porta 4010, demo@oficina.com.
    - painel `tela-placa-dash-hd.webp` 1080×1800;
    - vídeos atendimento, fila e caixa a 1080×1800.
  - Esquadrão: vídeo a 1080×2338.
  - Tartarugas: `tela-tartarugas-m-hd.webp` 1170×2532 (HomeScreen real via react-native-web) e `mockup-tartarugas-1440` renderizado no Blender.
- **Scripts reaproveitáveis:** `.trabalho/studio-quality/` (gravador CDP `grava.cjs`, `montar.sh`, `tartarugas-web/`, `mockup_celular_2x.py`).
- **Validação:**
  - axe sem violações nas três larguras;
  - CLS 0;
  - LCP igual ao da versão anterior (cerca de 2 s nesta máquina);
  - vitrine-testes ok;
  - os 4 vídeos tocam em sequência.
- **Relatório:** `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/STUDIO-QUALITY.md`. Logo original em `logo-original/`, comparação em `studio-quality-antes-depois.jpg`.
- **Depende do Kennedy:**
  - vetor do logo (não existe na máquina);
  - se quiser, avaliar o logo no ChatGPT;
  - aprovação do hero, para eu refazer a OG.
- Nada publicado, sem push.

## 21. Dois fluxos visuais e auditoria das fotos do Esquadrão (17/12, ~23h)
- **Regra nova:** SMASH DIGITAL QUALITY (o Claude captura e grava na fonte) e SMASH STUDIO QUALITY (fotos reais, inclusive dentro das interfaces), mais a auditoria visual obrigatória.
  - Registrada em `~/.claude/CLAUDE.md`, na skill, no lab (`docs/STUDIO-QUALITY.md`, COLECOES e DS INTEGRACAO; commit 9f0731f) e na memória `feedback_dois_fluxos_visuais.md`.
- **Site:**
  - capa do anel 3D a 2205 px com `srcset`;
  - nova OG 1200×630;
  - 7 imagens sem uso removidas;
  - auditoria de nitidez (`.trabalho/auditar-nitidez.cjs`) sem nenhuma imagem abaixo da densidade.
  - Vídeos de navegação da entrega regravados (1920×1080 e 1080×2336) com `.trabalho/studio-quality/grava-site.cjs`.
- **Esquadrão Smash:** auditoria das 62 fotos públicas da plataforma, só navegando. A pasta é `Downloads/esquadrao-smash-studio-quality/STUDIO-QUALITY-PENDENTES/`:
  - 17 para tratar;
  - 5 para substituir (story com texto);
  - originais maiores achados em `Downloads/Points-plataforma`, `LosRebeldes-plataforma` e `BTC ATUALIZADA/prototipo-inicio`.
  - Nada mudou na plataforma.
- Nada publicado, sem push.

## 22. Conferência final antes da publicação (17/12, ~22h40)
- **Título do hero:** `varre-titulo.cjs` mediu cerca de 12 s de ciclo em 10 tamanhos (1280 a 2560, 1024, 820, 390 e 360). Folga mínima de 57 a 90 px no desktop; no tablet e no celular a vitrine fica abaixo do texto. Nenhuma sobreposição nem corte.
- **Vitrine e carrossel 3D:** a vitrine troca sozinha (Placa → Esquadrão → Campeonatos) e o carrossel 3D gira sozinho, no desktop e no celular. `vitrine-testes.cjs` ok.
- **Vídeos: CORRIGIDO.**
  - `esquadrao-mobile.webm` (o 4º da sequência) dava erro de decodificação no Chrome (PIPELINE_ERROR_DECODE), então a sequência parava nele.
  - Causa: veio de um MP4 em yuvj420p (faixa cheia).
  - Refeito a partir do MP4, convertido para a faixa de TV (yuv420p). O `montar.sh` agora sempre converte.
  - A sequência dos 4 vídeos toca sozinha e volta ao primeiro, no desktop e no celular. O arquivo quebrado ficou só no scratch.
- **Validações:** nitidez (`auditar-nitidez.cjs`) sem nenhuma imagem abaixo da densidade nas 4 larguras; axe 0 no desktop, tablet e celular; sem rolagem lateral; CLS 0; console sem erros.
- **Identidade:** azul, prata, preto e branco, sem mudanças.
- Nada publicado, sem push. Aguarda o "Pode publicar".

## 23. Serviços 01–05: vitrines visuais (17/12, ~23h30)
- **Pedido do Kennedy:** trocar os desenhos esquemáticos dos serviços 01 a 05 por vitrines visuais, uma por serviço, ocupando cerca de 40% da linha. Fundo, tipografia, textos e numeração preservados. Os serviços 06 a 08 e o resto do site não mudaram.
- **Referências:**
  - só a 01 chegou (link do ChatGPT: hero automotivo cinematográfico, um shot do Dribbble usado apenas como direção estética);
  - as 02 a 05 não vieram anexadas. Montei pelas descrições dele; ajustar quando ele mandar.
- **Vitrines** (HTML e CSS com telas reais, sem dependências novas):
  1. palco cinematográfico: "Premium" grande ao fundo, o site real da Fast Veículos em perspectiva com luz azul e reflexo, etiquetas laterais e um brilho que varre a tela;
  2. painel real do Placa em Dia PRO (capturado a 2880×1800 do servidor local de demonstração, porta 4010, demo@oficina.com) em perspectiva, com dois cartões recortados do mesmo painel flutuando. Legenda "dados de demonstração";
  3. três aparelhos em 3D (BTC, Tartarugas e Esquadrão), com o do meio flutuando;
  4. conversa de pré-atendimento em HTML, com mensagens que entram em sequência, e o fluxo Mensagem → IA qualifica → Agenda → Pessoa revisa. Legenda "Exemplo de fluxo";
  5. campanha: post 4:5 com a foto tratada A16 do Esquadrão, story da Beleza, página do Placa PRO e o selo "Conversa iniciada no WhatsApp". Legenda "Exemplo de campanha com telas reais".
- **Imagens novas:** `serv-placa-painel-1440/2160.webp`, `serv-placa-card-lembrete.webp`, `serv-placa-card-fat.webp`, `serv-post-esquadrao-480/800.webp`.
- **Movimento:** só com o item ativo ou no hover. Com movimento reduzido fica estático e as mensagens aparecem todas.
- **Telas:** tablet e celular empilham a vitrine sob o texto; no celular as etiquetas da 01 somem e o fluxo da 04 fica na horizontal.
- **Validação:**
  - axe 0 no desktop, tablet e celular, sem rolagem lateral, CLS 0;
  - auditar-nitidez sem nenhuma imagem abaixo da densidade nas 4 larguras;
  - console limpo.
- Nada publicado, sem push.

## 24. Vitrine 01 com a imagem de referência (17/12, ~23h50) — SÓ PRÉVIA LOCAL, SEM COMMIT
- A pedido, coloquei exatamente a imagem do link do ChatGPT (Mercedes SLS, de Denis Faerman, publicada no Dribbble) na vitrine 01, para avaliação.
  - Original baixado em `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C01-referencia-mercedes/` (1529×860, sem alteração), mais o `index-antes.html`.
  - Variantes: `assets/img/serv-01-referencia-1024/1529.webp`.
  - A imagem aparece inteira, sem corte, com a legenda "Referência: Denis Faerman · Dribbble". Microanimação: aproximação de 1,5% e uma luz quente que varre a imagem.
- **Mudanças não commitadas, de propósito:** `index.html`, `site.css` e as duas webp. A imagem não tem licença comercial e mostra a marca Mercedes-Benz. Não publicar sem a autorização por escrito do autor.
- Para desfazer: `git checkout index.html assets/css/site.css` e apagar as `serv-01-referencia-*`.
- Vitrines 02 a 05 e o resto do site sem mudanças. axe 0, sem rolagem lateral, nitidez ok.

## 25. Vitrines 06, 07 e 08 com as imagens enviadas (17/12, ~00h) — PRÉVIA LOCAL, SEM COMMIT
- O Kennedy mandou 3 imagens (1672×941). Cada uma foi para o serviço correspondente ao tema:
  - celulares com conteúdo de redes → **06 Gestão de redes sociais**;
  - câmera e ilha de edição → **07 Produção audiovisual**;
  - mesa com dashboard e tablet → **08 Soluções sob medida**.
- Originais guardados em `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C06-C08-originais-recebidos/`.
- WebP em 1024 e 1672 px (`assets/img/serv-06/07/08-*`) com srcset.
- Mesmo padrão da 01: a imagem aparece inteira, sem corte, com a legenda "Imagem ilustrativa", uma aproximação de 1,5% e um brilho azul discreto que varre a imagem quando o serviço está ativo. Com movimento reduzido fica parado.
- As vitrines 01 a 05 não mudaram.
- **Validação das 8 vitrines:** desktop 1440@2 e celular 390@3; axe 0 no desktop, tablet e celular; sem rolagem lateral; nitidez sem nenhuma imagem abaixo da densidade nas 4 larguras.
- **Sem commit,** junto com a 01 (seção 24, que não pode ir ao ar sem licença). Na aprovação: commitar as 06 a 08 separadas da 01.

## 26. Entrega final do redesign premium (18/12, ~00h15)
- **Aprovado pelo Kennedy:** a direção visual das 8 vitrines da seção Serviços. Etapa de finalização; nenhum redesign novo.
- **Commit de entrega (este):**
  - vitrines 06, 07 e 08 com as imagens enviadas (`serv-06/07/08-*.webp`);
  - a vitrine 01 que vai ao ar é a de antes, o palco com o site da Fast Veículos.
- **Mercedes (vitrine 01 de referência) só na prévia local, sem commit:**
  - fica no working tree: `index.html` e `site.css` com o bloco `sv-ref`, mais `assets/img/serv-01-referencia-*.webp`, que não são rastreados;
  - cópia da prévia em `scratchpad/serv/previa-com-01/` e do original em `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C01-referencia-mercedes/`;
  - **antes de qualquer deploy,** voltar index.html e site.css ao último commit (`git checkout -- index.html assets/css/site.css`) e não enviar as `serv-01-referencia-*`. Só usar com a autorização por escrito do Denis Faerman (e conferir a marca Mercedes).
- **Validação final da versão de entrega:**
  - título do hero em 5 tamanhos durante o ciclo, ok;
  - vitrine e carrossel 3D ok (vitrine-testes);
  - os 4 vídeos em sequência, no desktop e no celular;
  - axe 0 no desktop, tablet e celular;
  - sem rolagem lateral;
  - CLS 0, LCP de cerca de 1,8 s nesta máquina;
  - auditar-nitidez sem nenhuma imagem abaixo da densidade.
- Sem push e sem publicar: aguarda o "Pode publicar".

## 27. Versão aprovada: Mercedes na vitrine 01 (18/12, ~00h30). TRAVA DE PUBLICAÇÃO
- O Kennedy aprovou a versão com a imagem da Mercedes (Denis Faerman/Dribbble) na vitrine 01, exatamente como estava na prévia, com o crédito ao autor. As oito vitrines estão preservadas.
- Commitada nesta branch (este commit), junto com `serv-01-referencia-1024/1529.webp`. O palco da Fast continua no histórico, no commit fa9b847.
- **TRAVA:** não fazer push nem deploy, mesmo com "Pode publicar", enquanto não existir `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C01-referencia-mercedes/AUTORIZACAO-denis-faerman.*`.
  - Pedido pronto para o Kennedy enviar: `PEDIDO-DE-AUTORIZACAO.md`, na mesma pasta.
  - Lembrar o Kennedy da marca Mercedes-Benz (a autorização do designer não cobre a marca).
  - **9f6f726 é a versão DEFINITIVA aprovada.** Não trocar a Mercedes pela Fast (fa9b847) sem autorização expressa do Kennedy, nem se o autor negar ou não responder: nesse caso, só avisar o Kennedy e aguardar. O design fica preservado.
- Validação desta versão: axe 0 no desktop, tablet e celular; nitidez ok nas 4 larguras. O hero, os vídeos e a vitrine não mudaram desde a seção 26.

## 28. Vitrine 01 com a imagem da Smash e PUBLICAÇÃO (18/12)
- Por ordem do Kennedy, a imagem da Mercedes saiu da vitrine 01 — Sites Premium e entrou a imagem da própria Smash Mídias com o esportivo azul royal. A imagem foi usada exatamente como veio, sem corte nem retoque, e o original está em `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C01-smash-esportivo-azul/`.
  - WebP em 1024 e 1672 px (`serv-01-smash-*`).
  - Mesmas microanimações (aproximação de 1,5% e varredura de luz, agora azul em vez de âmbar).
  - Saíram o crédito ao Denis Faerman e os arquivos `serv-01-referencia-*`. **A pendência de autorização (seções 24, 26 e 27) está encerrada.**
- Validação: axe 0 e nenhuma rolagem lateral no desktop, tablet e celular; nitidez ok nas 4 larguras; vitrine 01 conferida em 1440@2 e 390@3.
- `_config.yml` novo, que tira do ar o TROCA-DE-BASTAO.md, fonte/ e .trabalho/ (pendência técnica 2).
- Publicado com "Pode publicar" do Kennedy: push de redesign-premium para main (fast-forward), que o GitHub Pages publica em smashmidias.com.br.

## 29. Vitrine 01: VÍDEO no lugar da foto (18/12) — commit local, AGUARDA "Pode publicar"
- O Kennedy mudou de ideia: em vez da foto do esportivo azul, entra o vídeo dele, uma revelação de 3 s do mesmo carro (WhatsApp, 848×478, 30 fps). O original está em `smash-midias-redesign-entrega/STUDIO-QUALITY-PENDENTES/C01-smash-esportivo-azul/video-original-848x478.mp4`.
- Arquivos: `assets/video/serv-01-smash.webm` (VP9, 476 KB), `.mp4` (H.264, 547 KB), ambos sem áudio e em TV range; o pôster `.webp` é o último quadro. Saíram as `serv-01-smash-*.webp` da foto.
- Comportamento (site.js): toca uma vez quando metade do vídeo entra na tela e para no último quadro. Toca de novo se a pessoa sair da seção e voltar. Com movimento reduzido fica parado no pôster. Mantidos a aproximação de 1,5% e a varredura azul.
- Validado: toca e termina no desktop 1440@2 e no celular 390@3 (webm); com movimento reduzido fica parado; console limpo; axe 0; sem rolagem lateral; nitidez ok.
- **Limite de qualidade:** o vídeo veio em 848 px de largura. Na vitrine ele ocupa cerca de 518 px CSS, o que pede ~1036 px em tela 2x, então fica um pouco menos nítido que a foto. Não foi ampliado. Se o Kennedy tiver o arquivo original em 1080p ou mais, é só trocar.
- **O site no ar ainda mostra a FOTO** (commit 5038cc5). Publicar o vídeo depende do "Pode publicar".

## 14. Próxima tarefa
**Refinamento feito (17/12, ~16h30, pedido do Kennedy após ver a vitrine)**
- Principal centralizada na vertical (`top: 50%` + `-50%`), avançando para o visitante (`translateZ(140px)` + `scale(1.13)`, cerca de 25% maior).
- Lugares novos:
  - `fundo`: o próximo, atrás à direita, menor e escurecido;
  - `anterior`: o que saiu, diminui, gira e volta para o fundo à esquerda, sem chegar no texto;
  - `espera`: fila funda e invisível.
- Curva `--mover` em 1,3 s.
- A troca do aparelho e da tela solta é cruzada, então nenhum quadro fica vazio. A moldura da tela solta passou para a própria imagem, e janela sem imagem carregada fica invisível.
- Controles sempre abaixo da composição, centralizados. O palco caiu para `min(66vh, 680px)`.
- Tipografia do texto: idêntica à 5cba2b6 em 1280, 1366, 1536 e 1920 (o problema era a animação e os controles cobrindo).
- Medido ao longo de 10 s de rotação em 1280, 1366, 1440, 820 e 390 px:
  - nenhuma tela sobre o texto;
  - controles não cobrem a lista de projetos;
  - janelas não passam da base da cena.
- Testes:
  - axe 0 nas 3 larguras;
  - LCP ~1,47 s e CLS 0;
  - funciona sem JS;
  - movimento reduzido ok;
  - pausar, retomar e teclado ok.
- Aguarda a avaliação do Kennedy. Nada publicado.

Aguardar o Kennedy avaliar a vitrine (vídeos em `smash-midias-redesign-entrega/video/vitrine-*.mp4` ou a prévia em http://127.0.0.1:5310/). Depois, pelas pendências técnicas: regravar `navegacao-*.mp4` em azul e prata, que vão mostrar também a vitrine.
