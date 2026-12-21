// ---------------- math ----------------
const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const add = (a, b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
const mul = (a, s) => [a[0]*s, a[1]*s, a[2]*s];
const dot = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const nrm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
const lerp = (a, b, f) => a + (b - a) * f;
const lerp3 = (a, b, f) => [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)];
const cl = x => Math.max(0, Math.min(1, x));
const eo = x => { x = cl(x); return 1 - Math.pow(1 - x, 3); };
const eio = x => { x = cl(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2; };
const eb = x => { x = cl(x); if (x <= 0) return 0; if (x >= 1) return 1; const c1 = 1.70158, c3 = c1 + 1; return 1 + c3*Math.pow(x-1, 3) + c1*Math.pow(x-1, 2); };
const P = (t, a, d = 0.4, f = eo) => f((t - a) / d);
const win = (t, a, b, fi = .3, fo = .3) => t < a || t > b ? 0 : Math.min(eo((t - a) / fi), 1 - eio((t - (b - fo)) / fo));
let seed = 12345; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const M4 = {
  id: () => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1],
  mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k*4+r] * b[c*4+k]; o[c*4+r] = s; } return o; },
  T(x, y, z) { const m = M4.id(); m[12] = x; m[13] = y; m[14] = z; return m; },
  S(x, y, z) { const m = M4.id(); m[0] = x; m[5] = y; m[10] = z; return m; },
  RY(a) { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; },
  RZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]; },
  RX(a) { const c = Math.cos(a), s = Math.sin(a); return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]; },
  persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2); return [t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)/(n-f),-1, 0,0,2*f*n/(n-f),0]; },
  ortho(l, r, b, t, n, f) { return [2/(r-l),0,0,0, 0,2/(t-b),0,0, 0,0,-2/(f-n),0, -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]; },
  look(e, c, u) { const z = nrm(sub(e, c)), x = nrm(cross(u, z)), y = cross(z, x);
    return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,e),-dot(y,e),-dot(z,e),1]; },
  ap(m, p) { const x = m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12], y = m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13], z = m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14], w = m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15]; return [x, y, z, w]; },
  chain(...ms) { return ms.reduce((a, b) => M4.mul(a, b)); }
};
function hex(h, j = 0) { h = h.replace('#', ''); let c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255);
  if (j) { const k = 1 + (rnd() - .5) * 2 * j; c = c.map(v => Math.min(1, v * k)); } return c; }

// ---------------- GL ----------------
const cv3 = document.createElement('canvas'); cv3.width = W; cv3.height = H;
const gl = cv3.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true, alpha: false });
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
function prog(vs, fs) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aN'); gl.bindAttribLocation(p, 2, 'aC'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p); const u = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u }; }
const MAIN = prog(`#version 300 es
in vec3 aP; in vec3 aN; in vec3 aC;
uniform mat4 uVP, uM, uL;
out vec3 vN; out vec3 vC; out vec4 vLP; out vec3 vW;
void main(){ vec4 w = uM*vec4(aP,1.); vW = w.xyz; vN = mat3(uM)*aN; vC = aC; vLP = uL*w; gl_Position = uVP*w; }`,
`#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vN; in vec3 vC; in vec4 vLP; in vec3 vW;
uniform sampler2DShadow uSh; uniform vec3 uLd, uTint, uSky, uFog, uEye, uSun; uniform float uTintA, uAlpha, uEmis, uShOn, uClip;
out vec4 o;
void main(){
  if(vW.y > uClip) discard;
  vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n;
  vec3 p = vLP.xyz/vLP.w*0.5+0.5; float s = 0.;
  for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) s += texture(uSh, vec3(p.xy+vec2(i,j)/2048., p.z-0.0012));
  s /= 9.; if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||uShOn<0.5) s = 1.;
  vec3 c = mix(vC, uTint, uTintA);
  float d = max(dot(n, -uLd), 0.);
  float hemi = 0.5+0.5*n.y;
  vec3 amb = mix(vec3(0.42,0.36,0.32), uSky, hemi)*0.58;
  vec3 lit = c*(amb + uSun*d*mix(0.35,1.0,s)*0.9);
  lit = mix(lit, c, uEmis);
  float f = clamp((length(vW-uEye)-55.)/140., 0., 0.55); lit = mix(lit, uFog, f);
  o = vec4(lit, uAlpha);
}`);
const SHP = prog(`#version 300 es
in vec3 aP; uniform mat4 uL, uM; void main(){ gl_Position = uL*uM*vec4(aP,1.); }`,
`#version 300 es
precision highp float; out vec4 o; void main(){ o = vec4(1.); }`);
const SKY = prog(`#version 300 es
in vec3 aP; out vec2 v; void main(){ v = aP.xy; gl_Position = vec4(aP.xy, 0.999, 1.); }`,
`#version 300 es
precision highp float; in vec2 v; uniform vec3 uTop, uHor; out vec4 o;
void main(){ float k = clamp((v.y+0.2)/1.2, 0., 1.); o = vec4(mix(uHor, uTop, pow(k, 0.8)), 1.); }`);
// shadow map
const SM = 2048;
const shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shTex);
gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
const shFB = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shFB);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
const quadVAO = (() => { const v = gl.createVertexArray(); gl.bindVertexArray(v); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,0, 1,-1,0, 1,1,0, -1,-1,0, 1,1,0, -1,1,0]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); return v; })();

