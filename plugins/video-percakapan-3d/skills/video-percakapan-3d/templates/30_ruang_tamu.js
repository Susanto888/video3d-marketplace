// ---------- ruang tamu ----------
seed = 99;
const room = new MB();
{ const X0 = -3.2, X1 = 3.2, Z0 = -2.4, Z1 = 4.5, HW = 3.0;
  for (let x = X0, i = 0; x < X1 - 1e-6; x += .2, i++) room.quad([x, 0, Z1 + 3], [x + .2, 0, Z1 + 3], [x + .2, 0, Z0], [x, 0, Z0], hex(i % 2 ? '#B07C4F' : '#A3703F', .06));
  room.quad([X0, 0, Z0], [X1, 0, Z0], [X1, HW, Z0], [X0, HW, Z0], hex('#F1E4C8'));
  room.box(X0, 0, Z0, X1, .12, Z0 + .03, hex('#8A5A3A'));
  room.quad([X0, 0, Z1], [X0, 0, Z0], [X0, HW, Z0], [X0, HW, Z1], hex('#E7D6B4'));
  room.quad([X1, 0, Z0], [X1, 0, Z1], [X1, HW, Z1], [X1, HW, Z0], hex('#E7D6B4'));
  // karpet
  room.box(-1.5, 0, -1.0, 1.5, .012, 1.6, hex('#B5523B')); room.box(-1.35, .012, -.85, 1.35, .02, 1.45, hex('#D9A066'));
  room.box(-1.15, .02, -.65, 1.15, .024, 1.25, hex('#B5523B'));
  // jendela
  const wx0 = .7, wx1 = 2.3, wy0 = .95, wy1 = 2.3, wz = Z0 + .01;
  room.box(wx0 - .08, wy0 - .08, wz, wx1 + .08, wy1 + .08, wz + .06, hex('#FFFFFF'));
  room.box(wx0 - .2, wy0 - .14, wz, wx1 + .2, wy0 - .08, wz + .16, hex('#FFFFFF'));
  room.box(wx0, wy0, wz + .06, wx1, wy1, wz + .065, hex('#CFEAFB'));
  room.box(wx0, wy0, wz + .065, wx1, wy0 + .45, wz + .07, hex('#8FC46A'));
  room.box((wx0 + wx1) / 2 - .03, wy0, wz + .06, (wx0 + wx1) / 2 + .03, wy1, wz + .1, hex('#FFFFFF'));
  room.box(wx0, (wy0 + wy1) / 2 - .03, wz + .06, wx1, (wy0 + wy1) / 2 + .03, wz + .1, hex('#FFFFFF'));
  // tirai
  for (const cx of [wx0 - .32, wx1 + .32]) for (let k = 0; k < 4; k++) room.cyl(cx - .15 + k * .1, .3, wz + .18, .065, 2.15, 8, hex(k % 2 ? '#3E8E8A' : '#4FA39E'), {});
  room.box(wx0 - .7, 2.46, wz + .1, wx1 + .7, 2.5, wz + .26, hex('#6B4A30'));
  // sofa
  const sx0 = -2.4, sx1 = -.75, sz0 = Z0 + .05, sc = hex('#5D7FA3'), scD = hex('#4C6C8F');
  room.box(sx0, .1, sz0, sx1, .45, sz0 + .85, sc); room.box(sx0, .45, sz0, sx1, 1.0, sz0 + .25, scD);
  room.box(sx0 - .14, .1, sz0, sx0 + .02, .68, sz0 + .85, scD); room.box(sx1 - .02, .1, sz0, sx1 + .14, .68, sz0 + .85, scD);
  room.box(sx0 + .04, .45, sz0 + .25, (sx0 + sx1) / 2 - .02, .58, sz0 + .83, hex('#6A8DB2')); room.box((sx0 + sx1) / 2 + .02, .45, sz0 + .25, sx1 - .04, .58, sz0 + .83, hex('#6A8DB2'));
  for (const fx of [sx0 - .1, sx1 + .1]) for (const fz of [sz0 + .05, sz0 + .8]) room.box(fx - .03, 0, fz - .03, fx + .03, .1, fz + .03, hex('#3B2A20'));
  ell(room, [sx0 + .35, .7, sz0 + .38], .17, hex('#F2C14E'), [1, 1, .45], 2); // bantal
  // pigura & jam
  room.box(-2.05, 1.45, Z0 + .01, -1.1, 2.1, Z0 + .05, hex('#6B4A30')); room.box(-1.98, 1.52, Z0 + .03, -1.17, 2.03, Z0 + .06, hex('#9CC7E0'));
  room.quad([-1.98, 1.52, Z0 + .065], [-1.17, 1.52, Z0 + .065], [-1.45, 1.85, Z0 + .065], [-1.75, 1.72, Z0 + .065], hex('#5E9C4E'));
  // tanaman pot
  room.cyl(2.75, 0, -1.6, .2, .45, 12, hex('#C1693C'), { r2: .26 });
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; const L = .35 + rnd() * .3; room.cylAB([2.75, .42, -1.6], [2.75 + Math.cos(a) * L * .6, .9 + rnd() * .55, -1.6 + Math.sin(a) * L * .6], .025, 5, hex('#3F7A35'));
    ell(room, [2.75 + Math.cos(a) * L * .65, .95 + rnd() * .55, -1.6 + Math.sin(a) * L * .65], .14, hex('#4E9A3A', .12), [1, .45, .7], 1); }
  // meja kecil + gelas
  room.box(-2.75, 0, -.3, -2.15, .5, .3, hex('#8A5A3A')); room.box(-2.8, .5, -.35, -2.1, .55, .35, hex('#6B4A30'));
  room.cyl(-2.45, .55, 0, .05, .14, 10, hex('#DDEFF7'), {});
  room.build(); }
