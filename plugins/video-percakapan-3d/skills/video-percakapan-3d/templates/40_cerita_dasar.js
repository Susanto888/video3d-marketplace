
// =====================================================================
//  CERITA DASAR (generik) — salin jadi cerita.js lalu ubah bagian "ISI".
//  Sudah jalan apa adanya: tokoh saling menatap, mulut mengikuti suara
//  pembicara aktif (ENV + TURNS), kedip, gerak tangan saat bicara,
//  kamera otomatis (lebar <-> close-up pembicara). Tanpa caption/label.
// =====================================================================

// ---------------- ISI: durasi, pemeran, giliran bicara ----------------
const DUR = 54;                       // ceil(durasi_vo + 2.5)
const LOKASI = 'dalam';               // 'dalam' (ruang tamu) atau 'luar' (depan rumah). Bisa diganti per waktu di lokasiAt()
// id = huruf di TURNS. P = model dari 20_karakter.js (KID / DAD / RT / tambahan baru).
// pos = [x, 0, z] di lantai; muncul/pergi = detik masuk & keluar (jalan kaki dari samping).
const CAST = [
  { id: 'D', P: KID, pos: [.3, 0, .45], muncul: 0 },
  { id: 'A', P: DAD, pos: [-.5, 0, .35], muncul: 0 },
  // { id: 'R', P: RT, pos: [1.05, 0, .9], muncul: 39.3, dari: 3.6 },
];
// [id, mulai, selesai] dalam waktu VIDEO (vo mulai di detik 1). Isi dari hasil giliran.py + naskah.
const TURNS = [['D', 1.0, 6], ['A', 6, 12], ['D', 12, 20]];
const lokasiAt = t => LOKASI;
// ekspresi tambahan per tokoh per waktu, contoh: { id:'D', a:10, b:14, browT:.35, hp:.2 }
const EKSPRESI = [];
// kamera manual (opsional) — menimpa kamera otomatis pada rentang waktunya:
// { a: 5, b: 8, eye0:[..], ctr0:[..], eye1:[..], ctr1:[..] }  atau  { a, b, closeup: 'D', jarak: 1.1 }
const KAMERA = [];

// ---------------- mesin percakapan (jarang perlu diubah) ----------------
const spk = t => { for (const [w, a, b] of TURNS) if (t >= a && t < b) return w; return ''; };
const turnAt = t => { for (let i = 0; i < TURNS.length; i++) { const [, a, b] = TURNS[i]; if (t >= a && t < b) return i; } return -1; };
const envAt = t => window.ENV[Math.max(0, Math.min(window.ENV.length - 1, Math.round(t * 30)))];
const talk = (who, t) => spk(t) === who ? Math.min(1, Math.pow(envAt(t), .8) * 1.1) : 0;
const speaking = (who, t) => { let v = 0; for (const [w, a, b] of TURNS) if (w === who) v = Math.max(v, win(t, a - .15, b + .1, .35, .35)); return v; };
const blinkF = (t, k) => { const per = 3.3 + k * .6, ph = (t + k * 1.7) % per, x = (ph - per + .2) / .09; return Math.abs(x) < 1 ? 1 - Math.abs(x) : 0; };
const R_ = (t, a, b, f = eio) => f((t - a) / (b - a));
const DOWN = [[.05, .12, 0], [.05, .12, 0]];
const yawTo = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);
const angD = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };

