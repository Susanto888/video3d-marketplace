
// ================= PROPERTI =================
const RED = hex('#D62828'), INK = hex('#E8333F');
function line2(m, a, b, w, z, col) { const d = nrm([b[0] - a[0], b[1] - a[1], 0]), n = [-d[1] * w / 2, d[0] * w / 2];
  return m.quad([a[0] - n[0], a[1] - n[1], z], [b[0] - n[0], b[1] - n[1], z], [b[0] + n[0], b[1] + n[1], z], [a[0] + n[0], a[1] + n[1], z], col); }
function ringE(m, cx, cy, rx, ry, th, z, col, frac = 1, seg = 32, a0 = Math.PI / 2) {
  const n = Math.floor(seg * frac + 1e-6);
  for (let i = 0; i < n; i++) { const u0 = a0 + i / seg * 6.2832, u1 = a0 + (i + 1) / seg * 6.2832;
    const Q = (u, k) => [cx + Math.cos(u) * (rx + k), cy + Math.sin(u) * (ry + k), z];
    m.quad(Q(u0, -th / 2), Q(u1, -th / 2), Q(u1, th / 2), Q(u0, th / 2), col); }
  return m; }
const ringPt = (cx, cy, rx, ry, f, a0 = Math.PI / 2) => { const u = a0 + f * 6.2832; return [cx + Math.cos(u) * rx, cy + Math.sin(u) * ry]; };
const Z2 = [.068, .106, .013, .027];   // nol kedua (ditambah pulpen)
const paper = new MB();
{ seed = 5; paper.box(-.12, -.16, -.003, .12, .16, 0, hex('#FAFAF5'));
  const g = hex('#9AA0A6');
  paper.box(-.1, .118, 0, -.005, .13, .0015, hex('#4A4F55')); paper.box(-.1, .09, 0, -.035, .096, .0015, g);
  for (let y = .045, k = 0; y > -.145; y -= .026, k++) { paper.box(-.1, y, 0, -.1 + .1 + rnd() * .08, y + .006, .0012, g);
    if (k % 3 !== 1) { line2(paper, [.083, y - .008], [.103, y + .014], .005, .002, RED); line2(paper, [.083, y + .014], [.103, y - .008], .005, .002, RED); } }
  line2(paper, [.006, .078], [.006, .136], .009, .0025, RED); line2(paper, [.006, .136], [-.006, .124], .007, .0025, RED);
  ringE(paper, .034, .106, .013, .027, .008, .0025, RED);
  ringE(paper, .042, .104, .062, .05, .004, .002, RED, .9, 40, 1.9);
  paper.build(); }
const penM = new MB();
penM.cyl(0, 0, 0, .0012, .025, 8, hex('#C9CED6'), { r2: .009 }).cyl(0, .025, 0, .009, .11, 8, RED, {}).cyl(0, .135, 0, .0105, .035, 8, hex('#222222'), {}).box(-.002, .12, .009, .002, .165, .013, hex('#B0B5BC')).build();
const coinM = new MB().cyl(0, -.004, 0, .035, .008, 16, hex('#E8B92E'), { capc: hex('#F5CF55') }).build();
const sweatM = ell(new MB(), [0, 0, 0], .028, hex('#9FD8FF'), [1, 1.45, .6], 2).build();
const desk = new MB();
{ desk.box(-.08, .58, .68, .72, .62, 1.1, hex('#9C6B43')); desk.box(-.08, .54, .68, .72, .58, .72, hex('#7E5434'));
  for (const x of [-.04, .68]) for (const z of [.72, 1.06]) desk.box(x - .025, 0, z - .025, x + .025, .58, z + .025, hex('#7E5434'));
  desk.cyl(.6, .62, .98, .04, .1, 10, hex('#4FA39E'), {}); for (let i = 0; i < 4; i++) desk.cyl(.585 + i * .01, .68, .975 + (i % 2) * .02, .005, .09, 5, hex(['#E0303A', '#2E5FA8', '#F2C14E', '#3F7A35'][i]), {});
  desk.box(.42, .62, .72, .58, .66, .92, hex('#2E5FA8')); desk.box(.425, .66, .725, .575, .662, .915, hex('#F5F5F2'));
  desk.build(); }
