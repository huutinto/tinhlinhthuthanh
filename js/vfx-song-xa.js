// Chiêu của Song Xà (id 33). kiemSongXa: hai người thay nhau vung kiếm. ultSongXa: Vũ Điệu Song Xà 3 giai đoạn, mốc giây ở NHIP33 trong js/ult.js.
import * as THREE from 'three';
import { NHIP33 } from './ult.js';
import { choDung } from './song-xa.js';
import { V, PI, rnd, ease, clamp, paint, radial, soft, basic, facet, flat, puff } from './vfx-dia-chan.js';
import { khuyet } from './vfx-than-anh.js';
const MAU = { [-1]: [['#2f6fb8', '#7fb6ec', .3, -.05, .85], ['#a9dcff', '#d6f0ff', .19, .01, .95], ['#ffffff', '#ffffff', .08, .02, 1]], 1: [['#0c5a3c', '#178a54', .3, -.05, .9], ['#3fe07c', '#8dffa6', .19, .01, .95], ['#ffffff', '#e9ffe9', .07, .02, 1]] };
export function kiemSongXa(F, a, b, k) {
  const f = Math.atan2(b.x - a.x, b.z - a.z), s = V(a.x + Math.cos(f) * k * 1.0 + Math.sin(f) * .7, a.y, a.z - Math.sin(f) * k * 1.0 + Math.cos(f) * .7), side = V(Math.cos(f) * k, 0, -Math.sin(f) * k), T = .1, C = k < 0 ? ['#7fc4ff', '#ffffff'] : ['#2fd070', '#eaffd8'], P = q => s.clone().lerp(b, q).addScaledVector(side, Math.sin(q * PI) * 1.1).add(V(0, Math.sin(q * PI) * .35, 0));
  F.ribbon(T, .8, C[0], .16, P, .85, 12); F.ribbon(T, .28, C[1], .13, P, 1, 12);
  F.wait(T * .7, () => { khuyet(F, b.clone().add(V(0, .3, 0)), 1.75, .3, k * .75 + rnd(-.2, .2), k, MAU[k], 7); puff(F, b, soft, C[0], .2, 8, (o, q) => [1.5 * (1 + q * .5), .7 * (1 - q)]);
    for (let i = 0; i < 4; i++) { const q = rnd(0, 6.28), d = V(Math.cos(q), rnd(.1, .9), Math.sin(q)); F.add('octa', C[i % 2], .3, m => m.position.copy(b), (m, t) => { m.position.copy(b).addScaledVector(d, 1.5 * ease(t)); m.rotation.y = t * 8; m.scale.set(.09 * (1 - t), .16 * (1 - t), .03); }, 1); } });
}

/* ================= TUYỆT CHIÊU: Vũ Điệu Song Xà ================= */
const TAU = PI * 2, NET = { t: ['rgba(110,170,230,.8)', '#e6f3ff', '#ffffff'], x: ['rgba(20,150,80,.8)', '#5cf08f', '#eaffe6'] };
const but = (x, pal, w, f) => { [[3.2, 18], [1.6, 8], [.6, 0]].forEach(([k, b], i) => { x.strokeStyle = pal[i]; x.lineWidth = w * k; x.shadowColor = pal[1]; x.shadowBlur = b; x.beginPath(); f(); x.stroke(); }); x.shadowBlur = 0; };
// vòng ma pháp vảy rắn, một bản xanh lục và một bản trắng bạc
const vongPhep = pal => paint(1024, (x, h) => { const at = (a, r) => [h + Math.cos(a) * h * r, h + Math.sin(a) * h * r], arc = r => { x.moveTo(h + h * r, h); x.arc(h, h, h * r, 0, TAU); }; let q = 37; const R = () => (q = q * 16807 % 2147483647) / 2147483647;
  radial(x, h, [[0, 'rgba(8,40,34,.1)'], [.6, 'rgba(8,48,40,.42)'], [.95, 'rgba(8,48,40,.55)'], [.97, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']]); but(x, pal, 5, () => arc(.94)); but(x, pal, 3, () => arc(.72)); but(x, pal, 2, () => arc(.68));
  for (let r = 0; r < 2; r++) for (let i = 0; i < 36; i++) { const a = (i + r * .5) / 36 * TAU, r0 = .925 - r * .055; but(x, pal, 1.8, () => { x.moveTo(...at(a - .087, r0)); x.quadraticCurveTo(...at(a, r0 - .12), ...at(a + .087, r0)); }); }
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, G = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0], [0, 1.2]].map(([u, v]) => at(a + u * .045, .77 + v * .025)); but(x, pal, 2, () => { let p = Math.floor(R() * 6); x.moveTo(...G[p]); for (let k = 0; k < 3; k++) { p = (p + 1 + Math.floor(R() * 4)) % 6; x.lineTo(...G[p]); } }); }
  for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; but(x, pal, 4, () => { for (let k = 0; k <= 30; k++) { const s = k / 30, p = at(a + s * 1.9, .1 + s * .55 + Math.sin(s * 14) * .025); k ? x.lineTo(...p) : x.moveTo(...p); } }); } });
