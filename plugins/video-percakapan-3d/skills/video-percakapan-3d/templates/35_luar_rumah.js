// ================= LUAR RUMAH =================
const outside = new MB();
{ seed = 31; const o = outside;
  for (let x = -40; x < 40; x += 4) for (let z = -40; z < 24; z += 4) if (z + 4 <= 0 || z >= 5.6) o.quad([x, 0, z + 4], [x + 4, 0, z + 4], [x + 4, 0, z], [x, 0, z], hex('#79A650', .08));
  o.box(-40, -.02, 1.7, 40, .005, 5.6, hex('#4A4E54'));
  for (let x = -40; x < 40; x += 2.4) o.box(x, .005, 3.6, x + 1.2, .009, 3.7, hex('#F2F2F2'));
  o.box(-40, -.02, 0, 40, .03, 1.7, hex('#CFC6B6')); o.box(-40, -.02, 1.6, 40, .08, 1.72, hex('#A9A196'));
  o.box(-.7, 0, -5, .7, .015, 0, hex('#B9AE9C'));
  // rumah
  const hz = -5, hh = 3.0;
  o.box(-4.6, 0, hz - 5, 4.6, .3, hz + .25, hex('#8E8A80')); o.box(-4.5, .3, hz - 5, 4.5, hh, hz, hex('#F1E4C8'));
  o.box(-.55, .3, hz, .55, 2.4, hz + .06, hex('#7A4A2A')); ell(o, [.4, 1.3, hz + .08], .04, hex('#D9B23A'), [1, 1, .6], 1);
  for (const wx of [-2.8, 2.8]) { o.box(wx - .8, 1.1, hz, wx + .8, 2.3, hz + .07, hex('#FFFFFF')); o.box(wx - .68, 1.2, hz + .04, wx + .68, 2.2, hz + .09, hex('#3B5C80'));
    o.box(wx - .03, 1.2, hz + .05, wx + .03, 2.2, hz + .11, hex('#FFFFFF')); }
  const rx0 = -5.2, rx1 = 5.2, ez = hz + .45, rz = hz - 2.5, ry = hh + 2.0;
  for (let i = 0; i < 8; i++) { const f0 = i / 8, f1 = (i + 1) / 8, c = hex(i % 2 ? '#B4472D' : '#A63F28');
    o.quad([rx0, lerp(hh, ry, f0), lerp(ez, rz, f0)], [rx1, lerp(hh, ry, f0), lerp(ez, rz, f0)], [rx1, lerp(hh, ry, f1), lerp(ez, rz, f1)], [rx0, lerp(hh, ry, f1), lerp(ez, rz, f1)], c); }
  o.tri([-4.5, hh, hz], [-4.5, ry - .2, rz], [-4.5, hh, hz - 5], hex('#E6D9B8')); o.tri([4.5, hh, hz - 5], [4.5, ry - .2, rz], [4.5, hh, hz], hex('#E6D9B8'));
  o.box(rx0, ry - .08, rz - .12, rx1, ry + .12, rz + .12, hex('#8E3522'));
  for (const px of [-4.2, 4.2]) o.box(px - .12, .3, hz + .6, px + .12, hh, hz + .84, hex('#E8E2D6'));
  // pagar
  o.box(-12, 0, -.12, 12, .42, .12, hex('#E8E2D6')); o.box(-12, .42, -.15, 12, .47, .15, hex('#CFC8BA'));
  const PX = [-4.5, -1.6, 1.6, 4.5, -7.4, 7.4, -10.3, 10.3];
  for (const px of PX) { o.box(px - .18, 0, -.18, px + .18, 1.55, .18, hex('#E8E2D6')); o.box(px - .22, 1.55, -.22, px + .22, 1.62, .22, hex('#B5AC9C')); }
  for (let x = -12; x < 12; x += .13) { if (PX.some(p => Math.abs(p - x) < .22)) continue; o.cyl(x, .47, 0, .017, .95, 6, hex('#2F4F3A'), { cap: false }); }
  o.box(-12, .9, -.03, 12, .95, .03, hex('#2F4F3A')); o.box(-12, 1.4, -.03, 12, 1.45, .03, hex('#2F4F3A'));
  // pohon, pot, tiang
  const tree = (x, z, s) => { o.cyl(x, 0, z, .18 * s, 2.4 * s, 7, hex('#6B4A30')); for (let i = 0; i < 5; i++) ell(o, [x + (rnd() - .5) * 1.6 * s, 2.6 * s + rnd() * 1.4 * s, z + (rnd() - .5) * 1.6 * s], (0.9 + rnd() * .5) * s, hex('#3F7A35', .12), [1, .85, 1], 1); };
  tree(-6.5, -2.5, 1.1); tree(7, -3, 1.2); tree(-11, -9, 1.5); tree(12, -10, 1.6); tree(-2, -14, 1.4); tree(5, -15, 1.5); tree(-15, 9, 1.4); tree(16, 10, 1.5);
  for (const px of [-2.6, 2.6]) { o.cyl(px, 0, -1.2, .22, .4, 10, hex('#C1693C'), { r2: .27 }); ell(o, [px, .62, -1.2], .32, hex('#4E9A3A', .1), [1, .8, 1], 1); }
  o.box(6.0, 0, 1.3, 6.3, 8, 1.6, hex('#9AA0A6')); o.box(5.0, 7.2, 1.35, 7.3, 7.4, 1.55, hex('#9AA0A6'));
  for (const nx of [-13, 13]) { o.box(nx - 3, 0, -9, nx + 3, 2.8, -4, hex(nx < 0 ? '#DCE8D0' : '#F2D9C4')); o.box(nx - 3.4, 2.8, -9.4, nx + 3.4, 3.1, -3.6, hex('#8E3A28')); }
  outside.build(); }