const PT = M4.chain(M4.T(.22, .623, .77), M4.RY(Math.PI), M4.RX(-Math.PI / 2));
function frameY(a) { const y = nrm(a), r = Math.abs(y[2]) < .9 ? [0, 0, 1] : [1, 0, 0], x = nrm(cross(y, r)), z = cross(x, y);
  return [x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, 0, 0, 0, 1]; }
function aimArm(P, Q, i, H) { const s = i ? 1 : -1, sh = M4.ap(Q.base, [s * P.sh[0], P.sh[1], 0]).slice(0, 3), d = sub(sh, H), L = Math.hypot(...d);
  Q.arms[i] = M4.chain(M4.T(...sh), frameY(d), M4.S(1, L / -P.handY, 1)); Q.hands[i] = H; }
const dyn = new MB(), dynT = new MB(), dynP = new MB();

// ================= TIMELINE =================
const DUR = 54, T_ABAH = 21.25, T_TAKE = 24.75, T_OUT = 35.75, T_RT = 39.3;
const TURNS = [['D', 1.0, 21.25], ['A', 21.25, 23.45], ['D', 23.45, 25.22], ['A', 25.22, 28.2], ['D', 28.2, 31.72], ['A', 31.72, 33.38], ['D', 33.38, 37.82], ['A', 37.82, 39.52], ['R', 39.52, 43.33], ['A', 43.33, 47.05], ['D', 47.05, 54]];
const spk = t => { for (const [w, a, b] of TURNS) if (t >= a && t < b) return w; return ''; };
const envAt = t => window.ENV[Math.max(0, Math.min(window.ENV.length - 1, Math.round(t * 30)))];
const talk = (who, t) => spk(t) === who ? Math.min(1, Math.pow(envAt(t), .8) * 1.1) : 0;
const blinkF = (t, k) => { const per = 3.3 + k * .6, ph = (t + k * 1.7) % per, x = (ph - per + .2) / .09; return Math.abs(x) < 1 ? 1 - Math.abs(x) : 0; };
const R_ = (t, a, b, f = eio) => f((t - a) / (b - a));
const mixA = (A, B, k) => A.map((a, i) => a.map((v, j) => lerp(v, B[i][j] ?? 0, k)));
const DOWN = [[.05, .12, 0], [.05, .12, 0]];