const vTrang = vongPhep(NET.t), vXanh = vongPhep(NET.x);
// biểu tượng hai con rắn cuộn tròn cắn đuôi nhau
const bieuTuong = paint(1024, (x, h) => { radial(x, h, [[0, 'rgba(20,110,74,.9)'], [.5, 'rgba(8,62,44,.88)'], [.93, 'rgba(5,44,32,.9)'], [.96, 'rgba(5,44,32,0)'], [1, 'rgba(0,0,0,0)']]);
  const P = (s, o) => { const w = Math.max(0, (s - .5) / .5), a = o - PI / 2 + s * PI * 1.5, r = .77 - w * w * (3 - 2 * w) * .47; return [h + Math.cos(a) * h * r, h + Math.sin(a) * h * r, a]; };
  for (const [o, m, m2, vien] of [[0, '#f7fbff', '#b9d6f2', '#4b86c4'], [PI, '#2fbf6e', '#0f7a48', '#063d28']]) { const n = 90, W = s => h * (.015 + .17 * Math.sin(Math.min(1, s * 1.3) * PI / 2)); for (const [c, k] of [[vien, 1.32], [m, 1]]) { x.fillStyle = c; for (let i = 0; i <= n * 3; i++) { const [a, b] = P(i / n / 3, o); x.beginPath(); x.arc(a, b, W(i / n / 3) * k * .5, 0, 7); x.fill(); } }
    for (let i = 6; i < n - 8; i += 3) { const s = i / n, [a, b, t] = P(s, o), w = W(s) * .32; x.fillStyle = m2; x.save(); x.translate(a, b); x.rotate(t); x.beginPath(); x.moveTo(-w, 0); x.lineTo(0, -w * .9); x.lineTo(w, 0); x.lineTo(0, w * .9); x.fill(); x.restore(); }
    const [a, b, t] = P(1, o), z = h * .15; x.save(); x.translate(a, b); x.rotate(t + PI / 2 + .55); for (const [c, k] of [[vien, 1.2], [m, 1]]) { x.fillStyle = c; x.beginPath(); x.moveTo(-z * .5 * k, -z * .62 * k); x.quadraticCurveTo(z * .7 * k, -z * .75 * k, z * 1.35 * k, 0); x.quadraticCurveTo(z * .7 * k, z * .75 * k, -z * .5 * k, z * .62 * k); x.fill(); } for (const e of [-1, 1]) { x.fillStyle = o ? '#ffb02a' : '#3f9bea'; x.beginPath(); x.ellipse(z * .45, e * z * .32, z * .17, z * .1, e * .5, 0, 7); x.fill(); } x.strokeStyle = '#e0354a'; x.lineWidth = z * .09; x.beginPath(); x.moveTo(z * 1.3, 0); x.lineTo(z * 1.7, 0); x.lineTo(z * 1.95, -z * .16); x.moveTo(z * 1.7, 0); x.lineTo(z * 1.95, z * .16); x.stroke(); x.restore(); }
  for (const r of [.95, .985]) but(x, r < .97 ? NET.x : NET.t, 3, () => { x.moveTo(h + h * r * .985, h); x.arc(h, h, h * r * .985, 0, TAU); }); });
