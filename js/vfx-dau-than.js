// Phần sống và chiêu của Đấu Thần (id 14). haoQuang14(J): tóc, áo, quần, dải băng. lienHoan: đánh thường Liên Hoàn Quyền, mốc giây ở QUYEN trong js/dau-than.js.
// bachLiet: tuyệt chiêu Bách Liệt Võ Kỹ, mốc giây ở NHIP14 trong js/ult.js. Chỉ có vệt gió, tia va chạm và bụi chân, không phép thuật.
import * as THREE from 'three';
import { NHIP14 } from './ult.js';
import { lam, mau, DAU, T as GIAY } from './vfx-mong-du.js';
import { muot } from './vfx-co-moc.js';
import { V, PI, TAU, rnd, ease, clamp, paint, smoke, puff } from './vfx-dia-chan.js';
import { DT, QUYEN } from './dau-than.js';
const S = 'vec3 N = normalize(nn); if (!gl_FrontFacing) N = -N; float s = .66 + .38*max(dot(N, normalize(vec3(.35,.75,.55))), 0.) + .08*N.y;';
// miệng cười khẩy: mép phải nhếch cao, hàm răng trên và một răng khểnh
const hinh = P => { const h = new THREE.Shape(); P.forEach(([x, y], i) => h[i ? 'lineTo' : 'moveTo'](x, y)); return new THREE.ShapeGeometry(h); }, day = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n * 2 - 1)), tren = x => .024 * x * x + .02 * x - .012, duoi = x => tren(x) - .082 * Math.sqrt(1 - x * x) * (1 + .3 * x), M1 = .12;
const MIENG = hinh([...day(20, x => [x * M1, tren(x)]), ...day(20, x => [-x * M1, duoi(-x)]).slice(1, -1)]), RANG = hinh([...day(16, x => [x * M1 * .88, tren(x * .88) - .004]), ...day(16, x => [-x * M1 * .88, tren(-x * .88) - .026 * Math.sqrt(1 - x * x)]).slice(1, -1)]), NANH = hinh([[.045, -.012], [.085, -.004], [.066, -.056]]);
let CL; const chatLieu = () => CL ||= {
  toc: muot(lam(`${S} float u = K.x, g = abs(fract(K.y*3. + .04*sin(u*9.)) - .5)*2.; vec3 c = mix(${mau('#a83c22')}, ${mau('#dd6a3a')}, smoothstep(.0,.65,g)); c = mix(c, ${mau('#ffb066')}, smoothstep(.62,1.,u)*.8); vec3 W = normalize(cameraPosition - w); c = c*s*1.08 + ${mau('#ffd9b0')}*pow(max(0.,dot(reflect(-normalize(vec3(.35,.75,.55)),N),W)),16.)*.2; gl_FragColor = vec4(c, 1.);`, DAU, .004)),
  // áo: khóa kéo giữa, túi trước, đường may, bo gấu và viền nách trắng
  ao: muot(lam(`${S} float u = K.x, x = K.y > .5 ? K.y - 1. : K.y, ax = abs(x); vec3 c = mix(${mau('#3a83ea')}, ${mau('#2259b8')}, u), t = ${mau('#f7f9ff')}; float may = 0.; may += smoothstep(.0035,.0015,abs(ax - .022)); float tui = step(.62,u)*step(u,.86)*step(ax,.105); float vt = smoothstep(.006,.002,abs(ax - .105 + max(0.,.74 - u)*.28))*step(.62,u)*step(u,.86) + smoothstep(.012,.005,abs(u - .62))*step(ax,.072); c = mix(c, ${mau('#1c4a9c')}, may*.7); c *= 1. - tui*.07; c = mix(c, t, clamp(vt,0.,1.)*.9); c = mix(c, t, smoothstep(.012,.009,ax)); c = mix(c, ${mau('#9fb0cc')}, smoothstep(.0035,.002,ax)*step(.4,fract(u*42.))); float bo = smoothstep(.885,.89,u); c = mix(c, t*(.88 + .12*step(.5,fract(K.y*44.))), bo); c = mix(c, t, smoothstep(.055,.05,u)); gl_FragColor = vec4(c*s*1.05, 1.);`, DAU)),
  quan: muot(lam(`${S} float u = K.x, ax = min(abs(K.y - .25), abs(K.y - .75)); vec3 c = ${mau('#f4f7ff')}; c = mix(c, ${mau('#2c6fd6')}, smoothstep(.062,.055,ax) - .999*smoothstep(.022,.017,ax)); c = mix(c, ${mau('#2c6fd6')}, step(.84,u)*step(u,.9)); c *= 1. - .16*smoothstep(.010,.004,abs(u - .8)); gl_FragColor = vec4(c*s*1.05, 1.);`, DAU)),
  mu: muot(lam(`${S} float g = abs(K.y - .5)*2.; vec3 c = mix(${mau('#3a83ea')}, ${mau('#2259b8')}, smoothstep(.2,.9,g)); gl_FragColor = vec4(c*s*1.05, 1.);`, DAU)),
  bang: muot(lam(`${S} vec3 c = mix(${mau('#f7f9ff')}, ${mau('#2c6fd6')}, smoothstep(.76,.78,K.x)*smoothstep(.93,.91,K.x)); gl_FragColor = vec4(c*s*1.06, 1.);`, DAU, .05)) };
