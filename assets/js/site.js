/* Smash Mídias · interações do site (sem dependências). */
(function () {
  'use strict';
  var doc = document, raiz = doc.documentElement, corpo = doc.body;
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ponteiroFino = window.matchMedia('(hover: hover) and (pointer: fine)');
  var WHATS = '5511993047126';

  /* Entrada do hero: espera a tela principal decodificar (sem travar além de 1,2 s). */
  var principal = doc.querySelector('.janela-principal img');
  var liberou = false;
  function liberar() { if (liberou) return; liberou = true; requestAnimationFrame(function () { corpo.classList.add('pronto'); }); }
  if (principal && principal.decode) principal.decode().then(liberar, liberar); else liberar();
  setTimeout(liberar, 1200);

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

  /* Revelação suave ao rolar */
  var revelar = doc.querySelectorAll('.secao-cabeca, .mais-projetos li, .etapas li, .briefing, .contato-texto, .demo-player, .demo-3d');
  if ('IntersectionObserver' in window) {
    var obRevela = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); obRevela.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revelar.forEach(function (el, i) {
      el.classList.add('revela');
      if (el.parentElement && el.parentElement.classList.contains('etapas')) el.style.transitionDelay = (i % 7) * 60 + 'ms';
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

  /* Demonstração: abas com vídeos reais */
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
  function escolherAba(aba, focar) {
    abas.forEach(function (a) { var sim = a === aba; a.setAttribute('aria-selected', String(sim)); a.tabIndex = sim ? 0 : -1; });
    painel.setAttribute('aria-labelledby', aba.id);
    var nome = aba.getAttribute('data-video');
    video.pause();
    video.poster = 'assets/video/' + nome + '.webp';
    video.innerHTML = '<source src="assets/video/' + nome + '.webm" type="video/webm"><source src="assets/video/' + nome + '.mp4" type="video/mp4">';
    video.load();
    legenda.textContent = aba.getAttribute('data-legenda');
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
    new IntersectionObserver(function (es) { videoVisivel = es[0].isIntersecting; tocarSePuder(); }, { threshold: .35 }).observe(video);
    atualizarPausa();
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
        doc.getElementById('anelDica').textContent = 'Arraste para girar as telas. Use o botão para parar o giro automático.';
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
