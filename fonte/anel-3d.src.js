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
    const matEspelho = new MeshBasicMaterial({ map: tex, side: DoubleSide, transparent: true, opacity: .34, color: '#8FC9FF', alphaMap: reflexo, depthWrite: false });
    const tela = new Mesh(new PlaneGeometry(w, h), mat);
    tela.position.y = h / 2 - .6;
    const moldura = new Mesh(new PlaneGeometry(w + .08, h + .08), new MeshBasicMaterial({ color: '#2A3A52' }));
    moldura.position.set(0, tela.position.y, -.01);
    const espelho = new Mesh(new PlaneGeometry(w, h), matEspelho);
    espelho.scale.y = -1; espelho.position.y = -h / 2 - .66;
    grupo.add(moldura, tela, espelho);
    tela.userData = { grupo, ang, mat, matEspelho, moldura: moldura.material };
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

  // Giro por etapas: a tela da frente fica ~1,8 s em destaque, depois o anel anda uma posição em 1,3 s
  // (aceleração e frenagem suaves). Arrastar gira na mão; ao soltar, encaixa na tela mais próxima e retoma.
  const PASSO = (Math.PI * 2) / TELAS.length, PARADA = 1800, VIAGEM = 1300;
  const easeInOut = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const corApagada = new Color('#6E7A8C'), corAcesa = new Color('#FFFFFF'), molduraApagada = new Color('#2A3A52'), molduraAcesa = new Color('#7FC4FF');
  let giro = 0, auto = true, arrastando = false, ultimoX = 0, visivel = true, quadro = 0, sobre = null;
  let fase = 'parada', inicioFase = performance.now(), de = 0, para = 0, retomarEm = 0, ultimo = performance.now();
  const ray = new Raycaster(), ponteiro = new Vector2();

  function tamanho() {
    const r = caixa.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height; camera.position.z = r.width < 520 ? 15.5 : 13.8; camera.updateProjectionMatrix();
  }
  tamanho();
  new ResizeObserver(tamanho).observe(caixa);

  function viajarPara(destino, agora) { fase = 'viagem'; de = giro; para = destino; inicioFase = agora; }
  const encaixe = () => Math.round(giro / PASSO) * PASSO;

  function laco(agora) {
    quadro = 0;
    agora = agora || performance.now();
    if (agora - ultimo > 250) inicioFase += agora - ultimo; // voltou de pausa: não pula
    ultimo = agora;
    if (!arrastando) {
      if (fase === 'viagem') {
        const t = Math.min(1, (agora - inicioFase) / VIAGEM);
        giro = de + (para - de) * easeInOut(t);
        if (t === 1) { fase = 'parada'; inicioFase = agora; }
      } else if (fase === 'solto') {
        if (agora >= retomarEm) viajarPara(encaixe(), agora);
      } else if (auto && agora - inicioFase > PARADA) viajarPara(encaixe() - PASSO, agora);
    }
    anel.rotation.y = giro;
    paineis.forEach((p) => {
      const u = p.userData;
      const frente = Math.pow(Math.max(0, Math.cos(u.ang + giro)), 6); // 1 só bem de frente
      const s = 1 + .2 * frente + (p === sobre ? .04 : 0);
      u.grupo.scale.setScalar(s);
      u.mat.color.copy(corApagada).lerp(corAcesa, .25 + .75 * frente);
      u.moldura.color.copy(molduraApagada).lerp(molduraAcesa, frente);
      u.matEspelho.opacity = .2 + .22 * frente;
    });
    renderer.render(cena, camera);
    if (visivel) quadro = requestAnimationFrame(laco);
  }
  function ligar() { if (!quadro && visivel) quadro = requestAnimationFrame(laco); }

  new IntersectionObserver((es) => { visivel = es[0].isIntersecting && !document.hidden; ligar(); }).observe(caixa);
  document.addEventListener('visibilitychange', () => { visivel = !document.hidden; ligar(); });

  const el = renderer.domElement;
  el.addEventListener('pointerdown', (e) => { arrastando = true; ultimoX = e.clientX; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    ponteiro.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (arrastando) { const dx = e.clientX - ultimoX; ultimoX = e.clientX; giro += dx * .0045; return; }
    ray.setFromCamera(ponteiro, camera);
    const hit = ray.intersectObjects(paineis)[0];
    sobre = hit ? hit.object : null;
  });
  const soltar = () => { if (!arrastando) return; arrastando = false; fase = 'solto'; retomarEm = performance.now() + 250; };
  el.addEventListener('pointerup', soltar); el.addEventListener('pointercancel', soltar);
  el.addEventListener('pointerleave', () => { sobre = null; });
  el.addEventListener('dblclick', () => {
    if (!sobre) return;
    let destino = -sobre.userData.ang; while (destino - giro > Math.PI) destino -= Math.PI * 2; while (giro - destino > Math.PI) destino += Math.PI * 2;
    viajarPara(destino, performance.now());
  });

  ligar();
  return { alternar() { auto = !auto; inicioFase = performance.now(); ligar(); return !auto; } };
}