export function haoQuang14(J) { const C = chatLieu(), phang = CL.ph ||= ['#8a2f3c', '#ffffff'].map(color => new THREE.MeshLambertMaterial({ color, side: 2, ...DAU })), gan = (k, g, m) => { const q = new THREE.Mesh(g, m); q.raycast = () => {}; q.castShadow = true; J[k].add(q); return q; }; for (const [g, m, z] of [[MIENG, 0, .463], [RANG, 1, .467], [NANH, 1, .468]]) { const q = gan('head', g, phang[m]); q.position.set(.015, .225, z); q.castShadow = false; } gan('toc', DT.toc, C.toc); gan('bang', DT.bang, C.bang); gan('body', DT.ao, C.ao); gan('body', DT.mu, C.mu); gan('ll', DT.quan, C.quan); gan('rl', DT.quan, C.quan); }
export const song14 = t => { GIAY.value = t; };

/* ---- tia va chạm: các nét gió vót nhọn hai đầu tỏa ra không đều, lõi trống để không che đòn ---- */
const TIA = [0, 1].map(v => paint(256, (x, h) => { const n = v ? 9 : 7; for (const [c, w] of [['rgba(96,190,255,.85)', 1], ['#ffffff', .52]]) { x.fillStyle = c; for (let i = 0; i < n; i++) { const a = i / n * TAU + ((i * 37) % 10 - 5) * .035, r0 = h * (.2 + .05 * (i % 2)), r1 = h * (.62 + .34 * ((i * 53) % 10) / 10), m = r0 + (r1 - r0) * .3, b = h * .052 * w; x.beginPath(); x.moveTo(h + Math.cos(a) * r0, h + Math.sin(a) * r0); x.lineTo(h + Math.cos(a) * m - Math.sin(a) * b, h + Math.sin(a) * m + Math.cos(a) * b); x.lineTo(h + Math.cos(a) * r1, h + Math.sin(a) * r1); x.lineTo(h + Math.cos(a) * m + Math.sin(a) * b, h + Math.sin(a) * m - Math.cos(a) * b); x.closePath(); x.fill(); } } }));
const VONG = paint(256, (x, h) => { x.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; x.strokeStyle = i % 2 ? 'rgba(150,224,255,.9)' : '#ffffff'; x.lineWidth = 7; x.beginPath(); x.arc(h, h, h * .8, a, a + .75); x.stroke(); } });
const va = (F, p, s, manh = 0) => { puff(F, p, TIA[manh ? 1 : 0], '#ffffff', .2 + manh * .1, 9, (m, k) => [s * (.75 + .6 * ease(k)), 1 - k ** 2.5]); puff(F, p, VONG, '#ffffff', .18 + manh * .1, 8, (m, k) => [s * (.4 + .75 * ease(k)), .85 * (1 - k)]); };
const bui = (F, p, r, n, s) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.3, .3), v = rnd(.7, 1.1); puff(F, p, smoke, '#e8e2d4', .5, 5, (m, k) => { m.position.set(p.x + Math.cos(a) * r * v * ease(k), p.y + .15 + k * .35, p.z + Math.sin(a) * r * v * ease(k)); return [s * (.6 + .8 * k), .5 * (1 - k)]; }); } };
// điểm trên khớp trong thế giới; điểm va chạm ở mặt trước con quái, phía người đánh
const khop = (F, u, k, y, z = 0) => { const p = V(u.x, 1, u.z); return () => { const J = F.noi?.(u.uid); if (J?.[k]) { J[k].updateWorldMatrix(true, false); J[k].localToWorld(p.set(0, y, z)); } return p; }; };
const cham = (F, uid, b, u, cao) => { const e = uid != null && F.quai?.(uid), p = V(b.x, 1, b.z), s = e ? Math.min(2.2, e.g.scale.x) : 1; if (e) p.set(e.g.position.x, 0, e.g.position.z); const d = V(u.x - p.x, 0, u.z - p.z).normalize(); return p.addScaledVector(d, .88 * s).setY((e ? e.g.position.y : 0) + cao * .85 * s); };
const vet = (F, u, k, y, T, w, z = 0) => { const p = khop(F, u, k, y, z); F.ribbon(T, w, '#6cc4ff', .1, () => p().clone(), .55, 12); F.ribbon(T, w * .45, '#ffffff', .08, () => p().clone(), .95, 12); };
// ba vệt gió ngắn sau lưng lúc lướt
const luot = (F, u, T) => { for (const [k, y, z] of [['body', .5, -.3], ['body', 1.2, -.35], ['head', .5, -.5]]) { const p = khop(F, u, k, y, z); F.ribbon(T, .07, '#dff4ff', .14, () => p().clone(), .75, 10); } };