function kidState(t) {
  const st = { pos: [.25, 0, .45], yaw: 0, hy: 0, hp: .05, hr: 0, blink: blinkF(t, 0), mouth: talk('D', t), brow: 0, browT: 0, arm: DOWN, leg: 0 };
  const hold = [[.05, .12, 0], [1.0, -.18, 0]];
  if (t < T_OUT) {
    st.arm = hold; st.browT = .15; st.hp = .1;
    if (t > 3.8 && t < 5.4) { st.hy = .14 * Math.sin((t - 3.8) * 10) * (1 - R_(t, 4.8, 5.4)); st.browT = .3; }
    if (t > 8.1 && t < 10.85) { st.hp = .22; st.browT = .32; st.brow = -.02; st.arm = [[.05, .12, 0], [.75, -.12, 0]]; }
    if (t >= 10.85 && t < 14.1) { st.browT = .38; st.brow = .03; st.arm = [[.95, .05, 0], [.6, -.1, 0]]; st.hp = .12; }
    if (t >= 14.1 && t < 18.15) { st.browT = -.15; st.mw = .8; st.arm = [[mixA([[.05]], [[1.15]], R_(t, 14.1, 14.6))[0][0], -.05, 0], [1.0, -.18, 0]];
      st.hy = t < 15.9 ? -.35 * R_(t, 14.1, 14.6) : -.35 * (1 - R_(t, 15.9, 16.3)); st.hp = t < 15.9 ? .05 : .3; }
    if (t >= 18.15 && t < T_ABAH) { const k = R_(t, 18.15, 18.55, eb); st.arm = [[.05, .12, 0], [lerp(1.0, 2.45, k), lerp(-.18, .05, k), 0]];
      st.mw = 1.25; st.mouth = Math.max(st.mouth, .25); st.browT = -.1; st.brow = .04; st.hp = -.08; st.hr = .08 * k;
      st.wink = t > 19.0 && t < 19.75 ? Math.sin((t - 19.0) / .75 * Math.PI) : 0; }
    if (t >= T_ABAH) { st.yaw = -.45 * R_(t, T_ABAH, T_ABAH + .4); st.hy = -.1; st.hp = -.18; st.browT = .1; }
    if (t >= T_ABAH && t < 23.45) { const j = R_(t, 21.35, 21.6, eo) * (1 - R_(t, 21.6, 21.9)); st.pos = [.25, .07 * j, .45]; st.eyeBig = 1 + .25 * (1 - R_(t, 21.6, 22.6));
      st.arm = [[.05, .12, 0], [lerp(1.0, -.65, R_(t, 21.4, 21.75)), .05, 0]]; }
    if (t >= 23.45 && t < 25.22) { st.browT = 0; st.hy = -.05; const k = R_(t, 23.9, 24.5) * (1 - R_(t, 24.8, 25.2));
      st.arm = [[.05, .12, 0], [lerp(-.65, 1.25, R_(t, 23.6, 24.5)) * (t < 24.8 ? 1 : 0) + (t >= 24.8 ? lerp(1.25, .05, R_(t, 24.8, 25.2)) : 0), lerp(.05, -.15, k), 0]]; st.mw = .9; }
    if (t >= 25.22) { st.arm = DOWN; st.hp = -.22; st.hy = -.1; }
    if (t >= 28.2 && t < 31.72) { st.hy = lerp(-.1, .45, R_(t, 29.6, 30.1)); st.browT = .32; st.hp = .05; }
    if (t >= 31.72) { st.hp = -.3; st.browT = .1; st.brow = .02; }
    if (t >= 33.38) { st.hy = .35; st.hp = -.05; st.browT = -.05; }
  } else {
    st.pos = [-1.12, 0, .85]; st.yaw = .3; st.hy = .2; st.hp = 0; st.browT = .25;
    if (t < 37.82) { st.hy = .1; st.browT = .2; }
    if (t >= 39.52 && t < 47.05) { st.hy = .5; st.hp = -.05; st.browT = .3; }
    if (t >= 43.33 && t < 47.05) { st.browT = .4; st.brow = .03; st.eyeBig = 1 + .15 * R_(t, 45.6, 46.0); }
    if (t >= 47.05) { st.hy = lerp(.4, -.15, R_(t, 47.05, 47.5)); st.pale = R_(t, 47.2, 48.6); st.browT = .45; st.brow = .02;
      st.hp = t < 48.8 ? .25 * R_(t, 47.3, 48.2) : lerp(.25, .1, R_(t, 48.8, 49.3)); st.mouth *= .8; st.arm = [[.05, .05, 0], [.05, .05, 0]]; st.eyeBig = .92; }
  }
  return st;
}
function dadState(t) {
  const st = { pos: [-.55, 0, .35], yaw: .75, hy: 0, hp: .12, hr: 0, blink: blinkF(t, 1), mouth: talk('A', t), brow: 0, browT: 0, arm: DOWN, leg: 0 };
  if (t < T_OUT) {
    if (t < 22.65) { const k = R_(t, T_ABAH - .3, 22.65, x => cl(x)); st.pos = [lerp(-3.1, -.55, eio(k)), 0, .35];
      if (k < 1) { const ph = (t - T_ABAH) * 9; st.leg = .45 * Math.sin(ph); st.pos[1] = .02 * Math.abs(Math.sin(ph)); st.yaw = lerp(1.4, .75, R_(t, 22.2, 22.65)); st.arm = [[-.35 * Math.sin(ph), .1, 0], [.35 * Math.sin(ph), .1, 0]]; } }
    if (t < 23.45) { st.brow = .08; if (t > 21.3 && t < 22.3) st.arm = mixA(st.arm, [[.7, .55, 0], [.7, .55, 0]], .7); }
    if (t >= 23.45 && t < T_TAKE) st.arm = [[.05, .12, 0], [lerp(.05, 1.15, R_(t, 24.1, 24.6)), -.12, 0]];
    if (t >= T_TAKE) st.arm = [[.05, .12, 0], [1.2, -.25, 0]];
    if (t >= 25.22 && t < 28.2) { const s = R_(t, 25.75, 25.95, eb); st.eyeBig = 1 + .38 * s * (1 - R_(t, 27.6, 28.2) * .5); st.brow = .12 * s; st.hp = .18 * (1 - s) - .05 * s;
      st.mouth = Math.max(st.mouth, .3 * s * (t < 26.5 ? 1 : 0));
      if (t > 26.6) { st.browT = .3 * R_(t, 26.6, 27.0); st.brow = .05; st.hy = .15; } }
    if (t >= 28.2 && t < 31.72) { st.browT = .38; st.brow = .04; st.hp = -.12; st.hr = .03 * Math.sin(t * 13); st.pos = [-.55, .006 * Math.sin(t * 25), .35];
      st.arm = [[lerp(.05, 1.95, R_(t, 28.4, 28.9)) * (1 - R_(t, 31.0, 31.5)), -.3, 0], [1.2, -.25, 0]]; st.mouth = Math.max(st.mouth, .2); }
    if (t >= 31.72) { const k = R_(t, 31.75, 32.15, eb); st.arm = [[.4, .3, 0], [lerp(1.2, 2.95, k), lerp(-.25, .1, k), 0]]; st.brow = .1; st.hp = -.25 * k; st.pos = [-.55, .03 * k, .35]; st.eyeBig = 1.1; }
  } else {
    st.pos = [-.3, 0, .6]; st.yaw = .15; st.hp = 0; st.hy = 0; st.mw = 1.15; st.mouth = Math.max(st.mouth, .12);
    const hips = [[-.25, .55, 0], [-.25, .55, 0]];
    st.arm = hips;
    if (t >= 37.82 && t < 39.52) { const k = R_(t, 38.0, 38.35, eb); st.arm = [hips[0], [lerp(-.25, 1.05, k), lerp(.55, .8, k), 0]]; st.hy = .45 * k; st.brow = .06; st.hp = -.05; }
    if (t >= 39.52) { st.yaw = lerp(.15, .7, R_(t, 39.6, 40.3)); st.hy = .25; }
    if (t >= 43.33 && t < 44.75) { const k = R_(t, 43.35, 43.8); st.arm = [hips[0], [lerp(-.25, 2.2, k), lerp(.55, -.5, k), 0]]; st.hr = .12 * k; st.hp = -.18 * k; st.hy = .1; st.mw = 1; }
    if (t >= 44.75 && t < 47.05) { const k = R_(t, 44.75, 45.1, eb); const b = .1 * Math.abs(Math.sin((t - 44.75) * 7));
      st.arm = [[lerp(-.25, 2.7, k), lerp(.55, .35, k) + b, 0], [lerp(2.2, 2.7, k), lerp(-.5, .35, k) + b, 0]]; st.brow = .1; st.pos = [-.3, .04 * Math.abs(Math.sin((t - 44.75) * 7)) * k, .6]; st.hp = -.1; }
    if (t >= 47.05) { st.arm = hips; st.yaw = .7; st.hy = .25; }
  }
  return st;
}
function rtState(t) {
  const k = R_(t, T_RT, 40.55, x => cl(x)), ph = (t - T_RT) * 8;
  const st = { pos: [lerp(3.6, 1.05, eio(k)), k < 1 ? .02 * Math.abs(Math.sin(ph)) : 0, .9], yaw: k < 1 ? -1.45 : -.75, hy: -.1, hp: .05, hr: 0, blink: blinkF(t, 2), mouth: talk('R', t), brow: .05, browT: 0, mw: 1.1,
    arm: k < 1 ? [[-.3 * Math.sin(ph), .1, 0], [.3 * Math.sin(ph), .1, 0]] : DOWN };
  if (k >= 1) st.yaw = lerp(-1.45, -.75, R_(t, 40.55, 40.9));
  if (t > 40.6 && t < 41.9) { const c = Math.abs(Math.sin((t - 40.6) * 11)); st.arm = [[1.15, -.32 + .22 * c, 0], [1.15, -.32 + .22 * c, 0]]; st.brow = .1; st.eyeBig = 1.12; }
  if (t >= 41.9 && t < 43.33) st.arm = [[1.05, -.3, 0], [1.05, -.3, 0]];
  if (t >= 43.33) { st.hy = -.15; st.hp = .05 * Math.sin((t - 43.3) * 5); }
  return st;
}

