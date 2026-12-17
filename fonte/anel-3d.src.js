// Anel 3D de telas reais (Three.js). Fonte do arquivo assets/js/anel-3d.js.
// Gerar o arquivo final (ver TROCA-DE-BASTAO.md):
//   node fonte/construir-anel.mjs "C:/Users/Usuário/Desktop/Smash Design Lab/node_modules"
// Só é carregado pelo site.js quando há WebGL, o movimento não está reduzido e a seção chega perto.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, PlaneGeometry, MeshBasicMaterial,
  TextureLoader, SRGBColorSpace, Fog, Color, CanvasTexture, DoubleSide, Raycaster, Vector2,
} from 'three';

const TELAS = [
  ['tela-placa-pro-720.webp', 16 / 10],
  ['tela-btc-m.webp', 390 / 844],
  ['tela-esquadrao-720.webp', 16 / 10],
  ['tela-placa-dash.webp', 540 / 900],
  ['tela-campeonatos-720.webp', 16 / 10],
  ['tela-tartarugas-m.webp', 390 / 857],
  ['tela-fast-720.webp', 16 / 10],
  ['tela-beleza-720.webp', 16 / 10],
];

function degradeVertical(alto, baixo) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 128;
  const g = c.getContext('2d'); const d = g.createLinearGradient(0, 0, 0, 128);
  d.addColorStop(0, alto); d.addColorStop(1, baixo); g.fillStyle = d; g.fillRect(0, 0, 4, 128);
  return new CanvasTexture(c);
}

export function iniciar(caixa) {
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
  catch (e) { return null; }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  caixa.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const cena = new Scene();
  cena.fog = new Fog(new Color('#08090C'), 12, 22);
  const camera = new PerspectiveCamera(34, 4 / 3, .1, 60);
  camera.position.set(0, 2.6, 13.8); camera.lookAt(0, -.35, 0);

  const anel = new Group(); cena.add(anel);
  const R = 4.8, ALTURA = 1.75;
  const carregador = new TextureLoader();
  const reflexo = degradeVertical('rgba(255,255,255,0.22)', 'rgba(255,255,255,0)');
  const paineis = [];

  TELAS.forEach(([arquivo, prop], i) => {
    const ang = (i / TELAS.length) * Math.PI * 2;
    const h = prop < 1 ? ALTURA * 1.15 : ALTURA;
    const w = h * prop;
    const grupo = new Group();
    grupo.position.set(Math.sin(ang) * R, 0, Math.cos(ang) * R);
    grupo.rotation.y = ang;
    const tex = carregador.load(new URL('../img/' + arquivo, import.meta.url).href);
    tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4;
    const mat = new MeshBasicMaterial({ map: tex, side: DoubleSide, color: '#EAF0F7' });
    const tela = new Mesh(new PlaneGeometry(w, h), mat);
    tela.position.y = h / 2 - .6;
    const moldura = new Mesh(new PlaneGeometry(w + .08, h + .08), new MeshBasicMaterial({ color: '#2A3A52' }));
    moldura.position.set(0, tela.position.y, -.01);
    const espelho = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, side: DoubleSide, transparent: true, opacity: .34, color: '#8FC9FF', alphaMap: reflexo, depthWrite: false }));
    espelho.scale.y = -1; espelho.position.y = -h / 2 - .66;
    grupo.add(moldura, tela, espelho);
    tela.userData.grupo = grupo;
    anel.add(grupo); paineis.push(tela);
  });

  // chão: linha de luz e brilho suave
  const chao = new Mesh(new PlaneGeometry(14, 14), new MeshBasicMaterial({ map: (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const d = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    d.addColorStop(0, 'rgba(22,139,255,0.34)'); d.addColorStop(.38, 'rgba(101,199,255,0.10)'); d.addColorStop(.7, 'rgba(196,205,216,0.03)'); d.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = d; g.fillRect(0, 0, 256, 256); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  })(), transparent: true, depthWrite: false }));
  chao.rotation.x = -Math.PI / 2; chao.position.y = -.62; cena.add(chao);

  let giro = 0, vel = 0.0016, auto = true, arrastando = false, ultimoX = 0, visivel = true, quadro = 0, alvo = null;
  const ray = new Raycaster(), ponteiro = new Vector2(); let sobre = null;

  function tamanho() {
    const r = caixa.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.position.z = r.width < 520 ? 15.5 : 13.8; camera.updateProjectionMatrix();
  }
  tamanho();
  new ResizeObserver(tamanho).observe(caixa);

  function laco() {
    quadro = 0;
    if (!arrastando) {
      if (alvo !== null) { const d = alvo - giro; giro += d * .08; if (Math.abs(d) < .001) alvo = null; }
      else { giro += vel; if (!auto) vel *= .94; else vel += (0.0016 - vel) * .02; }
    }
    anel.rotation.y = giro;
    paineis.forEach((p) => { const s = p === sobre ? 1.05 : 1; p.scale.x += (s - p.scale.x) * .15; p.scale.y += (s - p.scale.y) * .15; });
    renderer.render(cena, camera);
    if (visivel) quadro = requestAnimationFrame(laco);
  }
  function ligar() { if (!quadro && visivel) quadro = requestAnimationFrame(laco); }

  new IntersectionObserver((es) => { visivel = es[0].isIntersecting && !document.hidden; ligar(); }).observe(caixa);
  document.addEventListener('visibilitychange', () => { visivel = !document.hidden; ligar(); });

  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => { arrastando = true; ultimoX = e.clientX; alvo = null; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    ponteiro.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (arrastando) { const dx = e.clientX - ultimoX; ultimoX = e.clientX; vel = dx * .0045; giro += vel; return; }
    ray.setFromCamera(ponteiro, camera);
    const hit = ray.intersectObjects(paineis)[0];
    sobre = hit ? hit.object : null;
  });
  const soltar = () => { arrastando = false; };
  el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
  el.addEventListener('pointerleave', () => { sobre = null; });
  el.addEventListener('dblclick', () => {
    if (!sobre) return;
    const i = paineis.indexOf(sobre); const ang = (i / TELAS.length) * Math.PI * 2;
    let destino = -ang; while (destino - giro > Math.PI) destino -= Math.PI * 2; while (giro - destino > Math.PI) destino += Math.PI * 2;
    alvo = destino;
  });

  ligar();
  return { alternar() { auto = !auto; if (auto) vel = 0.0016; ligar(); return !auto; } };
}
