
// ---------- karakter ----------
function person(o) {
  const P = { body: new MB(), leg: new MB(), arm: new MB(), head: new MB(), eye: new MB(), brow: new MB(), mouth: new MB(), ...o };
  const { body, leg, arm, head, eye, brow, mouth } = P; const R = o.R;
  const skin = hex(o.skin), skinD = hex(o.skinD), hair = hex(o.hair);
  if (o.kind === 'dad') {
    const shirt = hex('#7A4526'), shirtD = hex('#5E331B'), pants = hex('#2F3640');
    leg.box(-.068, 0, -.08, .068, .085, .17, hex('#3B2A20')); leg.cyl(0, .07, 0, .078, .78, 10, pants, { r2: .095 });
    P.hip = [.1, .84]; P.handY = -.55;
    ell(body, [0, .85, 0], 1, pants, [.22, .13, .15], 2);
    ell(body, [0, 1.12, 0], 1, shirt, [.28, .36, .2], 3);
    for (let row = 0; row < 8; row++) { const yy = .84 + row * .07, dy = (yy - 1.12) / .36; if (Math.abs(dy) > .92) continue; const rr = Math.sqrt(1 - dy * dy);
      for (let i = -4; i <= 4; i++) { const aa = i * .3 + (row % 2) * .15; if (Math.abs(aa) < .1 || Math.abs(aa) > 1.35) continue;
        ell(body, [Math.sin(aa) * .28 * rr, yy, Math.cos(aa) * .2 * rr], .012, hex(row % 2 ? '#D9A441' : '#E8C27A'), [1, 1.3, 1], 1); } }
    for (let i = 0; i < 4; i++) { const yy = .94 + i * .12, dy = (yy - 1.12) / .36; ell(body, [0, yy, .2 * Math.sqrt(1 - dy * dy)], .016, hex('#2A1A10'), [1, 1, .6], 1); }
    body.cyl(0, 1.42, 0, .1, .05, 12, shirtD, {});
    body.cyl(0, 1.42, 0, .06, .12, 10, skin, {});
    P.neckTop = 1.51; P.sh = [.29, 1.35];
    arm.cylAB([0, .02, 0], [0, -.25, 0], .075, 10, shirt); ell(arm, [0, 0, 0], .078, shirt, [1, 1, 1], 2);
    arm.cyl(0, -.25, 0, .078, .03, 10, shirtD, {});
    arm.cylAB([0, -.23, 0], [0, -.5, 0], .047, 8, skin); ell(arm, [0, -.55, .01], .058, skin, [.85, 1.15, 1], 2);
  } else if (o.kind === 'rt') {
    const top = hex('#6A3D7A'), topD = hex('#58306A'), skirt = hex('#2F5D50'), jil = hex(o.jil);
    for (const s of [-1, 1]) body.box(s * .08 - .055, 0, -.06, s * .08 + .055, .06, .14, hex('#5A3A28'));
    body.cyl(0, .04, 0, .2, .78, 16, skirt, { r2: .17, alt: hex('#284F44') });
    body.cyl(0, .7, 0, .235, .22, 16, top, { r2: .215 });
    ell(body, [0, 1.04, 0], 1, top, [.245, .33, .175], 3);
    for (let row = 0; row < 6; row++) { const yy = .78 + row * .075, dy = (yy - 1.04) / .33; const rr = Math.abs(dy) < 1 ? Math.sqrt(1 - dy * dy) : 0;
      for (let i = -3; i <= 3; i++) { const aa = i * .32 + (row % 2) * .16; if (Math.abs(aa) > 1.2) continue;
        const r0 = yy < .92 ? .225 : .245 * rr, d0 = yy < .92 ? .225 : .175 * rr; ell(body, [Math.sin(aa) * r0, yy, Math.cos(aa) * d0], .011, hex('#F2A6C8'), [1, 1, 1], 1); } }
    ell(body, [0, 1.27, -.01], 1, jil, [.265, .15, .195], 4, d => d[1] > -.3);
    ell(body, [0, 1.17, .1], 1, jil, [.13, .14, .085], 3, d => d[2] > -.2);
    P.neckTop = 1.37; P.sh = [.255, 1.25]; P.hip = null; P.handY = -.56;
    arm.cylAB([0, .02, 0], [0, -.27, 0], .07, 10, top); ell(arm, [0, 0, 0], .072, top, [1, 1, 1], 2);
    arm.cylAB([0, -.25, 0], [0, -.5, 0], .052, 8, top); arm.cyl(0, -.52, 0, .056, .04, 10, topD, {});
    ell(arm, [0, -.56, .01], .052, skin, [.85, 1.15, 1], 2);
  } else {
    const white = hex('#F5F5F2'), red = hex('#C0262D'), redD = hex('#A11E25');
    leg.box(-.05, 0, -.06, .05, .065, .12, hex('#1A1A1A')); leg.cyl(0, .055, 0, .043, .13, 10, white, {}); leg.cyl(0, .17, 0, .037, .36, 8, skin, { r2: .04 });
    P.hip = [.075, .5]; P.handY = -.4;
    body.cyl(0, .4, 0, .21, .29, 18, red, { r2: .135, alt: redD });
    ell(body, [0, .8, 0], 1, white, [.155, .21, .11], 3);
    body.cyl(0, .965, 0, .065, .04, 12, white, {});
    body.extrude([[-.028, .965], [.028, .965], [.036, .84], [0, .8], [-.036, .84]], .085, .118, red);
    body.box(-.03, .935, .09, .03, .975, .125, redD);
    ell(body, [.075, .88, .085], .022, hex('#E2C04A'), [1, 1, .5], 1);
    body.cyl(0, .96, 0, .04, .1, 10, skin, {});
    P.neckTop = 1.05; P.sh = [.165, .93];
    arm.cylAB([0, .01, 0], [0, -.14, 0], .052, 10, white); ell(arm, [0, 0, 0], .054, white, [1, 1, 1], 2);
    arm.cylAB([0, -.13, 0], [0, -.36, 0], .033, 8, skin); ell(arm, [0, -.4, .01], .042, skin, [.85, 1.15, 1], 2);
  }
  ell(head, [0, 0, 0], R, skin, [1, o.kind === 'dad' ? 1.07 : 1.0, .97], 3);
  for (const s of [-1, 1]) ell(head, [s * R * .97, -R * .05, -R * .02], R * .2, skin, [.5, 1, .8], 2);
  ell(head, [0, -R * .14, R * .97], R * .13, skinD, [1, .85, .9], 2);
  if (o.kind === 'rt') {
    ell(head, [0, R * .02, -R * .02], R * 1.1, hex(o.jil), [1, 1.06, 1.02], 5, d => !(d[2] > .42 && d[1] < .58 && d[1] > -.78 && Math.abs(d[0]) < .74));
    ell(head, [0, R * .02, -R * .02], R * 1.104, hex(o.jilD), [1, 1.06, 1.02], 5, d => d[2] > .38 && d[1] < .62 && d[1] > -.82 && Math.abs(d[0]) < .78 && !(d[2] > .42 && d[1] < .58 && d[1] > -.78 && Math.abs(d[0]) < .74));
    for (const s of [-1, 1]) ell(head, [s * R * .5, -R * .28, R * .8], R * .13, hex('#E89A8A'), [1, .6, .45], 2);
  } else if (o.kind === 'dad') {
    ell(head, [0, R * .05, -R * .02], R * 1.06, hair, [1, 1.06, 1], 4, d => d[1] > .5 || (d[2] < -.2 && d[1] > -.35) || (d[2] < .3 && d[1] > .2 && Math.abs(d[0]) > .55));
    for (const s of [-1, 1]) ell(head, [s * R * .14, -R * .36, R * .9], R * .16, hair, [1.25, .38, .6], 2);
  } else {
    ell(head, [0, R * .04, -R * .03], R * 1.07, hair, [1, 1, 1], 4, d => d[1] > .32 || (d[2] < .05 && d[1] > -.62) || (Math.abs(d[0]) > .78 && d[1] > -.35 && d[2] < .5));
    for (const s of [-1, 1]) { ell(head, [s * R * 1.12, -R * .42, -R * .35], R * .36, hair, [.78, 1.45, .78], 2);
      ell(head, [s * R * 1.02, R * .08, -R * .32], R * .13, hex('#E0303A'), [1, .8, 1], 2); }
    for (const s of [-1, 1]) ell(head, [s * R * .52, -R * .26, R * .8], R * .15, hex('#F29A9A'), [1, .6, .45], 2);
  }
  const eS = R * o.eyeS; P.eS = eS;
  ell(eye, [0, 0, 0], eS, hex('#FFFFFF'), [1, 1.15, .5], 2);
  ell(eye, [0, -eS * .05, eS * .36], eS * .64, hex(o.iris), [1, 1.05, .35], 2);
  ell(eye, [0, -eS * .07, eS * .5], eS * .36, hex('#0E0E0E'), [1, 1.05, .3], 2);
  ell(eye, [eS * .22, eS * .26, eS * .6], eS * .15, hex('#FFFFFF'), [1, 1, .4], 1);
  ell(eye, [0, eS * .72, eS * .1], eS, hex('#1C1410'), [1.08, o.kind === 'dad' ? .16 : .26, .5], 2);
  P.eyeD = nrm([o.ex, o.ey, Math.sqrt(1 - o.ex * o.ex - o.ey * o.ey)]);
  brow.box(-R * o.bw, -R * o.bt, -R * .04, R * o.bw, R * o.bt, R * .04, hair);
  const mw = R * o.mw, mh = R * .17;
  ell(mouth, [0, 0, 0], 1, hex(o.lip), [mw, mh, mw * .32], 2);
  ell(mouth, [0, mh * .55, mw * .06], 1, hex('#FFFFFF'), [mw * .7, mh * .28, mw * .25], 1);
  ell(mouth, [0, -mh * .45, mw * .08], 1, hex('#E06A78'), [mw * .55, mh * .38, mw * .22], 1);
  for (const k of ['body', 'leg', 'arm', 'head', 'eye', 'brow', 'mouth']) if (P[k].p.length) P[k].build();
  return P;
}

