// Rừng lớn, tươi sáng: vách đá bậc thang, gò đất, cây tán dù, thác nước, mây bồng.
import * as THREE from 'three';
import { HALF_W, HALF_H, random } from './sim.js';

const GEO = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(.5, 14, 10), log: new THREE.CylinderGeometry(.5, .5, 1, 10), disc: new THREE.CircleGeometry(.5, 36).rotateX(-Math.PI / 2) };
const LEAF = [['#57c94f', '#7ee366'], ['#45b85a', '#6fdc7c'], ['#86d43f', '#b4ee62']], UP = new THREE.Vector3(0, 1, 0);

export function buildForest(scene, sim, { solids, clouds, anim }) {
  const st = sim.stage, rnd = random(31 + st.seed), blocks = [], bag = {}, d = new THREE.Object3D(), c = new THREE.Color();
  const put = (geo, color, x, y, z, a, b, e, q, soft) => { const k = geo + (soft || ''); d.position.set(x, y, z); d.quaternion.identity(); if (typeof q === 'number') d.quaternion.setFromAxisAngle(UP, q); else if (q) d.quaternion.copy(q); d.scale.set(a, b, e); d.updateMatrix(); (bag[k] ||= []).push([d.matrix.clone(), color]); };
  const box = (col, x, y, z, a, b, e, q) => put('box', col, x, y, z, a, b, e, q), ball = (col, x, y, z, a, b, e, q) => put('ball', col, x, y, z, a, b, e, q);
  const limb = (col, a, b, w) => { const v = b.clone().sub(a), l = v.length(); put('log', col, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, w, l, w, new THREE.Quaternion().setFromUnitVectors(UP, v.normalize())); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tree = (x, y, z, s, solid) => {
    const a = rnd() * 6.283, col = LEAF[Math.floor(rnd() * 3)], dx = Math.cos(a), dz = Math.sin(a);
    if (rnd() < .6) { const m = V(x + dx * .7 * s, y + 2.1 * s, z + dz * .7 * s), t = V(x + dx * .2 * s, y + 4.2 * s, z + dz * .2 * s); limb('#a8704a', V(x, y - .3, z), m, .75 * s); limb('#a8704a', m, t, .6 * s); ball(col[0], t.x, y + 4.7 * s, t.z, 6.6 * s, 2.5 * s, 6 * s, a); ball(col[0], x - dx * 2 * s, y + 4 * s, z - dz * 2 * s, 3.6 * s, 1.6 * s, 3.4 * s); ball(col[1], t.x + .3 * s, y + 5.5 * s, t.z - .2 * s, 4.3 * s, 1.7 * s, 4 * s, a); }
    else { limb('#a8704a', V(x, y - .3, z), V(x, y + 2.6 * s, z), .8 * s); ball(col[0], x, y + 4 * s, z, 4.8 * s, 4 * s, 4.8 * s); ball(col[0], x + dx * 1.7 * s, y + 3.3 * s, z + dz * 1.7 * s, 3 * s, 2.5 * s, 3 * s); ball(col[1], x - dx * .5 * s, y + 5.2 * s, z - dz * .5 * s, 3.3 * s, 2.4 * s, 3.3 * s); }
    if (solid) solids.push({ x, z, r: .6 * s, view: 2.6 * s, lo: 2.6 * s, hi: 6.4 * s });
  };
  const rock = (x, y, z, s, solid) => { for (let i = 1; i < 4; i++) { const a = i * 2.1 + rnd(), h = (3 - i * .7) * s; box(['', '#b7c9e6', '#a3b7d8', '#cbd9f0'][i], x + Math.cos(a) * (i - 1) * .9 * s, y + h * .35, z + Math.sin(a) * (i - 1) * .9 * s, h * 1.1, h, h, new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * .5 - .25, a, rnd() * .5 - .25))); } if (solid) solids.push({ x, z, r: 1.5 * s, lo: 0, hi: 2.2 * s }); };
  const terrace = (x, y, z, w, h, e) => { box('#e2a27a', x, y + h / 2 - .3, z, w, h, e); box('#c98560', x, y + h * .18, z, w + .5, Math.min(1.2, h * .3), e + .5); box('#5fbf45', x, y + h - .55, z, w + .7, .8, e + .7); box('#93e566', x, y + h - .05, z, w + 1, .55, e + 1); blocks.push({ x, z, w: w + 1, d: e + 1, h: y + h }); };
  const bush = (x, y, z, s) => { ball('#6fd65a', x, y + .5 * s, z, 2.4 * s, 1.9 * s, 2.2 * s); ball('#97ea78', x + .8 * s, y + .4 * s, z + .4 * s, 1.7 * s, 1.4 * s, 1.6 * s); };

  const g = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: st.ground })); g.receiveShadow = true; scene.add(g);
  for (let i = 1; i < 27; i++) { const w = 8 + rnd() * 14; put('disc', i % 2 ? '#78cc52' : '#9ae96c', (rnd() * 2 - 1) * (HALF_W + 6), .008 + i * .0007, (rnd() * 2 - 1) * (HALF_H + 6), w, 1, w); }
  sim.hills.forEach((o, i) => { i++; terrace(o.x, 0, o.z, o.w, o.h, o.d); if (i % 3 === 0 && o.w > 11) terrace(o.x - o.w * .2, o.h, o.z, o.w * .45, 1.8, o.d * .6); tree(o.x + o.w * .24, o.h, o.z - o.d * .15, .85 + rnd() * .3); if (i % 2 === 0) rock(o.x + o.w * .1, o.h, o.z + o.d * .28, .7); else bush(o.x - o.w * .3, o.h, o.z + o.d * .25, 1); });
  for (const o of sim.obstacles) o.rock ? rock(o.x, 0, o.z, .75 * o.s, true) : tree(o.x, 0, o.z, .95 * o.s, true);
  const fx = HALF_W + 17, fz = HALF_H + 17;
  const side = (n, at) => { for (let i = 0; i <= n; i++) {
    const [x, z, nx, nz] = at(i / n * 2 - 1), w = 15 + rnd() * 5, low = nz > 0, h1 = low ? 3 + rnd() * 3 : 6 + rnd() * 6; terrace(x + nx * 3, 0, z + nz * 3, w, h1, w);
    if (rnd() < .75) tree(x + nx * 2 + rnd() * 6 - 3, h1, z + nz * 2 + rnd() * 6 - 3, 1.1 + rnd() * .5); else rock(x, h1, z, 1.3);
    const h2 = low ? h1 + 4 + rnd() * 5 : h1 + 9 + rnd() * 9; terrace(x + nx * 17, 0, z + nz * 17, w + 3, h2, w + 3); if (i % 2 === 0) tree(x + nx * 15, h2, z + nz * 15, 1.4 + rnd() * .5);
    if (!low) { const h3 = h2 + 10 + rnd() * 14; terrace(x + nx * 33, 0, z + nz * 33, w + 5, h3, w + 5); if (i % 2) rock(x + nx * 31, h3, z + nz * 31, 2.6); }
  } };
  side(11, q => [q * fx, -fz, 0, -1]); side(11, q => [q * fx, fz, 0, 1]); side(7, q => [-fx - 4, q * (fz - 6), -1, 0]); side(7, q => [fx + 4, q * (fz - 6), 1, 0]);
  // thác nước và hồ
  const wx = HALF_W * .42, wm = (col, op) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op }), wall = new THREE.Mesh(GEO.box, wm('#8fe0ff', .8)); wall.scale.set(7, 18, 1); wall.position.set(wx, 9, -fz + 9.6); scene.add(wall);
  const foam = [-2.4, -.9, .5, 1.7, 2.6].map((x, i) => { const m = new THREE.Mesh(GEO.box, wm('#ffffff', .6)); m.scale.set(.35, 4 + i % 3 * 1.6, .3); m.position.set(wx + x, 0, -fz + 10.2); scene.add(m); return m; }); anim.push(t => foam.forEach((m, i) => { m.position.y = 17 - (t * 9 + i * 5.3) % 17; }));
  for (const [i, col, w] of [[1, '#5cc8f5', 15], [2, '#9be6ff', 11]]) put('disc', col, wx, .05 + i * .02, -fz + 13, w, 1, w * .8);
  for (let i = 0; i < 5; i++) ball('#ffffff', wx - 2.6 + i * 1.4, .5, -fz + 11, 2, 1.4, 1.6);
  for (let i = 0; i < 26; i++) { const x = (rnd() * 2 - 1) * (HALF_W + 5), z = (rnd() * 2 - 1) * (HALF_H + 5); if (sim.path.dist(x, z) > 5 && !sim.hills.some(o => Math.abs(o.x - x) < o.w / 2 + 2 && Math.abs(o.z - z) < o.d / 2 + 2)) bush(x, 0, z, .55 + rnd() * .4); }

  for (const k in bag) {
    const l = bag[k], disc = k === 'disc', m = new THREE.InstancedMesh(GEO[k], new THREE.MeshLambertMaterial(), l.length); l.forEach(([mt, col], i) => { m.setMatrixAt(i, mt); m.setColorAt(i, c.set(col)); });
    m.castShadow = !disc; m.receiveShadow = true; m.frustumCulled = false; scene.add(m);
  }
  const cm = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), cloud = new THREE.InstancedMesh(GEO.ball, cm, 48); let n = 0; cloud.frustumCulled = false; clouds.add(cloud);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + rnd() * .4, q = 175 + rnd() * 70, x = Math.cos(a) * q, y = 70 + rnd() * 36, z = Math.sin(a) * q, s = 9 + rnd() * 7; for (const [u, v, w, h] of [[0, 0, 2.4, 1.1], [-1, -.12, 1.6, .8], [1, -.1, 1.7, .85], [.35, .35, 1.4, 1]]) { d.position.set(x + u * s * Math.sin(a), y + v * s, z - u * s * Math.cos(a)); d.quaternion.identity(); d.scale.set(w * s, h * s, w * s * .8); d.updateMatrix(); cloud.setMatrixAt(n++, d.matrix); } }
  anim.push(t => { cloud.rotation.y = t * .004; });
  return blocks;
}