/* ========== ĐÁNH THƯỜNG: LIÊN HOÀN QUYỀN ========== */
export function lienHoan(F, a, b, u, to) {
  const Q = QUYEN, g = V(u.x, u.y0 || 0, u.z); bui(F, g, .5, 3, .5); F.wait(Q.lao, () => luot(F, u, .16)); F.wait(Q.dam - .07, () => vet(F, u, 'lb', -.3, .12, .2)); F.wait(Q.dam, () => va(F, cham(F, to.uid, b, u, .85), 1.35));
  F.wait(Q.da - .1, () => vet(F, u, 'lk', -.38, .17, .26, .08)); F.wait(Q.da, () => va(F, cham(F, to.uid, b, u, .45), 1.7));
}
/* ========== TUYỆT CHIÊU: BÁCH LIỆT VÕ KỸ ========== */
export function bachLiet(F, { u, c: at, uid }) {
  const N = NHIP14, [n1, n2, n3, n4, n5] = N.no, d = h => cham(F, uid, at, u, h); bui(F, V(u.x, u.y0 || 0, u.z), .7, 4, .65);
  F.wait(.14, () => luot(F, u, n1 - .16)); F.wait(n1 - .07, () => vet(F, u, 'lb', -.3, .13, .22)); F.wait(n1, () => va(F, d(.9), 1.5)); F.wait(n2 - .07, () => vet(F, u, 'rb', -.3, .13, .22)); F.wait(n2, () => va(F, d(.95), 1.5));
  F.wait(n3 - .14, () => vet(F, u, 'lk', -.38, .24, .34, .08)); F.wait(n3, () => va(F, d(.9), 1.9)); F.wait(n4 - .08, () => vet(F, u, 'lb', -.3, .15, .32)); F.wait(n4, () => { va(F, d(.85), 2.1); });
  F.wait(n4 + .16, () => { const p = khop(F, u, 'body', 0)().clone().setY(0); bui(F, p, .7, 4, .6); }); F.wait(n5 - .15, () => vet(F, u, 'lk', -.4, .22, .5, .06));
  F.wait(n5, () => { const p = d(.75); va(F, p, 3.3, 1); bui(F, p.clone().setY(.05), 1.9, 8, 1.1); for (let i = 0; i < 4; i++) { const g = i / 4 * TAU + .5, r0 = .7; F.ribbon(.26, .13, i % 2 ? '#8fd8ff' : '#ffffff', .14, k => V(p.x + Math.cos(g + k * .9) * (r0 + 1.7 * k), .35 + k * .5, p.z + Math.sin(g + k * .9) * (r0 + 1.7 * k)), .85, 12); } F.quake?.(.18); });
}
