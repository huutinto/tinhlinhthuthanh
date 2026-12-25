// Model Đấu Thần (id 14): nữ võ sĩ nhí tay không, thiết kế riêng, nhỏ bằng Tí Hon. Tóc đỏ đồng cắt ngắn dựng mào, băng đô trắng buộc nút sau đầu, áo khoác mũ sát nách xanh dương khóa kéo trắng,
// quần đấu trắng sọc xanh, tay quấn băng, giày đỏ cổ cao. Khối cứng ở đây; tóc, áo, quần, dải băng ở js/vfx-dau-than.js.
// Khớp: "lb" "rb" cẳng tay, "lk" "rk" cẳng chân, "toc" mái tóc, "bang" hai đuôi băng đô.
import * as THREE from 'three';
import { NHIP14 } from './ult.js';
import { Mat } from './mong-du.js';
export const PIVOT14 = { body: [0, 0, 0], head: [0, 1.76, 0], la: [-.33, 1.55, 0], ra: [.33, 1.55, 0], lb: [0, -.25, 0, 'la'], rb: [0, -.25, 0, 'ra'], ll: [-.15, .82, 0], rl: [.15, .82, 0], lk: [0, -.36, 0, 'll'], rk: [0, -.36, 0, 'rl'], toc: [0, 0, 0, 'head'], bang: [.1, .8, -.68, 'head'] };
const DA = '#f7cfa9', DA2 = '#e3a883', TOC = '#c4502e', XANH = '#2c6fd6', TRANG = '#f7f9ff', DO = '#e0402f', PI = Math.PI, TAU = PI * 2, V = (x, y, z) => new THREE.Vector3(x, y, z);
const nhon = (w, d = .3) => t => w * (t < .1 ? .5 + t * 5 : t > d ? Math.max(.03, 1 - ((t - d) / (1 - d)) ** 1.35) : 1);
let q = 0; const lon = (M, p, w, det = .55, ra = V(0, .15, -1), d = .3) => M.dai(p, nhon(w, d), { n: 16, m: 8, det, pha: q++ * 1.31, ra });
/* ---- tóc ngắn tỉa lông vũ, mào dựng hất ra sau ---- */
const TOCG = (() => { const M = new Mat();
  for (let i = 0; i < 13; i++) { const a = (i / 12 - .5) * PI * 1.36 + PI, x = Math.sin(a), z = Math.cos(a), c = i % 2 * .12; lon(M, [[x * .08, 1.13, z * .08 - .04], [x * .4, 1.04, z * .38 - .06], [x * .6, .76, z * .57 - .07], [x * .63, .4, z * .6 - .07], [x * .62, .12 - c, z * .59 - .07], [x * .77, -.08 - c, z * .74 - .07]], .195, .6, V(x, .1, z), .64); }
  for (const e of [-1, 1]) { lon(M, [[e * .3, .98, .3], [e * .52, .78, .42], [e * .58, .48, .42], [e * .56, .2, .44], [e * .66, .06, .5]], .13, .5, V(e * .6, .3, 1), .5); lon(M, [[e * .3, 1.0, .1], [e * .56, .8, .2], [e * .62, .44, .2], [e * .74, .16, .2]], .17, .5, V(e, .3, .3), .55); }
  // mái hất chéo
  for (const [x, X, y, w] of [[.2, -.36, .69, .13], [.14, -.14, .66, .12], [.2, .12, .7, .11], [.28, .36, .72, .1]]) lon(M, [[x, 1.08, .24], [(x + X) / 2, 1.0, .5], [X * .9, .84, .56], [X * 1.08, y, .55]], w, .5, V(0, .4, 1), .4);
  // mào: năm chóp cao dần rồi thấp dần, uốn ra sau
  for (const [x, z, X, Y, Z, w] of [[0, .22, -.05, 1.42, -.02, .13], [-.12, .1, -.26, 1.46, -.16, .13], [.12, .08, .24, 1.5, -.18, .13], [0, -.04, .02, 1.58, -.36, .15], [-.16, -.16, -.32, 1.4, -.5, .13], [.16, -.18, .33, 1.38, -.52, .13], [0, -.28, -.04, 1.36, -.72, .14]]) lon(M, [[x, 1.02, z], [x + (X - x) * .35, 1.02 + (Y - 1.02) * .6, z + (Z - z) * .22], [x + (X - x) * .8, 1.02 + (Y - 1.02) * .95, z + (Z - z) * .65], [X, Y, Z]], w, .85, V(1, .1, 0), .08); return M.geo(); })();