function castPos(c, t) {   // posisi + status jalan (masuk dari samping)
  if (t < c.muncul) return null;
  const dari = c.dari, k = dari === undefined ? 1 : R_(t, c.muncul, c.muncul + Math.abs(dari - c.pos[0]) / 2.1, x => cl(x));
  if (k >= 1) return { pos: c.pos, walk: 0, k };
  const ph = (t - c.muncul) * 9;
  return { pos: [lerp(dari, c.pos[0], eio(k)), .02 * Math.abs(Math.sin(ph)), c.pos[2]], walk: Math.sin(ph), k, dir: Math.sign(c.pos[0] - dari) };
}
function charState(c, i, t, others) {
  const cp = castPos(c, t); if (!cp) return null;
  const s = spk(t), sp = speaking(c.id, t);
  // siapa yang ditatap: pembicara aktif; kalau dirinya yang bicara, tatap pendengar terdekat
  let tgt = null;
  if (s && s !== c.id) tgt = others.find(o => o.c.id === s);
  if (!tgt) { let best = 1e9; for (const o of others) if (o.c !== c) { const d = Math.hypot(o.pos[0] - cp.pos[0], o.pos[2] - cp.pos[2]); if (d < best) { best = d; tgt = o; } } }
  const look = tgt ? yawTo(cp.pos, tgt.pos) : 0;
  const bodyYaw = cp.walk ? cp.dir * 1.45 : look * .38;          // badan setengah menghadap kamera
  const st = { pos: cp.pos, yaw: bodyYaw, hy: Math.max(-.6, Math.min(.6, angD(bodyYaw, look))), hp: .05, hr: 0,
    blink: blinkF(t, i), mouth: talk(c.id, t), brow: .02 * sp, browT: 0, arm: DOWN, leg: 0, mw: 1 };
  if (cp.walk) { st.leg = .45 * cp.walk; st.arm = [[-.35 * cp.walk, .1, 0], [.35 * cp.walk, .1, 0]]; st.hy = 0; }
  else {
    // gerak tangan halus saat bicara + napas
    const g = sp * (.5 + .5 * Math.sin(t * 2.3 + i)), g2 = sp * (.5 + .5 * Math.sin(t * 1.7 + i * 2));
    st.arm = [[.05 + .35 * g2, .12 + .05 * g2, 0], [.05 + .7 * g, .12 - .2 * g, 0]];
    st.hp = .05 + .04 * Math.sin(t * 2.1 + i) * sp - .05 * sp; st.hr = .03 * Math.sin(t * 1.3 + i) * sp;
    st.pos = [cp.pos[0], cp.pos[1] + .004 * Math.sin(t * 1.6 + i), cp.pos[2]];
  }
  for (const e of EKSPRESI) if (e.id === c.id && t >= e.a && t < e.b) { const k = win(t, e.a, e.b, .25, .25);
    for (const key of ['browT', 'brow', 'hp', 'hy', 'hr', 'pale', 'eyeBig', 'mw']) if (e[key] !== undefined) st[key] = key === 'eyeBig' || key === 'mw' ? lerp(1, e[key], k) : lerp(st[key] || 0, e[key], k);
    if (e.arm) st.arm = st.arm.map((a, j) => a.map((v, q) => lerp(v, e.arm[j][q], k))); }
  return st;
}
function state(t) {
  const S = { t, out: lokasiAt(t) === 'luar', ch: [] };
  const pre = CAST.map(c => { const cp = castPos(c, t); return cp ? { c, pos: cp.pos } : null; }).filter(Boolean);
  CAST.forEach((c, i) => { const st = charState(c, i, t, pre); if (st) S.ch.push({ c, st, Q: pose(c.P, st) }); });
  return S;
}