const DAD = person({ kind: 'dad', R: .17, skin: '#D9A27A', skinD: '#C98E66', hair: '#1E1A17', iris: '#4A2E1C', eyeS: .17, ex: .34, ey: .08, bw: .17, bt: .035, mw: .32, lip: '#5B1A1F' });
const RT = person({ kind: 'rt', R: .165, skin: '#D6A07C', skinD: '#C68C68', hair: '#2A1C16', jil: '#9C2F4E', jilD: '#7E2340', iris: '#3E2616', eyeS: .19, ex: .35, ey: .06, bw: .15, bt: .025, mw: .29, lip: '#9C3B4A' });
const KID = person({ kind: 'kid', R: .158, skin: '#E8B48E', skinD: '#DDA17A', hair: '#17110E', iris: '#5A3720', eyeS: .235, ex: .37, ey: .0, bw: .13, bt: .022, mw: .26, lip: '#6E2028' });

const GLOOM = new MB().box(-.005, -.032, 0, .005, 0, .005, hex('#4C5FA8')).build();
// st: {pos, yaw, hy, hp, hr, blink, wink, mouth, mw, brow, browT, eyeBig, pale, leg, arm:[[maju, keluar, putar],[...]]}
function pose(P, st) {
  const base = M4.chain(M4.T(...st.pos), M4.RY(st.yaw));
  const arms = [-1, 1].map((s, i) => { const a = st.arm[i]; return M4.chain(base, M4.T(s * P.sh[0], P.sh[1], 0), M4.RY(s * (a[2] || 0)), M4.RX(-a[0]), M4.RZ(s * a[1])); });
  const hands = arms.map(A => M4.ap(A, [0, P.handY, 0]).slice(0, 3));
  const Hm = M4.chain(base, M4.T(0, P.neckTop, 0), M4.RY(st.hy || 0), M4.RX(st.hp || 0), M4.RZ(st.hr || 0), M4.T(0, P.R * .8, 0));
  const eyes = [-1, 1].map(s => M4.ap(Hm, mul([s * P.eyeD[0], P.eyeD[1], P.eyeD[2]], P.R * 1.0)).slice(0, 3));
  return { base, arms, hands, Hm, eyes, head: [Hm[12], Hm[13], Hm[14]], face: nrm([Hm[8], Hm[9], Hm[10]]) };
}
function drawPerson(P, st, Q) {
  D(P.body, Q.base);
  if (P.hip) [-1, 1].forEach(s => D(P.leg, M4.chain(Q.base, M4.T(s * P.hip[0], P.hip[1], 0), M4.RX(s * (st.leg || 0)), M4.T(0, -P.hip[1], 0))));
  for (const A of Q.arms) D(P.arm, A);
  const Hm = Q.Hm, R = P.R;
  D(P.head, Hm, { emis: .2 });
  if (st.pale > 0) for (let i = 0; i < 4; i++) D(GLOOM, M4.chain(Hm, M4.T((i - 1.5) * R * .17, R * .3, R * .93), M4.RX(-.3), M4.S(1, st.pale, 1)), { emis: .3, alpha: .75, tr: true, shadow: false });
  const eb_ = st.eyeBig || 1;
  [-1, 1].forEach((s, i) => { const d = [s * P.eyeD[0], P.eyeD[1], P.eyeD[2]];
    const open = Math.max(.06, 1 - Math.max(st.blink || 0, (i === 1 ? st.wink || 0 : 0)));
    D(P.eye, M4.chain(Hm, M4.T(...mul(d, R * .9)), M4.RY(s * .32), M4.S(eb_, open * eb_, eb_)), { emis: .15 });
    const bd = nrm([s * P.ex * .95, P.ey + .36 + (st.brow || 0), .85]);
    D(P.brow, M4.chain(Hm, M4.T(...mul(bd, R * 1.0)), M4.RY(s * .3), M4.RZ(-s * (.12 + (st.browT || 0))))); });
  const md = nrm([0, -.43, .9]);
  D(P.mouth, M4.chain(Hm, M4.T(...mul(md, R * .94)), M4.RX(.42), M4.S(st.mw || 1, .14 + .86 * Math.min(1, st.mouth || 0), 1)), { emis: .15 });
}