function state(t) {
  const S = { t, out: t >= T_OUT };
  S.d = kidState(t); S.a = dadState(t); S.Qd = pose(KID, S.d); S.Qa = pose(DAD, S.a);
  S.showA = t >= T_ABAH - .3; S.showR = t >= T_RT;
  if (S.showR) { S.r = rtState(t); S.Qr = pose(RT, S.r); }
  // kertas
  if (!S.out) { let hand, yaw;
    if (t < T_TAKE) { hand = S.Qd.hands[1]; yaw = S.d.yaw; } else { hand = S.Qa.hands[1]; yaw = S.a.yaw - .5; }
    S.PM = M4.chain(M4.T(...hand), M4.RY(yaw), M4.RX(-.12), M4.T(0, .14, .03)); S.PS = 1;
  } else { S.PM = M4.chain(M4.T(.3, 1.0, .1), M4.RZ(-.04), M4.S(2.3, 2.3, 2.3)); S.PS = 2.3; }
  S.z2 = t < 16.55 ? 0 : R_(t, 16.55, 17.85, x => cl(x));
  S.desk = t >= 14.1 && t < 18.15;
  if (S.desk) { const k = R_(t, 14.15, 14.6); S.PM = k >= 1 ? PT : S.PM.map((v, i) => lerp(v, PT[i], k)); S.d.arm[1] = [lerp(1.0, .05, k), lerp(-.18, .12, k), 0]; S.Qd = pose(KID, S.d); }
  if (t >= 16.3 && t < 18.0) { const q = ringPt(Z2[0], Z2[1], Z2[2], Z2[3], S.z2), tipR = PP(S, [q[0], q[1], .004]);
    const lift = t < 16.55 ? 1 - R_(t, 16.3, 16.55) : (t > 17.85 ? R_(t, 17.85, 18.0) : 0), axis = nrm([-.3, 1, -.55]);
    S.penTip = add(tipR, mul(axis, .1 * lift)); S.penAxis = axis; aimArm(KID, S.Qd, 0, add(S.penTip, mul(axis, .1))); }
  return S;
}
const PP = (S, p) => M4.ap(S.PM, p).slice(0, 3);
const pNorm = S => nrm([S.PM[8], S.PM[9], S.PM[10]]);