const clockM = new MB(); clockM.cyl(0, 0, 0, .2, .04, 20, hex('#FFFFFF'), {}).cyl(0, -.005, 0, .22, .03, 20, hex('#333333'), {}).box(-.008, .04, 0, .008, .045, .13, hex('#222222')).box(-.008, .04, -.008, .1, .045, .008, hex('#222222')).build();
// tas sekolah
const bag = new MB();
{ const c = hex('#2E5FA8'), cD = hex('#24508F');
  bag.box(-.17, 0, -.1, .17, .42, .1, c); ell(bag, [0, .42, 0], 1, c, [.17, .07, .1], 2);
  bag.box(-.13, .05, .1, .13, .22, .16, cD); bag.box(-.02, .25, .1, .02, .3, .105, hex('#F2C14E'));
  for (const s of [-1, 1]) bag.box(s * .1 - .025, .05, -.14, s * .1 + .025, .44, -.1, hex('#1D3E70'));
  bag.build(); }
const fridge = new MB();
{ const x0 = 2.5, x1 = 3.15, z0 = .3, z1 = 1.05, c = hex('#E6E9EC');
  fridge.box(x0, 0, z0, x1, 1.78, z1, c); fridge.box(x0 - .012, 1.2, z0 + .02, x0, 1.215, z1 - .02, hex('#B8BEC4'));
  fridge.box(x0 - .05, 1.35, z1 - .1, x0, 1.62, z1 - .07, hex('#9AA2AA')); fridge.box(x0 - .05, .6, z1 - .1, x0, 1.0, z1 - .07, hex('#9AA2AA'));
  const mag = ['#F2C14E', '#4FA39E', '#E0303A', '#2E5FA8', '#7BC96F'];
  for (let i = 0; i < 5; i++) fridge.box(x0 - .015, 1.42 + (i % 2) * .16, z0 + .12 + i * .1, x0, 1.47 + (i % 2) * .16, z0 + .16 + i * .1, hex(mag[i]));
  ell(fridge, [x1 - .3, 1.86, (z0 + z1) / 2], .11, hex('#E07A1A'), [1, .7, 1], 2);
  fridge.build(); }