/* ---- hai con rắn khổng lồ xoắn thành cột xoáy ---- */
const hop = (w, h, d, x, y, z, c, r = [0, 0, 0]) => facet(new THREE.BoxGeometry(w, h, d).rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]).translate(x, y, z), c), gop = l => { const P = [], C = []; for (const g of l) { P.push(...g.attributes.position.array); C.push(...g.attributes.color.array); } const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return o; };
const dauRan = (c, d, b, m, vien) => gop([hop(1.5, .75, 1.5, 0, .22, .3, [c, c, d, d, c, c, vien, vien, c, c, d, d]), hop(1.1, .5, .95, 0, .16, 1.4, [c, c, d, d, c, c, vien, vien, c, c, d, d]), hop(1.0, .2, 1.7, 0, -.5, .75, [b, b, d, d, b, b, vien, vien, b, b, b, b], [.38, 0, 0]), hop(.85, .1, 1.5, 0, -.32, .75, ['#c8304a'], [.3, 0, 0]),
  ...[-1, 1].flatMap(e => [hop(.12, .26, .4, e * .72, .36, .72, [m], [0, 0, e * .25]), hop(.14, .28, .08, e * .74, .36, .74, ['#120a0a'], [0, 0, e * .25]), hop(.34, .16, .75, e * .66, .62, .62, [vien, vien, d, d, vien, vien, d, d, vien, vien, d, d], [-.28, 0, -e * .3]), facet(new THREE.ConeGeometry(.1, .55, 5).rotateX(PI).translate(e * .38, -.28, 1.72), ['#ffffff', '#e8eef4']), facet(new THREE.ConeGeometry(.16, 1.0, 5).rotateX(-1.05).translate(e * .5, .9, -.45), [vien, d, vien, d, vien])]), hop(.1, .04, .9, 0, -.38, 1.95, ['#ff4a62'], [.1, 0, 0]), hop(.07, .04, .4, -.1, -.43, 2.5, ['#ff4a62'], [.1, -.4, 0]), hop(.07, .04, .4, .1, -.43, 2.5, ['#ff4a62'], [.1, .4, 0])]);
const DAU = { [-1]: dauRan('#f6fafe', '#c4d9ee', '#fff0d8', '#56b4ff', '#8fb3d8'), 1: dauRan('#2fb469', '#17784a', '#dff0a8', '#ff9a1f', '#0a4730') }, VAY = { [-1]: ['#ffffff', '#cfe1f3', '#9fc4e8', '#fff2dc', '#ead6b8'], 1: ['#3cc878', '#1f9358', '#0c5636', '#e4f5ae', '#bcdc80'] };
function ranLon(F, c, k, T, duong) {
  const N = 84, S = 8, P = new Float32Array((N + 1) * S * 3), g = new THREE.BufferGeometry(), idx = [], col = [], C = VAY[k].map(q => new THREE.Color(q)); // mỗi mặt một màu nên tách đỉnh
  const Q = new Float32Array(N * S * 18); for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const bel = j === 0 || j === S - 1, lung = j === 3 || j === 4, q = (bel ? C[3 + i % 2] : lung && i % 6 < 3 ? C[2] : C[(i + j) % 2]).clone().multiplyScalar(bel ? 1 : .78 + .26 * Math.abs(Math.sin((j + .5) / S * PI))); for (let v = 0; v < 6; v++) col.push(q.r, q.g, q.b); }
  g.setAttribute('position', new THREE.BufferAttribute(Q, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: 2 }), m = new THREE.Mesh(g, mat); m.frustumCulled = false; const d = new THREE.Mesh(DAU[k], mat), G = new THREE.Group(); G.add(m, d); G.material = mat; F.scene.add(G);
  const p = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0), t = V(0, 0, 0), n = V(0, 0, 0), s = V(0, 0, 0), M = new THREE.Matrix4(), D = Math.PI;
  const f = q => { const tt = q * T; for (let i = 0; i <= N; i++) { const u = i / N; duong(u, tt, k, p); duong(Math.max(0, u - .01), tt, k, a); duong(Math.min(1, u + .01), tt, k, b); t.subVectors(b, a).normalize(); n.set(p.x - c.x, 0, p.z - c.z).normalize(); n.addScaledVector(t, -n.dot(t)).normalize(); s.crossVectors(t, n); const r = u < .1 ? .12 + u * 4 : u > .88 ? .52 + (u - .88) * 1.4 : .52 + .22 * Math.sin((u - .1) / .78 * D); for (let j = 0; j < S; j++) { const e = (j + .5) / S * TAU, o = (i * S + j) * 3; P[o] = p.x - n.x * Math.cos(e) * r + s.x * Math.sin(e) * r; P[o + 1] = p.y - n.y * Math.cos(e) * r + s.y * Math.sin(e) * r; P[o + 2] = p.z - n.z * Math.cos(e) * r + s.z * Math.sin(e) * r; } if (i === N) { d.position.copy(p).addScaledVector(t, .1); M.makeBasis(s.clone().negate(), n, t); const up = V(0, 1, 0), x = V(0, 0, 0).crossVectors(up, t).normalize(); M.makeBasis(x, V(0, 0, 0).crossVectors(t, x), t); d.quaternion.setFromRotationMatrix(M); } }
    let v = 0; for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const m2 = (j + 1) % S; for (const o of [i * S + j, i * S + m2, (i + 1) * S + j, i * S + m2, (i + 1) * S + m2, (i + 1) * S + j]) { Q[v++] = P[o * 3]; Q[v++] = P[o * 3 + 1]; Q[v++] = P[o * 3 + 2]; } } g.attributes.position.needsUpdate = true; };
  f(0); F.list.push({ m: G, own: true, t: 0, T, f, end: () => g.dispose() });
}