const BANG = (() => { const M = new Mat(), w = t => .085 * (.55 + .6 * t); M.dai([[0, 0, 0], [.1, .04, -.16], [.2, -.08, -.34], [.22, -.26, -.5], [.34, -.34, -.68]], w, { n: 20, m: 4, det: .12, ra: V(.2, 1, .1) }); M.dai([[0, 0, 0], [-.02, -.04, -.16], [.04, -.22, -.3], [.0, -.42, -.42], [.1, -.56, -.56]], w, { n: 20, m: 4, det: .12, pha: 2, ra: V(.2, 1, .1) }); return M.geo(); })();
/* ---- áo và ống quần. k = (dọc, ngang, 0) ---- */
const tron = (M, L, n, m, dep = .86) => { const C = new THREE.CatmullRomCurve3(L.map(([y, r]) => V(r, y, 0))), o = M.n; for (let i = 0; i <= n; i++) { const t = i / n, p = C.getPoint(t); for (let j = 0; j <= m; j++) { const a = j / m * TAU; M.P.push(Math.sin(a) * p.x, p.y, Math.cos(a) * p.x * dep); M.K.push(t, j / m, 0); } } M.luoi(o, n, m); return M; };
const AO = tron(new Mat(), [[1.7, .17], [1.65, .28], [1.52, .325], [1.34, .315], [1.16, .315], [1.0, .345], [.96, .32]], 26, 48).geo(), QUAN = tron(new Mat(), [[.1, .02], [.09, .15], [.02, .19], [-.12, .2], [-.26, .225], [-.27, .15]], 16, 28, .95).geo();
// mũ áo gập sau gáy
const MU = (() => { const M = new Mat(); M.dai([[-.25, 1.64, .2], [-.34, 1.66, -.04], [-.24, 1.62, -.27], [0, 1.56, -.36], [.24, 1.62, -.27], [.34, 1.66, -.04], [.25, 1.64, .2]], t => .07 + .11 * Math.sin(t * PI), { n: 28, m: 10, det: .8, ra: V(0, 1, 0) }); return M.geo(); })();
export const DT = { toc: TOCG, bang: BANG, ao: AO, quan: QUAN, mu: MU };
export function dauThan(f) {
  f.joint = PIVOT14; f.scale = .69; const B = (j, c, x, y, z, w, h, d, r = [0, 0, 0]) => f.p(j, 'box', c, [x, y, z], [w, h, d], r), O = (j, c, x, y, z, w, h, d, r = [0, 0, 0]) => f.p(j, 'ball2', c, [x, y, z], [w, h, d], r), D = (c, x, y, z, w, h) => f.p('head', 'cyl', c, [x, y, z], [w, .02, h], [PI / 2, 0, 0]);
  B('body', DA2, 0, 1.72, 0, .17, .16, .16);
  /* ---- cạp quần thun, dây rút, tay kéo khóa ---- */
  f.p('body', 'cyl', TRANG, [0, .9, 0], [.6, .16, .5]); f.p('body', 'cyl', XANH, [0, .95, 0], [.63, .06, .53]); for (const e of [-1, 1]) B('body', DO, e * .035, .87, .262, .022, .13, .02, [0, 0, e * .18]); B('body', '#cfd8e8', 0, 1.5, .292, .05, .08, .03);
  /* ---- tay trần, băng quấn từ cẳng tới nắm đấm, hở đầu ngón ---- */
  for (const [a, b, e] of [['la', 'lb', -1], ['ra', 'rb', 1]]) { O(a, DA, 0, -.02, 0, .2, .2, .2); B(a, DA, 0, -.13, 0, .145, .26, .145); B(b, DA, 0, -.03, 0, .135, .1, .135); B(b, TRANG, 0, -.14, 0, .155, .17, .155); for (const y of [-.09, -.14, -.19]) B(b, '#d3dcee', 0, y, 0, .162, .014, .162, [0, 0, e * .16]); B(b, TRANG, 0, -.275, .015, .2, .17, .19); B(b, '#d3dcee', 0, -.25, .015, .206, .016, .196, [0, 0, -e * .12]); B(b, DA, 0, -.335, .055, .17, .08, .13); for (const x of [-.045, 0, .045]) B(b, DA2, x, -.335, .122, .008, .07, .01); B(b, DO, e * .102, -.275, .015, .012, .07, .07); }
  /* ---- chân: bắp trần, tất trắng, giày đỏ cổ cao ---- */
  for (const [a, b] of [['ll', 'lk'], ['rl', 'rk']]) { B(a, DA, 0, -.27, 0, .165, .24, .165); O(b, DA, 0, 0, .01, .175, .16, .175); B(b, DA, 0, -.08, 0, .15, .16, .15); B(b, TRANG, 0, -.17, 0, .165, .08, .165); B(b, XANH, 0, -.165, 0, .17, .02, .17); B(b, DO, 0, -.29, 0, .185, .2, .185); B(b, DO, 0, -.375, .05, .19, .1, .28); O(b, TRANG, 0, -.375, .185, .175, .1, .1); B(b, TRANG, 0, -.44, .045, .205, .04, .33); for (const y of [-.24, -.29, -.34]) B(b, TRANG, 0, y, .097, .1, .018, .012); for (const s of [-1, 1]) B(b, TRANG, s * .096, -.29, .0, .01, .06, .1, [.5, 0, 0]); }
  /* ---- mặt: mắt hổ phách xếch, cười khẩy răng khểnh, miếng dán trên má ---- */
  B('head', DA, 0, .48, 0, 1.0, .86, .92); for (const e of [-1, 1]) { B('head', DA, e * .53, .4, 0, .09, .2, .16); B('head', DA2, e * .575, .4, .01, .02, .11, .08); }
  for (const e of [-1, 1]) { const x = e * .225, z = .462; O('head', '#f79a80', e * .375, .245, .455, .15, .075, .03); D('#5a2412', x, .42, z, .235, .28); D('#e08a22', x, .4, z + .008, .195, .22); D('#ffc94a', x, .355, z + .016, .15, .12); D('#4a1a0c', x, .425, z + .02, .085, .13); D('#ffffff', x - .04, .49, z + .03, .075, .08); D('#ffffff', x + .045, .355, z + .03, .035, .04); B('head', '#5a2412', x, .55, z + .034, .27, .042, .02, [0, 0, e * .13]); B('head', '#9a3a20', x, .665, z, .18, .045, .02, [0, 0, e * .2]); }
  B('head', DA2, 0, .31, .468, .05, .035, .02);
  B('head', '#fff1dc', -.37, .31, .472, .17, .065, .02, [0, 0, .45]); B('head', '#f0cfa4', -.37, .31, .482, .055, .05, .01, [0, 0, .45]);
  /* ---- lõi tóc, băng đô, nút buộc ---- */
  B('toc', TOC, 0, .5, -.42, 1.03, .78, .18); for (const e of [-1, 1]) B('toc', TOC, e * .495, .58, -.16, .07, .66, .56); O('toc', TOC, 0, .88, -.06, 1.08, .52, 1.0);
for (const e of [-1, 1]) B('toc', TOC, e * .45, .87, .36, .13, .12, .22); B('toc', TOC, 0, .9, .4, .84, .1, .13); B('toc', TRANG, 0, .8, -.07, 1.05, .12, 1.12); B('toc', XANH, 0, .8, -.07, 1.056, .032, 1.126); O('toc', TRANG, .1, .79, -.68, .18, .16, .14);
}
/* ---- khung hình võ thuật: mỗi khung chỉ ghi chỗ khác thế thủ, giữa hai khung nội suy mềm ----
   z phần đường lao tới mục tiêu, y nhảy, x ngả trước, w xoay người (dương: vai trái ra trước), n nghiêng; tay A cánh B cẳng, chân C đùi D cẳng; 1 trái 2 phải; a dang */
