// @ts-nocheck
/* Décor Three.js : poussière de craie qui fuit la souris + lumière chaude. Un seul canvas, sur l'accueil, en pause hors écran. */
/* Three.js n'est téléchargé que sur grand écran, sans réduction des animations. */
let THREE;
const hero = document.getElementById('accueil'), canvas = document.getElementById('poussiere');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!RM && innerWidth >= 768 && canvas){ import('three').then(m => { THREE = m; try { start(); } catch (e) { canvas.remove(); } }).catch(() => canvas.remove()); } else if (canvas) canvas.remove();
function start(){
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:false, powerPreference:'low-power', premultipliedAlpha:true});
  const dpr = Math.min(devicePixelRatio || 1, 1.5); renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);
  let W = 1, H = 1;
  const lumiere = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms:{uT:{value:0}, uR:{value:new THREE.Vector2(1, 1)}, uM:{value:new THREE.Vector2(.5, .5)}, uK:{value:1}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`precision mediump float;varying vec2 vUv;uniform float uT;uniform vec2 uR;uniform vec2 uM;uniform float uK;
      void main(){float asp=uR.x/uR.y;vec2 q=vec2(vUv.x*asp,vUv.y);vec2 src=vec2((-.1+uM.x*.14)*asp,1.35);
      vec2 d=q-src;float ang=atan(d.x,-d.y);float rays=.55+.45*sin(ang*21.+uT*.3)*sin(ang*8.-uT*.2);
      float fall=smoothstep(2.1,.1,length(d));float glow=exp(-length(q-vec2(.16*asp,1.02))*2.4);
      float a=(rays*.12*fall+glow*.28)*uK;vec3 c=mix(vec3(1.,.6,.26),vec3(1.,.85,.6),glow);gl_FragColor=vec4(c*a,a*.45);}`,
    transparent:true, depthTest:false, depthWrite:false, premultipliedAlpha:true}));
  lumiere.frustumCulled = false; scene.add(lumiere);
  const NA = 320, NB = 600, N = NA + NB;
  const pos = new Float32Array(N * 3), al = new Float32Array(N), sz = new Float32Array(N);
  const sx = new Float32Array(N), sy = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
  const vie = new Float32Array(N), vieMax = new Float32Array(N), base = new Float32Array(N), ph = new Float32Array(N);
  const geo = new THREE.BufferGeometry();
  const aPos = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage), aAl = new THREE.BufferAttribute(al, 1).setUsage(THREE.DynamicDrawUsage), aSz = new THREE.BufferAttribute(sz, 1);
  geo.setAttribute('position', aPos); geo.setAttribute('aAlpha', aAl); geo.setAttribute('aSize', aSz);
  const mat = new THREE.ShaderMaterial({uniforms:{uD:{value:dpr}},
    vertexShader:'attribute float aSize;attribute float aAlpha;varying float vA;uniform float uD;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uD;}',
    fragmentShader:'precision mediump float;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d)*vA;if(a<.01)discard;gl_FragColor=vec4(vec3(.97,.95,.9)*a,a*.8);}',
    transparent:true, depthTest:false, depthWrite:false, premultipliedAlpha:true});
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  function resize(){ W = hero.clientWidth; H = hero.clientHeight; renderer.setSize(W, H, false); cam.right = W; cam.bottom = -H; cam.updateProjectionMatrix(); lumiere.material.uniforms.uR.value.set(W, H); }
  resize();
  for (let i = 0; i < NA; i++){ sx[i] = Math.random() * W; sy[i] = Math.random() * H; sz[i] = 1.4 + Math.random() * 3.2; base[i] = .12 + Math.random() * .45; ph[i] = Math.random() * 6.28; vx[i] = (Math.random() - .5) * 6; vy[i] = (Math.random() - .5) * 4; }
  aSz.needsUpdate = true;
  const souris = {x:-9999, y:-9999, vx:0, vy:0};
  addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    souris.vx = x - souris.x; souris.vy = y - souris.y; souris.x = x; souris.y = y; lumiere.material.uniforms.uM.value.set(e.clientX / innerWidth, e.clientY / innerHeight); }, {passive:true});
  let bi = 0;
  window.__dust = {emit(cx, cy, n = 4){ const r = hero.getBoundingClientRect();
    for (let k = 0; k < n; k++){ const i = NA + bi; bi = (bi + 1) % NB;
      sx[i] = cx - r.left + (Math.random() - .5) * 6; sy[i] = cy - r.top + (Math.random() - .5) * 6;
      vx[i] = (Math.random() - .5) * 50; vy[i] = -Math.random() * 30; vieMax[i] = vie[i] = .9 + Math.random() * 1.2; sz[i] = 1.4 + Math.random() * 3.4; }
    aSz.needsUpdate = true; }};
  let run = false, last = 0, t = 0;
  function frame(now){
    if (!run) return;
    const dt = Math.min((now - last) / 1000, .05); last = now; t += dt;
    lumiere.material.uniforms.uK.value = hero.dataset.moment === 'nuit' ? .25 : hero.dataset.moment === 'soir' ? .7 : 1;
    souris.vx *= .85; souris.vy *= .85;
    for (let i = 0; i < NA; i++){
      vx[i] += Math.sin(t * .4 + ph[i]) * 3 * dt; vy[i] += (Math.cos(t * .3 + ph[i]) * 2 + 1.2) * dt;
      const dx = sx[i] - souris.x, dy = sy[i] - souris.y, d2 = dx * dx + dy * dy;
      if (d2 < 19600){ const d = Math.sqrt(d2) || 1, f = (1 - d / 140) * 520; vx[i] += (dx / d * f + souris.vx * 4) * dt; vy[i] += (dy / d * f + souris.vy * 4) * dt; }
      vx[i] *= .965; vy[i] *= .965; sx[i] += vx[i] * dt; sy[i] += vy[i] * dt;
      if (sx[i] < -10) sx[i] = W + 10; else if (sx[i] > W + 10) sx[i] = -10;
      if (sy[i] < -10) sy[i] = H + 10; else if (sy[i] > H + 10) sy[i] = -10;
      const faisceau = Math.exp(-Math.pow((sx[i] / W - sy[i] / H * .55 - .12) * 3, 2));
      al[i] = base[i] * (.3 + .7 * faisceau) * (.6 + .4 * Math.sin(t * 1.3 + ph[i]));
    }
    for (let i = NA; i < N; i++){ if (vie[i] <= 0){ al[i] = 0; continue; } vie[i] -= dt; vy[i] += 110 * dt; vx[i] *= .97; sx[i] += vx[i] * dt; sy[i] += vy[i] * dt; al[i] = Math.max(0, vie[i] / vieMax[i]) * .85; }
    for (let i = 0; i < N; i++){ pos[i * 3] = sx[i]; pos[i * 3 + 1] = -sy[i]; }
    aPos.needsUpdate = true; aAl.needsUpdate = true; lumiere.material.uniforms.uT.value = t;
    renderer.render(scene, cam); requestAnimationFrame(frame);
  }
  let visible = true;
  const maj = () => { const go = visible && !document.hidden; if (go && !run){ run = true; last = performance.now(); requestAnimationFrame(frame); } else if (!go) run = false; };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; maj(); }).observe(hero);
  document.addEventListener('visibilitychange', maj); new ResizeObserver(resize).observe(hero); maj();
}