export function ultSongXa(F, { a, c: at, u }) {
  const N = NHIP33, c = V(at.x, 0, at.z), nha = V(a.x, 0, a.z), R = N.r, TR = '#dff1ff', XA = '#43e07f', vong = (p, map, r, T, y, sp, o, add) => { flat(F, p, map, r, T, y, o, k => [ease(clamp(k * T / .35)), Math.min(1, (1 - k) * 5) * (add ? .55 : .95)], add ? THREE.AdditiveBlending : THREE.NormalBlending); const w = F.list[F.list.length - 1], f = w.f; w.f = (k, dt) => { f(k, dt); w.m.rotation.y = sp * k * T; }; };
  /* GIAI ĐOẠN 1: khai trận. Hai vòng ma pháp xanh lục và trắng bạc, dải sáng cuộn quanh hai người */
  vong(nha, vTrang, 5.4, N.lao + .25, .17, 1.6, 1); vong(nha, vXanh, 3.7, N.lao + .25, .2, -2.4, 2); vong(nha, vXanh, 3.7, N.lao + .25, .22, -2.4, 3, 1); F.quake?.(.15);
  for (let i = 0; i < 4; i++) F.wait(i * .12, () => { const k = i % 2 ? 1 : -1; F.ribbon(.55, .5, k < 0 ? TR : XA, .3, q => { const e = q * 9 * k + i * 1.6; return V(nha.x + Math.cos(e) * (2.6 - q * 1.2), .3 + q * 5.2, nha.z + Math.sin(e) * (2.6 - q * 1.2)); }, .95, 22); }); F.rise(nha, 3, '#c8ffd8', { n: 12, s: .15, h: 5, T: .8 });
  F.wait(.42, () => { for (const k of [-1, 1]) puff(F, V(nha.x + k * .9, 5.6, nha.z), soft, k < 0 ? '#bfe4ff' : '#5cff92', .4, 9, (o, q) => [2.6 * Math.sin(q * PI) + .1, .95 * (1 - q)]); });
  /* GIAI ĐOẠN 2: song xà xoắn vũ. Hai người lao tới, hai thân rắn khổng lồ xoắn thành cột */
  F.wait(N.lao, () => { for (const k of [-1, 1]) for (const [w, col] of [[1.5, k < 0 ? '#8fc8f5' : '#27b868'], [.5, k < 0 ? '#ffffff' : '#d8ffcf']]) F.ribbon(N.tach - N.lao, w, col, .32, q => { const p = choDung(N.lao + q * (N.tach - N.lao), k, nha, c); return V(p.x, 1.5 + p.y + Math.sin(q * 30 + k) * .35, p.z); }, .85, 26); });
  const T2 = N.chem - N.xoay + .05, LEN = N.tach - N.xoay;
  F.wait(N.xoay - .2, () => { vong(c, vTrang, R, T2 + .25, .17, 1.8, 1); vong(c, vXanh, R * .7, T2 + .25, .2, -2.6, 2); vong(c, vXanh, R * .7, T2 + .25, .22, -2.6, 3, 1); });
  F.wait(N.xoay, () => {
    F.quake?.(.5); const duong = (s, t, k, o) => { const len = ease(clamp(t / .55)), xep = ease(clamp((t - LEN) / (T2 - LEN - .05))), H = 11.5, e = (k < 0 ? 0 : PI) + s * TAU * 1.75 - t * 6.2, dau = clamp((s - .84) / .16), r = (3.3 - s * .7 + Math.sin(s * 8 - t * 5) * .3 + dau * dau * 2.4) * (1 + xep * .9); o.set(c.x + Math.cos(e) * r, (-1.5 + s * (H + 1.5)) * len * (1 - xep * .93) + (len - 1) * 3 + .4 + Math.sin(t * 7 + k) * .25 * dau, c.z + Math.sin(e) * r); return o; };
    for (const k of [-1, 1]) ranLon(F, c, k, T2, duong);
    for (let i = 0; i < 9; i++) F.wait(i * .17, () => { const k = i % 2 ? 1 : -1, z = i * 1.3; F.ribbon(.6, 1.1, k < 0 ? '#e8f5ff' : '#49e085', .4, q => { const e = z + q * 8, r = 4.6 + q * 1.8; return V(c.x + Math.cos(-e) * r, .4 + q * 10, c.z + Math.sin(-e) * r); }, .8, 24); }); F.puff(c, 5, '#dfffea', 7, 1.6, .25);
  });
  // lục xà vung kiếm xanh lá, bạch xà tung kiếm khí trắng bạc xuyên qua cột xoáy
  for (let i = 0; i < 12; i++) F.wait(N.xoay + .1 + i * N.gian, () => { const t = N.xoay + .1 + i * N.gian; if (i % 2) { const p = choDung(t, 1, nha, c); khuyet(F, V((p.x + c.x) / 2, 2 + i % 3 * 1.3, (p.z + c.z) / 2), 3.3, .34, i * 1.7, i % 4 === 1 ? 1 : -1, MAU[1], 13); } else { const p = choDung(t, -1, nha, c), y = 1.6 + i % 5 * 1.1, s = V(p.x, 2.2, p.z), e = V(2 * c.x - p.x, y, 2 * c.z - p.z); F.ribbon(.16, 1.3, '#9fd2ff', .2, q => s.clone().lerp(e, q), .85, 12); F.ribbon(.16, .45, '#ffffff', .18, q => s.clone().lerp(e, q), 1, 12); } if (i % 3 === 0) F.quake?.(.2); });
  /* GIAI ĐOẠN 3: tuyệt sát. Tách hai phía, xoay người chém vào tâm, hai luồng kiếm khí giao nhau */
  F.wait(N.chem - .1, () => { for (const k of [-1, 1]) { const p = choDung(N.chem, k, nha, c), s = V(p.x, 2.3, p.z), e = V(c.x + (c.x - p.x) * .55, 2, c.z + (c.z - p.z) * .55), col = k < 0 ? ['#8cc8ff', '#ffffff'] : ['#1fc466', '#e2ffd2']; for (const y of [-.9, 0, .9]) F.ribbon(.16, y ? 1.2 : 2.4, col[0], .32, q => s.clone().lerp(e, q).add(V(0, y * (1 + q), 0)), .85, 12); F.ribbon(.16, .8, col[1], .3, q => s.clone().lerp(e, q), 1, 12); khuyet(F, V(c.x, 3.4, c.z), 7.4, .62, k * .75, k, MAU[k], 16); } });
  F.wait(N.chem, () => {
    F.quake?.(1.3); puff(F, V(c.x, 2, c.z), soft, '#8dffb4', .55, 14, (o, k) => [R * (1.6 + 1.2 * k), .8 * (1 - k) ** 2]); puff(F, V(c.x, 2, c.z), soft, '#ffffff', .22, 15, (o, k) => [R * 1.3, 1 - k]);
    vong(c, bieuTuong, R * 1.12, 1.25, .24, .55, 4);
    // biểu tượng bay lên và mờ dần
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-PI / 2), basic({ map: bieuTuong() })); m.renderOrder = 12; F.own(m, .85, (o, k) => { o.position.set(c.x, .4 + 6.5 * ease(k), c.z); o.rotation.y = k * 1.2; o.scale.setScalar(R * .9); o.material.opacity = .5 * (1 - k); }); }
    F.ring(c, R * 1.5, '#ffffff', .4);
    for (let i = 0; i < 16; i++) { const e = i / 16 * TAU, hi = i % 2 ? 6 : 3.4, r = R * (i % 2 ? .95 : 1.35); F.ribbon(.55, i % 2 ? 1.3 : 1.7, i % 2 ? '#ffffff' : XA, .36, q => { const w = ease(q); return V(c.x + Math.cos(e + w * .7) * r * w, .7 + Math.sin(q * PI) * hi, c.z + Math.sin(e + w * .7) * r * w); }, .92, 18); }
    F.spray(V(c.x, .5, c.z), 80, '#c9ffd9');
  });
  F.wait(N.het, () => { for (const k of [-1, 1]) F.ribbon(.32, 1.1, k < 0 ? '#bfe2ff' : '#43e07f', .25, q => { const p = choDung(N.het + q * .32, k, nha, c); return V(p.x, 1.5 + p.y, p.z); }, .8, 14); });
}
