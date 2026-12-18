/* Smash Mídias · interações do site (sem dependências). */
(function () {
  'use strict';
  var doc = document, raiz = doc.documentElement, corpo = doc.body;
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)');
  var WHATS = '5511993047126';

  /* Entrada do hero: espera a tela principal decodificar (sem travar além de 1,2 s). */
  var principal = doc.querySelector('.janela-vitrine[data-slot="principal"] img');
  var liberou = false;
  function liberar() { if (liberou) return; liberou = true; requestAnimationFrame(function () { corpo.classList.add('pronto'); }); }
  if (principal && principal.decode) principal.decode().then(liberar, liberar); else liberar();
  setTimeout(liberar, 600);

  /* Topo com fundo depois de rolar */
  var topo = doc.getElementById('topo');
  function aoRolar() { topo.classList.toggle('rolou', window.scrollY > 12); }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  /* Palco do hero: segue o ponteiro de leve e inclina com a rolagem */
  var cena = doc.getElementById('palcoCena');
  var hero = doc.getElementById('inicio');
  if (cena && hero) {
    var alvoX = 0, alvoY = 0, rolagem = 0, quadro = 0, heroVisivel = true;
    function desenhar() {
      quadro = 0;
      cena.style.setProperty('--rx', (alvoX + rolagem * 10).toFixed(2) + 'deg');
      cena.style.setProperty('--ry', alvoY.toFixed(2) + 'deg');
    }
    function pedir() { if (!quadro) quadro = requestAnimationFrame(desenhar); }
    hero.addEventListener('pointermove', function (e) {
      if (reduzido.matches || !ponteiroFino.matches) return;
      var r = hero.getBoundingClientRect();
      alvoY = ((e.clientX - r.left) / r.width - .5) * 7;
      alvoX = -((e.clientY - r.top) / r.height - .5) * 5;
      pedir();
    });
    hero.addEventListener('pointerleave', function () { alvoX = 0; alvoY = 0; pedir(); });
    new IntersectionObserver(function (es) { heroVisivel = es[0].isIntersecting; }).observe(hero);
    window.addEventListener('scroll', function () {
      if (reduzido.matches || !heroVisivel) return;
      rolagem = Math.min(1, window.scrollY / (hero.offsetHeight || 1));
      pedir();
    }, { passive: true });
  }

  /* Smash Floating Showcase: a cada 3 s outro projeto real vem para o destaque.
     Pausa: botão (WCAG 2.2.2), mouse ou foco nos controles, hero fora da tela, aba escondida.
     Movimento reduzido: começa parada; a troca manual continua funcionando. */
  var vitrine = doc.getElementById('vitrine');
  if (vitrine && cena) (function () {
    var TEMPO = 5600; /* igual a --vitrine-tempo: chegada 1,3 s, aproximação ~1 s, destaque ~2,6 s, recuo ~0,7 s */
    var janelas = Array.prototype.slice.call(vitrine.querySelectorAll('.janela-vitrine'));
    var ordem = janelas.map(function (j) { return j.getAttribute('data-projeto'); });
    var itens = vitrine.querySelectorAll('.vitrine-item');
    var solta = vitrine.querySelector('.tela-solta');
    var pontos = Array.prototype.slice.call(vitrine.querySelectorAll('[data-ir]'));
    var legenda = doc.getElementById('vitrineLegenda');
    var botaoPausa = vitrine.querySelector('[data-acao="pausa"]');
    var INFO = {
      placa: ['Placa em Dia PRO', 'Oficinas e centros automotivos'],
      esquadrao: ['Esquadrão Smash', 'Beach tennis na Baixada Santista'],
      campeonatos: ['Plataforma de campeonatos', 'Eventos esportivos'],
      fast: ['Fast Veículos', 'Loja de veículos, zona leste de SP'],
      beleza: ['Beleza em sua Mão', 'Agenda, pagamento e WhatsApp para salões']
    };
    var atual = 0, timer = 0, inicio = 0, resta = TEMPO, carregou = false;
    var motivos = { usuario: reduzido.matches, mouse: false, foco: false, tela: false, aba: doc.hidden, inicio: true };

    function carregar(raizEl) {
      var lista = Array.prototype.slice.call(raizEl.querySelectorAll('[data-src], [data-srcset]'));
      if (raizEl.matches('[data-src], [data-srcset]')) lista.unshift(raizEl);
      var promessas = [];
      lista.forEach(function (el) {
        if (el.dataset.srcset) { el.srcset = el.dataset.srcset; el.removeAttribute('data-srcset'); }
        if (el.dataset.src) { el.src = el.dataset.src; el.removeAttribute('data-src'); }
        if (el.tagName === 'IMG') promessas.push(el.decode ? el.decode().catch(function () {}) : Promise.resolve());
      });
      return Promise.all(promessas);
    }
    function doProjeto(nome) { return vitrine.querySelectorAll('[data-projeto="' + nome + '"]'); }
    function prontoPara(i) {
      var nome = ordem[i];
      return Promise.all(Array.prototype.map.call(doProjeto(nome), carregar))
        .then(function () { return carregar(janelas[(i + 1) % janelas.length]); });
    }
    function carregarTudo() { if (carregou) return; carregou = true; janelas.forEach(function (j) { carregar(j); }); Array.prototype.forEach.call(itens, carregar); }

    function mostrar(i, anunciar) {
      var n = janelas.length;
      atual = (i + n) % n;
      janelas.forEach(function (j, k) {
        var d = (k - atual + n) % n;
        j.setAttribute('data-slot', d === 0 ? 'principal' : d === 1 ? 'fundo' : d === n - 1 ? 'anterior' : 'espera');
      });
      var nome = ordem[atual];
      var temSolta = false;
      Array.prototype.forEach.call(itens, function (it) {
        var ativo = it.getAttribute('data-projeto') === nome;
        it.toggleAttribute('data-ativo', ativo);
        if (ativo && solta.contains(it)) temSolta = true;
      });
      solta.toggleAttribute('data-vazio', !temSolta);
      pontos.forEach(function (b) { if (b.getAttribute('data-ir') === nome) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      legenda.setAttribute('aria-live', anunciar ? 'polite' : 'off');
      legenda.querySelector('b').textContent = INFO[nome][0];
      legenda.querySelector('small').textContent = INFO[nome][1];
      resta = TEMPO;
      if (vitrine.classList.contains('girando') && !vitrine.hasAttribute('data-primeira')) vitrine.removeAttribute('data-inicio');
      vitrine.removeAttribute('data-primeira');
      agendar();
    }
    function parada() { for (var k in motivos) if (motivos[k]) return true; return false; }
    function agendar() {
      clearTimeout(timer); timer = 0;
      var p = parada();
      vitrine.classList.toggle('parada', p);
      vitrine.classList.toggle('parada-usuario', motivos.usuario);
      if (p) return;
      inicio = Date.now();
      timer = setTimeout(function () {
        var prox = (atual + 1) % janelas.length;
        motivos.inicio = true; vitrine.classList.add('parada');
        prontoPara(prox).then(function () { motivos.inicio = false; mostrar(prox, false); });
      }, resta);
    }
    function mudar(motivo, valor) {
      if (motivos[motivo] === valor) return;
      if (valor && timer) resta = Math.max(0, resta - (Date.now() - inicio));
      motivos[motivo] = valor;
      agendar();
    }
    function irManual(i) {
      prontoPara((i + janelas.length) % janelas.length).then(function () { mostrar(i, true); });
    }

    vitrine.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !vitrine.contains(b)) return;
      var acao = b.getAttribute('data-acao'), ir = b.getAttribute('data-ir');
      if (ir) irManual(ordem.indexOf(ir));
      else if (acao === 'anterior') irManual(atual - 1);
      else if (acao === 'proximo') irManual(atual + 1);
      else if (acao === 'pausa') {
        var pausar = !motivos.usuario;
        botaoPausa.setAttribute('aria-label', pausar ? 'Retomar a vitrine' : 'Pausar a vitrine');
        /* pedir para tocar vale mais que o foco/mouse nos controles, até a pessoa sair deles */
        if (!pausar) { forcado = true; motivos.mouse = false; motivos.foco = false; }
        mudar('usuario', pausar);
      }
    });
    var controles = vitrine.querySelector('.vitrine-controles'), forcado = false;
    controles.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !forcado) mudar('mouse', true); });
    controles.addEventListener('pointerleave', function () { forcado = false; mudar('mouse', false); });
    /* só o foco de teclado pausa (clicar num botão também dá foco, e isso não deve travar a vitrine) */
    controles.addEventListener('focusin', function (e) { if (!forcado && e.target.matches(':focus-visible')) mudar('foco', true); });
    controles.addEventListener('focusout', function (e) { if (!controles.contains(e.relatedTarget)) { forcado = false; mudar('foco', false); } });
    doc.addEventListener('visibilitychange', function () { mudar('aba', doc.hidden); });
    new IntersectionObserver(function (es) { mudar('tela', !es[0].isIntersecting); }, { threshold: .15 }).observe(vitrine);
    if (reduzido.matches) botaoPausa.setAttribute('aria-label', 'Retomar a vitrine');

    /* imagens dos outros projetos: só depois da página carregada (não disputam com a tela principal) */
    function depoisDeCarregar() {
      var ocioso = window.requestIdleCallback || function (f) { setTimeout(f, 200); };
      ocioso(function () { carregarTudo(); });
      /* a primeira troca espera a entrada do hero terminar */
      setTimeout(function () { vitrine.setAttribute('data-inicio', ''); vitrine.setAttribute('data-primeira', ''); vitrine.classList.add('girando'); motivos.inicio = false; mostrar(0, false); }, 2400);
    }
    if (doc.readyState === 'complete') depoisDeCarregar(); else window.addEventListener('load', depoisDeCarregar);
  })();

  /* Revelação suave ao rolar */
  var revelar = doc.querySelectorAll('.secao-cabeca, .mais-projetos li, .etapas li, .briefing, .contato-texto, .demo-player, .demo-3d');
  if ('IntersectionObserver' in window) {
    var obRevela = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); obRevela.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revelar.forEach(function (el, i) {
      el.classList.add('revela');
      if (el.parentElement && el.parentElement.classList.contains('etapas')) { el.style.transitionDelay = (i % 7) * 60 + 'ms'; el.style.setProperty('--i', i % 7); }
      obRevela.observe(el);
    });
  }

  /* Projetos: o capítulo no centro da tela escolhe a cena do palco fixo */
  var capitulos = doc.querySelectorAll('.capitulo');
  var cenas = doc.querySelectorAll('.cena-projeto');
  var pontos = doc.querySelectorAll('#trilho li');
  if (capitulos.length && 'IntersectionObserver' in window) {
    var obCap = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.getAttribute('data-cena');
        cenas.forEach(function (c) { c.classList.toggle('ativo', c.getAttribute('data-cena') === id); });
        capitulos.forEach(function (c, i) { if (pontos[i]) pontos[i].classList.toggle('ativo', c === e.target); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    capitulos.forEach(function (c) { obCap.observe(c); });
    if (pontos[0]) pontos[0].classList.add('ativo');
  }

  /* Serviços: o item no meio da tela acende (no celular não existe hover) */
  var servicos = doc.querySelectorAll('.servico');
  if (servicos.length && 'IntersectionObserver' in window) {
    var obServ = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('ativo', e.isIntersecting); });
    }, { rootMargin: '-42% 0px -42% 0px' });
    servicos.forEach(function (s) { obServ.observe(s); });
  }

  /* Serviços 01: o vídeo da vitrine toca uma vez ao entrar na tela e para no último quadro.
     Com movimento reduzido fica no pôster (o próprio último quadro). */
  var videoServ = doc.querySelector('.sv-ref-video');
  if (videoServ && !reduzido.matches && 'IntersectionObserver' in window) {
    var servPronto = true;
    new IntersectionObserver(function (es) {
      var e = es[0];
      if (e.intersectionRatio >= .5 && servPronto) {
        servPronto = false;
        videoServ.preload = 'auto';
        try { videoServ.currentTime = 0; } catch (x) {}
        var p = videoServ.play(); if (p && p.catch) p.catch(function () {});
      } else if (!e.isIntersecting) {
        servPronto = true;
      }
    }, { threshold: [0, .5] }).observe(videoServ);
  }

  /* Menu: marca a seção atual */
  var linksMenu = doc.querySelectorAll('.menu a');
  if (linksMenu.length && 'IntersectionObserver' in window) {
    var obMenu = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        linksMenu.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    ['projetos', 'servicos', 'demonstracao', 'processo', 'contato', 'inicio'].forEach(function (id) { var s = doc.getElementById(id); if (s) obMenu.observe(s); });
  }

  /* Demonstração: vídeos reais que tocam sozinhos quando aparecem e passam para o próximo ao terminar
     (sem som, no lugar, em ciclo). Pausa fora da tela e com a aba escondida; movimento reduzido começa parado. */
  var video = doc.getElementById('demoVideo');
  var abas = Array.prototype.slice.call(doc.querySelectorAll('.abas [role="tab"]'));
  var legenda = doc.getElementById('demoLegenda');
  var painel = doc.getElementById('painel-video');
  var pausa = doc.getElementById('demoPausa');
  var pausadoPeloUsuario = reduzido.matches, videoVisivel = false;
  function atualizarPausa() {
    var parado = video.paused;
    pausa.textContent = parado ? 'Reproduzir vídeo' : 'Pausar vídeo';
    pausa.setAttribute('aria-pressed', String(parado));
  }
  function tocarSePuder() {
    if (videoVisivel && !pausadoPeloUsuario) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    else video.pause();
  }
  function escolherAba(aba, focar, automatico) {
    legenda.setAttribute('aria-live', automatico ? 'off' : 'polite');
    abas.forEach(function (a) { var sim = a === aba; a.setAttribute('aria-selected', String(sim)); a.tabIndex = sim ? 0 : -1; });
    painel.setAttribute('aria-labelledby', aba.id);
    var nome = aba.getAttribute('data-video');
    video.pause();
    video.poster = 'assets/video/' + nome + '.webp';
    video.innerHTML = '<source src="assets/video/' + nome + '.webm" type="video/webm"><source src="assets/video/' + nome + '.mp4" type="video/mp4">';
    video.load();
    legenda.innerHTML = '';
    var b = doc.createElement('b'); b.textContent = aba.getAttribute('data-produto');
    legenda.append(b, ' ' + aba.getAttribute('data-legenda'));
    tocarSePuder();
    if (focar) aba.focus();
  }
  if (video && abas.length) {
    abas.forEach(function (a, i) {
      a.addEventListener('click', function () { escolherAba(a); });
      a.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = abas[(i + 1) % abas.length];
        if (e.key === 'ArrowLeft') n = abas[(i - 1 + abas.length) % abas.length];
        if (e.key === 'Home') n = abas[0];
        if (e.key === 'End') n = abas[abas.length - 1];
        if (n) { e.preventDefault(); escolherAba(n, true); }
      });
    });
    pausa.addEventListener('click', function () {
      pausadoPeloUsuario = !video.paused ? true : false;
      if (pausadoPeloUsuario) video.pause(); else { videoVisivel = true; tocarSePuder(); }
    });
    video.addEventListener('play', atualizarPausa);
    video.addEventListener('pause', atualizarPausa);
    video.addEventListener('ended', function () {
      var i = abas.findIndex(function (a) { return a.getAttribute('aria-selected') === 'true'; });
      escolherAba(abas[(i + 1) % abas.length], false, true);
    });
    new IntersectionObserver(function (es) { videoVisivel = es[0].isIntersecting; tocarSePuder(); }, { threshold: .35 }).observe(video);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) video.pause(); else tocarSePuder(); });
    atualizarPausa();
    if (reduzido.matches) { var aviso = doc.createElement('p'); aviso.className = 'nota'; aviso.textContent = 'Seu aparelho pede menos movimento, então os vídeos não tocam sozinhos. Use o botão para assistir.'; pausa.after(aviso); }
  }

  /* Objeto 3D: só carrega WebGL quando chega perto, se o aparelho aguenta e se o movimento é permitido */
  var anel = doc.getElementById('anel');
  function podeWebGL() {
    if (reduzido.matches) return false;
    var con = navigator.connection; if (con && (con.saveData || /2g/.test(con.effectiveType || ''))) return false;
    if (navigator.deviceMemory && navigator.deviceMemory < 2) return false;
    try { var c = doc.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
  }
  if (anel && 'IntersectionObserver' in window) {
    var obAnel = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      obAnel.disconnect();
      if (!podeWebGL()) return;
      import('./anel-3d.js').then(function (m) {
        var ctl = m.iniciar(anel);
        if (!ctl) return;
        anel.classList.add('webgl');
        var b = doc.getElementById('anelPausa');
        b.hidden = false;
        b.addEventListener('click', function () {
          var parado = ctl.alternar();
          b.textContent = parado ? 'Retomar giro' : 'Pausar giro';
          b.setAttribute('aria-pressed', String(parado));
        });
        doc.getElementById('anelDica').textContent = 'As telas giram sozinhas e cada projeto para um instante na frente. Arraste para girar na mão, ou pare o giro pelo botão.';
      }).catch(function () { /* fica a imagem estática */ });
    }, { rootMargin: '300px 0px' });
    obAnel.observe(anel);
  }

  /* Briefing → WhatsApp com a mensagem pronta */
  var form = doc.getElementById('briefing');
  if (form) {
    var nome = doc.getElementById('f-nome'), erro = doc.getElementById('f-nome-erro');
    nome.addEventListener('input', function () { if (nome.value.trim()) { erro.hidden = true; nome.removeAttribute('aria-invalid'); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = nome.value.trim();
      if (!n) { erro.hidden = false; nome.setAttribute('aria-invalid', 'true'); nome.focus(); return; }
      var tipos = Array.prototype.map.call(form.querySelectorAll('input[name="tipo"]:checked'), function (i) { return i.value; });
      var empresa = doc.getElementById('f-empresa').value.trim();
      var msg = doc.getElementById('f-msg').value.trim();
      var linhas = ['Olá, Smash Mídias! Sou ' + n + (empresa ? ' (' + empresa + ')' : '') + '.'];
      if (tipos.length) linhas.push('Preciso de: ' + tipos.join(', ') + '.');
      if (msg) linhas.push(msg);
      linhas.push('Vim pelo site.');
      window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
    });
  }

  /* WhatsApp fixo: aparece depois do hero e some no contato */
  var whats = doc.getElementById('whatsFixo');
  var contato = doc.getElementById('contato');
  if (whats && hero && contato && 'IntersectionObserver' in window) {
    var noHero = true, noContato = false;
    function mostrar() { whats.classList.toggle('visivel', !noHero && !noContato); }
    new IntersectionObserver(function (es) { noHero = es[0].isIntersecting; mostrar(); }).observe(hero);
    new IntersectionObserver(function (es) { noContato = es[0].isIntersecting; mostrar(); }).observe(contato);
  }
})();
