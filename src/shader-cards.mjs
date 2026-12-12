// Fundo animado dos cards de escolha (turmas e pacote em destaque).
// Versão em WebGL puro inspirada no efeito "Warp", com as cores da marca.
// Sem dependências: funciona no site estático e respeita a CSP (script-src 'self').

const palettes = {
  'enem-med': { colors: ['#0b0066', '#2000f5', '#6b5cff', '#c9c2ff'], shape: 0, scale: 9, swirl: 0.7 },
  'unimontes-pro': { colors: ['#5c1c00', '#ff5b05', '#ff8f45', '#ffd9c2'], shape: 1, scale: 12, swirl: 0.9 },
  'ufvjm-pro': { colors: ['#0b0066', '#2000f5', '#ff5b05', '#ffd9c2'], shape: 1, scale: 11, swirl: 0.75 },
  'mix-enem-unimontes': { colors: ['#150f1d', '#2000f5', '#ff5b05', '#8f84ff'], shape: 0, scale: 10, swirl: 0.8 },
  redacao: { colors: ['#150f1d', '#3b2bd9', '#9d93ff', '#efedff'], shape: 1, scale: 13, swirl: 0.75 },
  matematica: { colors: ['#150f1d', '#c24100', '#ff5b05', '#2000f5'], shape: 0, scale: 12, swirl: 0.8 },
  infinity: { colors: ['#0b0066', '#2000f5', '#ff5b05', '#7d70ff'], shape: 1, scale: 11, swirl: 0.85 },
};

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAGMENT = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
uniform float shape;uniform float scale;uniform float swirl;
vec2 h(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
return mix(mix(dot(h(i),f),dot(h(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),mix(dot(h(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(h(i+vec2(1.,1.)),f-vec2(1.,1.)),u.x),u.y);}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);
  float s=t*.09;
  for(int i=1;i<7;i++){float k=float(i);p+=swirl*vec2(sin(p.y*k*1.25+s*k),cos(p.x*k*1.1-s*k))/k*.32;}
  float f=.5+.5*sin(p.x*2.1+p.y*1.3+n(p*1.7+s)*2.6+s*2.);
  float pat;
  if(shape<.5){pat=sin(p.x*scale)*sin(p.y*scale);pat=smoothstep(-.35,.35,pat)-.5;}
  else{vec2 g=fract(p*scale/6.2832)-.5;pat=.5-smoothstep(.12,.32,length(g));}
  f=clamp(f+pat*.16,0.,1.);
  vec3 col=f<.3333?mix(c0,c1,f*3.):f<.6666?mix(c1,c2,(f-.3333)*3.):mix(c2,c3,(f-.6666)*3.);
  gl_FragColor=vec4(col,1.);
}`;

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function setup(canvas, config) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const u = name => gl.getUniformLocation(program, name);
  config.colors.forEach((color, i) => gl.uniform3fv(u(`c${i}`), rgb(color)));
  gl.uniform1f(u('shape'), config.shape);
  gl.uniform1f(u('scale'), config.scale);
  gl.uniform1f(u('swirl'), config.swirl);
  const resolution = u('r');
  const time = u('t');
  const offset = Math.random() * 40;
  return {
    draw(seconds) {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75;
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
      gl.viewport(0, 0, width, height);
      gl.uniform2f(resolution, width, height);
      gl.uniform1f(time, seconds + offset);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

export function initShaderCards(root = document) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...root.querySelectorAll('[data-shader]')];
  const live = new Set();
  const items = cards.map(card => {
    const canvas = card.querySelector('canvas');
    const renderer = canvas && setup(canvas, palettes[card.dataset.shader] || palettes['enem-med']);
    if (!renderer) return null;
    card.classList.add('has-shader');
    return { card, renderer };
  }).filter(Boolean);
  if (!items.length) return;

  items.forEach(item => item.renderer.draw(0));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const item = items.find(i => i.card === entry.target);
      if (entry.isIntersecting) live.add(item); else live.delete(item);
    });
  }, { rootMargin: '80px' });
  items.forEach(item => observer.observe(item.card));

  let last = 0;
  const start = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (reduced.matches || document.hidden || now - last < 33) return;
    last = now;
    const seconds = (now - start) / 1000;
    live.forEach(item => item.renderer.draw(seconds));
  }
  requestAnimationFrame(frame);
  window.addEventListener('resize', () => items.forEach(item => item.renderer.draw((performance.now() - start) / 1000)));
}