function camAt(t, S) {
  const seg = (a, b, e0, c0, e1, c1, f = eio) => { const k = f((t - a) / (b - a)); return [lerp3(e0, e1, k), lerp3(c0, c1, k)]; };
  const byId = id => S.ch.find(x => x.c.id === id);
  const wide = (a, b) => { const v = S.ch.filter(x => !x.st.leg || Math.abs(x.st.leg) < .01); const L = v.length ? v : S.ch;
    const xs = L.map(x => x.Q.head[0]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = L.reduce((s, x) => s + x.Q.head[2], 0) / L.length;
    const spread = Math.max(...xs) - Math.min(...xs), d = 2.9 + spread * 2.4, cy = L.reduce((s, x) => s + x.Q.head[1], 0) / L.length - .3;
    return seg(a, b, [cx, cy + .25, cz + d], [cx, cy, cz], [cx, cy + .22, cz + d * .9], [cx, cy, cz]); };
  const close = (id, a, b, jarak = 1.45) => { const x = byId(id); if (!x) return wide(a, b);
    const fz = nrm([x.Q.face[0], 0, x.Q.face[2] + .35]), h = x.Q.head;
    return seg(a, b, add(add(h, mul(fz, jarak * 1.12)), [0, -.06, 0]), add(h, [0, -.2, 0]), add(add(h, mul(fz, jarak)), [0, -.05, 0]), add(h, [0, -.19, 0])); };
  for (const k of KAMERA) if (t >= k.a && t < k.b) return k.closeup ? close(k.closeup, k.a, k.b, k.jarak) : seg(k.a, k.b, k.eye0, k.ctr0, k.eye1 || k.eye0, k.ctr1 || k.ctr0);
  const i = turnAt(t);
  if (i < 0) return t < 3 ? wide(0, Math.max(3, (TURNS[0] || [0, 0, 3])[2])) : wide(TURNS.length ? TURNS[TURNS.length - 1][2] : 0, DUR);
  const [id, a, b] = TURNS[i];
  if (i === 0 || b - a < 1.6) return wide(a, b);
  if (i % 3 === 2) return wide(a, b);       // selang-seling supaya tidak monoton
  return close(id, a, b);
}

const dyn = new MB(), dynT = new MB();
function particles(t, S) { dyn.clear(); dynT.clear(); /* ISI: efek (air mata, bintang, koin) — lihat contoh_nilai_seratus.js */ }
function buildList(t, S) {
  if (!S.out) { D(room, M4.id()); D(clockM, M4.chain(M4.T(-1.57, 2.45, -2.39), M4.RX(Math.PI / 2))); D(bag, M4.chain(M4.T(.95, 0, -.6), M4.RY(-.4))); D(fridge, M4.id()); }
  else D(outside, M4.id());
  for (const x of S.ch) drawPerson(x.c.P, x.st, x.Q);
  particles(t, S);
  dyn.build(true); dynT.build(true); D(dyn, M4.id(), { shadow: false }); D(dynT, M4.id(), { emis: .45, shadow: false });
}

// ================= RENDER (generik) =================
let VP, LVP, EYE, list;
function D(mesh, M, o = {}) { list.push({ mesh, M, o }); }
function render3D(t) {
  const S = state(t); list = []; buildList(t, S);
  const [eye, ctr, up] = camAt(t, S); EYE = eye;
  VP = M4.mul(M4.persp(40 * Math.PI / 180, W / H, .03, 120), M4.look(eye, ctr, up || [0, 1, 0]));
  const Ld = S.out ? nrm([-.4, -1, -.55]) : nrm([-.3, -.75, -.8]); const lc = [0, 1, 0], ext = S.out ? 9 : 4.5;
  LVP = M4.mul(M4.ortho(-ext, ext, -ext, ext, 1, 50), M4.look(sub(lc, mul(Ld, 20)), lc, [0, 0, -1]));
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFB); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
  gl.useProgram(SHP.p); gl.uniformMatrix4fv(SHP.u.uL, false, LVP);
  for (const it of list) { if (it.o.shadow === false || it.o.tr || !it.mesh.count) continue; gl.uniformMatrix4fv(SHP.u.uM, false, it.M); gl.bindVertexArray(it.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, it.mesh.count); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST); gl.useProgram(SKY.p);
  gl.uniform3fv(SKY.u.uTop, S.out ? hex('#3F8FE0') : hex('#F1E4C8')); gl.uniform3fv(SKY.u.uHor, S.out ? hex('#CFE8FA') : hex('#E7D6B4'));
  gl.bindVertexArray(quadVAO); gl.drawArrays(gl.TRIANGLES, 0, 6); gl.enable(gl.DEPTH_TEST);
  const u = MAIN.u; gl.useProgram(MAIN.p);
  gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uL, false, LVP); gl.uniform3fv(u.uLd, Ld); gl.uniform3fv(u.uSky, S.out ? hex('#CFE6FF') : hex('#FFFFFF'));
  gl.uniform3fv(u.uFog, S.out ? hex('#CFE8FA') : hex('#E7D6B4')); gl.uniform3fv(u.uEye, eye); gl.uniform3fv(u.uSun, S.out ? [1.05, 1.0, .9] : [1.0, .95, .86]);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u.uSh, 0);
  const drawIt = it => { if (!it.mesh.count) return; const o = it.o; gl.uniformMatrix4fv(u.uM, false, it.M); gl.uniform3fv(u.uTint, o.tint || [1, 1, 1]); gl.uniform1f(u.uTintA, o.tintA || 0);
    gl.uniform1f(u.uAlpha, o.alpha ?? 1); gl.uniform1f(u.uEmis, o.emis || 0); gl.uniform1f(u.uShOn, o.noRecv ? 0 : 1); gl.uniform1f(u.uClip, o.clip ?? 1e9); gl.bindVertexArray(it.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, it.mesh.count); };
  gl.disable(gl.BLEND); for (const it of list) if (!it.o.tr) drawIt(it);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
  for (const it of list) if (it.o.tr) drawIt(it);
  gl.depthMask(true); gl.disable(gl.BLEND);
  return S;
}
const out = document.getElementById('out'); const cx2 = out.getContext('2d', { alpha: false });
window.renderFrame = function (t) {
  render3D(t);
  cx2.setTransform(1, 0, 0, 1, 0, 0); cx2.globalAlpha = 1; cx2.fillStyle = '#000'; cx2.fillRect(0, 0, W, H); cx2.drawImage(cv3, 0, 0);
  const g = cx2.createRadialGradient(W / 2, H * .45, H * .35, W / 2, H * .5, H * .85); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); cx2.fillStyle = g; cx2.fillRect(0, 0, W, H);
  const fade = t < .45 ? 1 - eo(t / .45) : (t > DUR - .5 ? eio((t - (DUR - .5)) / .5) : 0);
  if (fade > 0) { cx2.fillStyle = `rgba(0,0,0,${fade})`; cx2.fillRect(0, 0, W, H); }
  return out.toDataURL('image/png');
};
window.ready = Promise.resolve(true);
</script></body></html>