// ---------------- mesh builder ----------------
class MB {
  constructor() { this.p = []; this.n = []; this.c = []; }
  tri(a, b, c, col) { const n = nrm(cross(sub(b, a), sub(c, a))); for (const v of [a, b, c]) { this.p.push(v[0], v[1], v[2]); this.n.push(n[0], n[1], n[2]); this.c.push(col[0], col[1], col[2]); } return this; }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); return this; }
  box(x0, y0, z0, x1, y1, z1, col, top) {
    const v = (x, y, z) => [x ? x1 : x0, y ? y1 : y0, z ? z1 : z0];
    this.quad(v(0,0,1), v(1,0,1), v(1,1,1), v(0,1,1), col); this.quad(v(1,0,0), v(0,0,0), v(0,1,0), v(1,1,0), col);
    this.quad(v(0,0,0), v(0,0,1), v(0,1,1), v(0,1,0), col); this.quad(v(1,0,1), v(1,0,0), v(1,1,0), v(1,1,1), col);
    this.quad(v(0,1,1), v(1,1,1), v(1,1,0), v(0,1,0), top || col); this.quad(v(0,0,0), v(1,0,0), v(1,0,1), v(0,0,1), col);
    return this; }
  cyl(cx, cy, cz, r, h, seg, col, o = {}) {
    const a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2, r2 = o.r2 ?? r;
    for (let i = 0; i < seg; i++) {
      const u0 = a0 + (a1 - a0) * i / seg, u1 = a0 + (a1 - a0) * (i + 1) / seg;
      const c = o.alt && i % 2 ? o.alt : col;
      const A = [cx + Math.cos(u0) * r, cy, cz + Math.sin(u0) * r], B = [cx + Math.cos(u1) * r, cy, cz + Math.sin(u1) * r];
      const C = [cx + Math.cos(u1) * r2, cy + h, cz + Math.sin(u1) * r2], D = [cx + Math.cos(u0) * r2, cy + h, cz + Math.sin(u0) * r2];
      this.quad(A, D, C, B, c);
      if (o.cap !== false) { this.tri([cx, cy + h, cz], C, D, o.capc || col); this.tri([cx, cy, cz], A, B, o.capc || col); }
    } return this; }
  cylAB(a, b, r, seg, col) {
    const d = sub(b, a), L = Math.hypot(...d), z = nrm(d); const t = Math.abs(z[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
    const u = nrm(cross(t, z)), w = cross(z, u);
    for (let i = 0; i < seg; i++) { const q0 = i / seg * Math.PI * 2, q1 = (i + 1) / seg * Math.PI * 2;
      const o0 = add(mul(u, Math.cos(q0) * r), mul(w, Math.sin(q0) * r)), o1 = add(mul(u, Math.cos(q1) * r), mul(w, Math.sin(q1) * r));
      this.quad(add(a, o0), add(a, o1), add(b, o1), add(b, o0), col); } return this; }
  sphere(cx, cy, cz, r, col, sx = 1, sy = 1, sz = 1, sub_ = 1) {
    let tris = [[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[-1,0,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,1]],
                [[0,1,0],[1,0,0],[0,0,-1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,-1,0],[-1,0,0],[0,0,-1]],[[1,0,0],[0,-1,0],[0,0,-1]]];
    for (let s = 0; s < sub_; s++) { const nt = []; for (const [a, b, c] of tris) { const ab = nrm(mul(add(a, b), .5)), bc = nrm(mul(add(b, c), .5)), ca = nrm(mul(add(c, a), .5)); nt.push([a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]); } tris = nt; }
    const T = v => [cx + v[0] * r * sx, cy + v[1] * r * sy, cz + v[2] * r * sz];
    for (const [a, b, c] of tris) this.tri(T(a), T(b), T(c), col); return this; }
  extrude(poly, z0, z1, col, side) { // poly in xy, convex fan
    for (let i = 1; i < poly.length - 1; i++) { this.tri([...poly[0], z1], [...poly[i], z1], [...poly[i + 1], z1], col); this.tri([...poly[0], z0], [...poly[i + 1], z0], [...poly[i], z0], col); }
    for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; this.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1], side || col); }
    return this; }
  build(dyn) {
    if (!this.vao) { this.vao = gl.createVertexArray(); this.bufs = [gl.createBuffer(), gl.createBuffer(), gl.createBuffer()]; }
    gl.bindVertexArray(this.vao);
    [this.p, this.n, this.c].forEach((arr, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, this.bufs[i]); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
      gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0); });
    this.count = this.p.length / 3; return this; }
  clear() { this.p.length = 0; this.n.length = 0; this.c.length = 0; return this; }
}

// ================= TOPIK: percakapan Bapak & Anak =================
// ellipsoid with optional triangle filter keep(dir)
function ell(m, c, r, col, s = [1, 1, 1], sub_ = 2, keep = null) {
  let tris = [[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[-1,0,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,1]],
              [[0,1,0],[1,0,0],[0,0,-1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,-1,0],[-1,0,0],[0,0,-1]],[[1,0,0],[0,-1,0],[0,0,-1]]];
  for (let k = 0; k < sub_; k++) { const nt = []; for (const [a, b, d] of tris) { const ab = nrm(mul(add(a, b), .5)), bd = nrm(mul(add(b, d), .5)), da = nrm(mul(add(d, a), .5)); nt.push([a, ab, da], [ab, b, bd], [da, bd, d], [ab, bd, da]); } tris = nt; }
  const T = v => [c[0] + v[0] * r * s[0], c[1] + v[1] * r * s[1], c[2] + v[2] * r * s[2]];
  for (const [a, b, d] of tris) { if (keep && !keep(nrm(add(add(a, b), d)))) continue; m.tri(T(a), T(b), T(d), col); }
  return m;
}