function camAt(t, S) {
  const seg = (a, b, e0, c0, e1, c1, f = eio) => { const k = f((t - a) / (b - a)); return [lerp3(e0, e1, k), lerp3(c0, c1, k)]; };
  const dh = S.Qd.head, ah = S.Qa.head;
  const paperShot = (a, b, d0, d1) => { const c = PP(S, [.04, .09, 0]), n = pNorm(S); return seg(a, b, add(c, mul(n, d0 * S.PS)), c, add(c, mul(n, d1 * S.PS)), c); };
  if (t < 5.5) return seg(0, 5.5, [.25, 1.12, 2.4], [.25, .98, .4], [.25, 1.12, 1.8], [.25, 1.0, .4]);
  if (t < 8.1) return paperShot(5.5, 8.1, .72, .58);
  if (t < 10.85) return seg(8.1, 10.85, add(dh, [0, -.06, .95]), add(dh, [0, -.12, 0]), add(dh, [0, -.04, .8]), add(dh, [0, -.1, 0]));
  if (t < 14.1) return seg(10.85, 14.1, [.25, 1.12, 2.1], [.25, .95, .4], [.25, 1.1, 1.9], [.25, .97, .4]);
  if (t < 16.3) return seg(14.1, 16.3, [.05, 1.2, 2.15], [.22, .85, .55], [.02, 1.17, 1.95], [.22, .86, .55]);
  if (t < 18.15) { const c = PP(S, [.05, .095, 0]); return [...seg(16.3, 18.15, add(c, [.42, .62, -.12]), add(c, [-.03, 0, -.02]), add(c, [.36, .54, -.1]), add(c, [-.03, 0, -.02])), [0, 0, 1]]; }
  if (t < T_ABAH) return seg(18.15, T_ABAH, [.25, 1.3, 2.2], [.25, 1.12, .4], [.25, 1.25, 1.95], [.25, 1.12, .4]);
  if (t < 23.45) return seg(T_ABAH, 23.45, [-.3, 1.2, 3.7], [-.3, .92, .3], [-.25, 1.2, 3.5], [-.25, .93, .3]);
  if (t < 25.22) return seg(23.45, 25.22, [-.15, 1.15, 3.0], [-.15, .95, .35], [-.12, 1.15, 2.8], [-.12, .96, .35]);
  if (t < 28.2) { const fz = nrm([S.Qa.face[0], 0, S.Qa.face[2]]); const d = t < 25.8 ? 1.75 : lerp(1.75, 1.35, R_(t, 25.8, 26.05, eo)); const c = lerp3(ah, PP(S, [0, 0, 0]), .45);
    return [add(add(c, mul(fz, d)), [0, .05, 0]), c]; }
  if (t < 31.72) return seg(28.2, 31.72, [-.15, 1.25, 2.7], [-.15, 1.02, .35], [-.15, 1.22, 2.4], [-.15, 1.05, .35]);
  if (t < 33.38) return seg(31.72, 33.38, [-.15, .7, 2.5], [-.55, 1.55, .35], [-.15, .65, 2.3], [-.55, 1.6, .35]);
  if (t < T_OUT) return seg(33.38, 34.4, [-.15, 1.2, 2.6], [-.3, 1.1, .35], [1.0, 1.25, 2.4], [2.55, 1.05, .7]);
  if (t < 37.82) return seg(T_OUT, 37.82, [-.38, 1.55, 5.2], [-.38, 1.0, .3], [-.38, 1.4, 4.5], [-.38, 1.0, .3]);
  if (t < 39.52) return seg(37.82, 39.52, [.25, 1.4, 2.9], [.1, 1.12, .4], [.25, 1.38, 2.7], [.1, 1.12, .4]);
  if (t < 41.75) return seg(39.52, 41.75, [.35, 1.35, 4.7], [.35, 1.0, .5], [.35, 1.33, 4.4], [.35, 1.0, .5]);
  if (t < 43.33) { const rh = S.Qr.head, fz = nrm([S.Qr.face[0], 0, S.Qr.face[2]]); return seg(41.75, 43.33, add(add(rh, mul(fz, 1.3)), [0, -.1, 0]), add(rh, [0, -.18, 0]), add(add(rh, mul(fz, 1.15)), [0, -.1, 0]), add(rh, [0, -.17, 0])); }
  if (t < 47.05) return seg(43.33, 47.05, add(ah, [.45, -.25, 1.6]), add(ah, [0, -.35, 0]), add(ah, [.4, -.25, 1.45]), add(ah, [0, -.33, 0]));
  if (t < 52.3) { const fz = nrm([S.Qd.face[0], 0, S.Qd.face[2]]); return seg(47.05, 52.3, add(add(dh, mul(fz, 1.15)), [0, -.04, 0]), add(dh, [0, -.08, 0]), add(add(dh, mul(fz, .75)), [0, -.03, 0]), add(dh, [0, -.06, 0])); }
  return paperShot(52.3, DUR, .75, .5);
}