const THU = { z: 0, y: 0, x: .12, w: .5, n: 0, h: 0, A1: -1.1, a1: -.05, B1: -.7, A2: -.5, a2: .14, B2: -2.0, C1: -.55, c1: -.07, D1: .5, C2: .28, c2: .1, D2: .15 }, KH = Object.keys(THU), em = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const O_ = {}, chieu = (L, t) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [a, P] = L[i], [b, Q] = L[i + 1], k = em((t - a) / (b - a)); for (const n of KH) { const p = P[n] ?? THU[n]; O_[n] = p + ((Q[n] ?? THU[n]) - p) * k; } return O_; };
const DAM_P = { x: .26, w: -.65, A1: -.45, B1: -2.0, A2: -1.6, a2: -.04, B2: 0, C1: -.75, D1: .75, C2: .5, D2: .1 }, DAM_T = { x: .24, w: .95, A1: -1.6, a1: .04, B1: 0, A2: -.4, B2: -2.0, C1: -.75, D1: .75, C2: .5, D2: .1 }, NAP = { x: .22, w: .85, A2: .35, B2: -2.0, C1: -.8, D1: 1.0, C2: .1, D2: .7 };
// Liên Hoàn Quyền: hạ thấp, lướt tới, đấm thẳng tay phải (trúng .25), xoay hông đá thấp chân phải (trúng .5), lùi về
export const QUYEN = { lao: .06, dam: .25, da: .5, ve: .66, het: 1.0 };
const LIEN = [[0, {}], [.09, { ...NAP, z: .05 }], [.19, { ...NAP, z: .92 }], [.25, { ...DAM_P, z: 1 }], [.31, { ...DAM_P, z: 1 }], [.41, { z: 1, w: 1.15, x: 0, A1: -.6, a1: -.5, A2: -.2, a2: .5, B2: -1.2, C1: -.2, D1: .35, C2: .35, D2: 1.0 }], [.5, { z: 1, w: -.55, x: -.12, n: .1, A1: -.7, a1: -.7, B1: -.9, A2: .4, a2: .7, B2: -.7, C1: -.12, D1: .22, C2: -1.0, c2: .12, D2: .06 }], [.57, { z: 1, w: -.7, x: -.12, n: .1, A1: -.7, a1: -.7, B1: -.9, A2: .4, a2: .7, B2: -.7, C1: -.12, D1: .22, C2: -1.0, c2: .12, D2: .1 }], [.72, { z: .9, w: .3, C2: -.3, D2: .9 }], [1.0, {}]];
// Bách Liệt Võ Kỹ: hai cú đấm, xoay người đá ngang, đấm mạnh, nhảy lên bổ gót xuống
const N = NHIP14, [n1, n2, n3, n4, n5] = N.no, DA_NGANG = { z: .94, x: 0, n: .45, A1: -.7, a1: -.9, B1: -.8, A2: -.2, a2: .5, B2: -1.0, C1: -.08, D1: .16, C2: -.05, c2: 1.5, D2: .04 };
const COMBO = [[0, {}], [.14, { ...NAP, y: 0, z: .02, C1: -.95, D1: 1.3 }], [n1 - .07, { ...NAP, z: .94 }], [n1, { ...DAM_P, z: 1 }], [n2 - .08, { ...DAM_P, z: 1, w: -.8, A1: .3, B1: -1.9 }], [n2, { ...DAM_T, z: 1 }], [n2 + .06, { ...DAM_T, z: 1 }], [n3 - .1, { ...DA_NGANG, w: 2.9, c2: .5, D2: 1.3, n: .2 }], [n3, { ...DA_NGANG, w: 4.55 }], [n3 + .05, { ...DA_NGANG, w: 4.75 }], [n4 - .09, { ...NAP, z: .94, w: 7.35, A2: .7 }], [n4, { ...DAM_P, z: 1.02, w: 5.4, x: .34 }], [n4 + .08, { ...DAM_P, z: 1.02, w: 5.35, x: .34 }], [n4 + .16, { z: .9, w: 6.0, y: -.05, x: .3, A1: .3, A2: .3, C1: -1.0, D1: 1.5, C2: -.5, D2: 1.4 }], [n5 - .14, { z: .92, y: 1.25, w: 6.1, x: -.3, A1: -.6, a1: -1.1, B1: -.4, A2: -.2, a2: 1.1, B2: -.4, C1: -.35, D1: 1.4, C2: -2.55, c2: .02, D2: .05 }], [n5, { z: 1, y: .1, w: 6.0, x: .3, A1: .2, a1: -.9, B1: -.5, A2: .5, a2: .9, B2: -.5, C1: -.55, D1: .95, C2: -.95, c2: .02, D2: .03 }], [n5 + .1, { z: 1, y: 0, w: 6.0, x: .34, A1: .2, a1: -.9, B1: -.5, A2: .5, a2: .9, B2: -.5, C1: -.7, D1: 1.15, C2: -.8, D2: .1 }], [n5 + .24, { z: .7, y: .25, w: 6.5, C1: -.5, D1: 1.2, C2: -.6, D2: 1.2 }], [N.het, { w: TAU + .5 }]];
function dat(J, P, nhun = 0) {
  const lao = Math.max(-.3, Math.min(9, (J.xa ?? 3.6) - 2.35)), cao = (a, b) => .36 * Math.cos(a) + .46 * Math.cos(a + b), y = Math.max(cao(P.C1, P.D1) * Math.cos(P.c1), cao(P.C2, P.D2) * Math.cos(P.c2)) - .82; J.body.position.set(0, y + P.y + nhun, P.z * lao); J.body.rotation.set(P.x, -P.w, -P.n, 'YXZ');
  const w = Math.atan2(Math.sin(P.w), Math.cos(P.w)); J.head.rotation.set(-P.x * .7 + P.h, Math.max(-1.15, Math.min(1.15, w * .88)), P.n * .6);
  // tay chân số 1 là bên trái, số 2 là bên phải của cô ấy; nhìn từ trước thì bên phải là khớp "l"
  J.ra.rotation.set(P.A1, 0, -P.a1); J.rb.rotation.set(P.B1, 0, -.1); J.la.rotation.set(P.A2, 0, -P.a2); J.lb.rotation.set(P.B2, 0, .1); J.rl.rotation.set(P.C1, 0, -P.c1); J.rk.rotation.set(P.D1, 0, 0); J.ll.rotation.set(P.C2, 0, -P.c2); J.lk.rotation.set(P.D2, 0, 0); J.toc.rotation.set(0, 0, 0);
}
export function dang14(J, t) {
  const q = J.at ?? 9; if (q < QUYEN.het) { dat(J, chieu(LIEN, q)); J.bang.rotation.set(-.5 * Math.sin(Math.min(1, q / .3) * PI), Math.sin(t * 9) * .1, 0); return; }
  // thế thủ nhún nhịp trên mũi chân, tay trước dò nhịp
  const s = Math.sin(t * 5.2), h = Math.sin(t * 2.6); const P = chieu([[0, {}], [1, {}]], 0); P.D1 += s * .07; P.C1 -= s * .035; P.D2 += s * .07; P.C2 -= s * .035; P.A1 += h * .09; P.B1 -= h * .1; P.B2 += s * .05; P.w += h * .05; P.x += s * .015; dat(J, P, Math.max(0, s) * .035); J.bang.rotation.set(s * .1 - .05, h * .14, 0);
}
export function ult14(J, t) { if (t > N.het) return false; dat(J, chieu(COMBO, t)); J.bang.rotation.set(-.35 - .25 * Math.sin(t * 11), Math.sin(t * 8) * .25, 0); return true; }