function particles(t, S) {
  dyn.clear(); dynT.clear(); dynP.clear();
  // nol kedua
  if (S.z2 > 0) ringE(dynP, Z2[0], Z2[1], Z2[2], Z2[3], .008, .003, INK, S.z2);
  // koin
  if (t > 11.1 && t < 13.9) { const h = S.Qd.hands[0], fade = 1 - R_(t, 13.0, 13.8);
    for (let i = 0; i < 6; i++) { const u = cl((t - 11.2 - i * .12) / 1.5); if (u <= 0) continue;
      const p = add(h, [(i - 2.5) * .07 * u, .12 + .5 * u - .9 * u * u, .06 + .05 * Math.sin(i)]);
      D(coinM, M4.chain(M4.T(...p), M4.RY(t * 6 + i), M4.RX(Math.PI / 2), M4.S(fade, fade, fade)), { emis: .25 }); } }
  // air mata Abah
  if (t > 26.7 && t < 31.8) { const amt = R_(t, 26.7, 27.4) * (1 - R_(t, 31.3, 31.8));
    S.Qa.eyes.forEach((e, s) => { for (let k = 0; k < 7; k++) { const u = (t * 1.6 + k / 7 + s * .3) % 1; const side = s ? 1 : -1;
      const p = add(add(e, mul(S.Qa.face, .02)), [side * (.015 + u * .03), -u * .32 - .02, 0]); const r = .011 * amt;
      if (r > .001) ell(dynT, p, r, hex('#8FD3FF'), [1, 1.3, 1], 1); } }); }
  // bintang kagum
  if (t > 26.6 && t < 28.2) for (let i = 0; i < 5; i++) { const a = t * 2 + i * 1.256, p = add(S.Qa.head, [Math.cos(a) * .3, .22 + .05 * Math.sin(t * 5 + i), Math.sin(a) * .3]);
    ell(dynT, p, .025 * (.6 + .4 * Math.sin(t * 9 + i)), hex('#FFE066'), [1, 1, 1], 1); }
}

function buildList(t, S) {
  if (!S.out) { D(room, M4.id()); D(clockM, M4.chain(M4.T(-1.57, 2.45, -2.39), M4.RX(Math.PI / 2))); D(bag, M4.chain(M4.T(.95, 0, -.6), M4.RY(-.4))); D(fridge, M4.id()); if (S.desk) D(desk, M4.id()); }
  else D(outside, M4.id());
  drawPerson(KID, S.d, S.Qd); if (S.showA) drawPerson(DAD, S.a, S.Qa); if (S.showR) drawPerson(RT, S.r, S.Qr);
  D(paper, S.PM, { emis: .1 }); particles(t, S); dynP.build(true); D(dynP, S.PM, { emis: .1, shadow: false });
  // pulpen
  if (t > 14.2 && t < 18.15) { const sc = R_(t, 14.2, 14.45, eb) * (1 - R_(t, 17.95, 18.15)); let M;
    if (S.penTip) M = M4.chain(M4.T(...S.penTip), frameY(S.penAxis), M4.S(1, 1, 1));
    else { const h = S.Qd.hands[0]; M = M4.chain(M4.T(...h), M4.RY(S.d.yaw), M4.RZ(.5), M4.RX(.3), M4.T(0, -.06, 0), M4.S(sc, sc, sc)); }
    D(penM, M); }
  // keringat Dinda
  const sw = Math.max(win(t, 6.0, 10.8, .3, .3), win(t, 47.6, 54, .4, .1));
  if (sw > 0) D(sweatM, M4.chain(S.Qd.Hm, M4.T(KID.R * .55, KID.R * .62 - (t % 2) * .012, KID.R * .72), M4.S(sw * .75, sw * .75, sw * .75)), { emis: .4, shadow: false });
  dyn.build(true); dynT.build(true); D(dyn, M4.id(), { shadow: false }); D(dynT, M4.id(), { emis: .45, shadow: false });
}

// ================= RENDER =================
let VP, LVP, EYE, list;
function D(mesh, M, o = {}) { list.push({ mesh, M, o }); }
function render3D(t) {
  const S = state(t); list = []; buildList(t, S);
  const [eye, ctr, up] = camAt(t, S); EYE = eye;
  VP = M4.mul(M4.persp(40 * Math.PI / 180, W / H, .03, 120), M4.look(eye, ctr, up || [0, 1, 0]));
  const Ld = S.out ? nrm([-.4, -1, -.55]) : nrm([-.3, -.75, -.8]); const lc = S.out ? [0, 1, 0] : [0, 1, 0], ext = S.out ? 9 : 4.5;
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
