// Model 3D dạng khối của 36 nhân vật. Mỗi nhân vật được ghép từ các khối đơn giản, gộp theo 6 khớp để nhẹ máy.
import * as THREE from 'three';
import { treo13 } from './vfx-den.js';
import { dang1 } from './vfx-gio.js';
import { dang4 } from './vfx-mua.js';
import { PARTS, PIVOT } from './phu-thuy-mua.js';
import { phongLinh, GUSTS } from './phong-linh.js';
import { mongDu, MO, dang29 } from './mong-du.js';
import { haoQuang29, song29 } from './vfx-mong-du.js';
import { huyenAm, LUA, dang16 } from './huyen-am.js';
import { haoQuang16, dan16 } from './vfx-huyen-am.js';
import { lucSi, IRONS, dang9 } from './luc-si.js';
import { loiQuyen, VOLTS, sang11, dang11 } from './loi-quyen.js';
import { nguoiDa, STONES, sang22, dang22 } from './nguoi-da.js';
import { songXa, SNAKES, haoQuang33, dang33 } from './song-xa.js';
import { mayBong, CLOUDS } from './may-bong.js';
import { cungThu, LEAVES } from './cung-thu.js';
import { thanAnh, NIGHT, haoQuang2, dang2 } from './than-anh.js';
import { diaChan, CLOTHS, haoQuang34, bay34 } from './dia-chan.js';
import { keoNgot, CREAMS } from './keo-ngot.js';
import { domDom, FRILLS } from './dom-dom.js';

const SRC = {
  box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.IcosahedronGeometry(.5, 1), cyl: new THREE.CylinderGeometry(.5, .5, 1, 10), cone: new THREE.ConeGeometry(.5, 1, 10),
  pyr: new THREE.ConeGeometry(.6, 1, 4).rotateY(Math.PI / 4), octa: new THREE.OctahedronGeometry(.5), ring: new THREE.TorusGeometry(.5, .07, 6, 18), arc: new THREE.TorusGeometry(.5, .07, 6, 14, Math.PI),
};
Object.assign(SRC, FRILLS, GUSTS, CREAMS, CLOTHS, NIGHT, LEAVES, CLOUDS, SNAKES, STONES, VOLTS, IRONS, LUA, MO); SRC.bell = new THREE.CylinderGeometry(.27, .5, 1, 16); SRC.cone2 = new THREE.ConeGeometry(.5, 1, 14); SRC.ball2 = new THREE.SphereGeometry(.5, 14, 10);
SRC.cylx = new THREE.CylinderGeometry(.5, .5, 1, 14).rotateZ(-Math.PI / 2);
for (const k in SRC) if (SRC[k].index) SRC[k] = SRC[k].toNonIndexed();
export const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });
// Thân nhân vật và quái đánh dấu chỗ mình chiếm trên màn hình, vòng sát đất (DUOI) thấy dấu thì không vẽ đè lên
const dau = m => Object.assign(m.clone(), { stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp });
export const THAN = dau(MAT), THANG = dau(GLOW);
// vị trí khớp: thân, đầu, tay trái/phải, chân trái/phải. Mặt nhân vật hướng về +z
const JOINT = { body: [0, 0, 0], head: [0, 2.32, 0], la: [-.78, 2.1, 0], ra: [.78, 2.1, 0], ll: [-.29, 1.02, 0], rl: [.29, 1.02, 0] };
const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), eu = new THREE.Euler(), col = new THREE.Color();

export class Fig {
  constructor() { this.parts = {}; this.scale = 1; }
  p(j, shape, color, pos, size, rot = [0, 0, 0], glow = false) { (this.parts[j + (glow ? '*' : '')] ||= []).push([shape, color, pos, typeof size === 'number' ? [size, size, size] : size, rot]); return this; }
  g(j, shape, color, pos, size, rot) { return this.p(j, shape, color, pos, size, rot, true); }
  both(fn) { fn(-1, 'la', 'll'); fn(1, 'ra', 'rl'); return this; }
  build() {
    const out = [];
    for (const key in this.parts) {
      const P = [], C = [];
      for (const [shape, color, pos, size, rot] of this.parts[key]) {
        const g = SRC[shape].clone(); g.applyMatrix4(m4.compose(new THREE.Vector3(...pos), rot.length === 4 ? q4.set(...rot) : q4.setFromEuler(eu.set(...rot)), new THREE.Vector3(...size))); const a = g.attributes.position.array; col.set(color);
        for (let i = 0; i < a.length; i += 3) { P.push(a[i], a[i + 1], a[i + 2]); C.push(col.r, col.g, col.b); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
      out.push({ j: key.replace('*', ''), g, glow: key.endsWith('*') });
    }
    return out;
  }
}
/* ---- phần cơ thể dùng chung ---- */
function base(f, { skin = '#f2c39a', top, sleeve = top, hand = skin, pants = '#2f3a63', shoe = '#4a3426', belt, wide = 1 }) {
  f.p('body', 'box', top, [0, 1.6, 0], [1.1 * wide, 1.15, .62]); if (belt) f.p('body', 'box', belt, [0, 1.1, 0], [1.15 * wide, .17, .67]);
  return f.both((k, a, l) => { f.p(a, 'box', sleeve, [0, -.3, 0], [.42, .74, .5]).p(a, 'box', hand, [0, -.85, 0], [.4, .4, .46]).p(l, 'box', pants, [0, -.34, 0], [.5, .72, .56]).p(l, 'box', shoe, [0, -.85, .05], [.52, .34, .68]); });
}
function head(f, { skin = '#f2c39a', eye = '#241a2e', brow, mouth = '#b8604a', blush, angry = 0, w = .86 } = {}) {
  f.p('head', 'box', skin, [0, .42, 0], [w, .82, .8]);
  for (const k of [-1, 1]) { f.p('head', 'box', eye, [k * .2, .42, .4], [.15, .24, .03]).p('head', 'box', '#ffffff', [k * .2 + .03, .48, .42], [.05, .07, .02]); if (brow) f.p('head', 'box', brow, [k * .2, .62, .41], [.24, .06, .04], [0, 0, k * Math.abs(angry)]); if (blush) f.p('head', 'box', blush, [k * .32, .26, .4], [.14, .07, .02]); }
  if (mouth) f.p('head', 'box', mouth, [0, .18, .4], [.18, .05, .03]); return f;
}
const cap = (f, c, back = .66, side = .5) => { f.p('head', 'box', c, [0, .86, -.02], [.98, .26, .94]).p('head', 'box', c, [0, .52, -.4], [.98, back, .18]); for (const k of [-1, 1]) f.p('head', 'box', c, [k * .46, .6, -.08], [.11, side, .7]); return f; };
const bangs = (f, c) => { for (const [x, h, r] of [[-.3, .24, .15], [0, .3, 0], [.28, .2, -.15]]) f.p('head', 'box', c, [x, .76, .43], [.3, h, .1], [0, 0, r]); return f; };
const spikes = (f, c, n = 7, h = .5) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283; f.p('head', 'pyr', c, [Math.cos(a) * .32, 1.05, Math.sin(a) * .3 - .05], [.36, h, .36], [Math.sin(a) * .6, 0, -Math.cos(a) * .6]); } return f.p('head', 'pyr', c, [0, 1.16, -.05], [.42, h * 1.1, .42]); };
const cape = (f, c, c2 = c, h = 1.9, w = 1.35) => f.p('body', 'box', c, [0, 2.15 - h / 2, -.42], [w, h, .09], [.1, 0, 0]).p('body', 'box', c2, [0, 2.17 - h, -.53], [w + .02, .12, .1], [.1, 0, 0]);
const skirt = (f, c, c2, h = .75) => f.p('body', 'box', c, [0, 1.02 - h / 2 + .1, 0], [1.24, h, .84]).p('body', 'box', c2, [0, 1.08 - h, 0], [1.28, .1, .88]);
const PI = Math.PI;

/* ---- 36 nhân vật ---- */
const MODEL = {
  1: phongLinh,
  2: thanAnh,
  3: f => { // thợ lặn mũ đồng
    base(f, { top: '#2c7fc4', hand: '#e8a23c', pants: '#1f5f9c', shoe: '#5b3d2b', belt: '#5b3d2b', wide: 1.08 }); f.p('head', 'ball', '#e0963a', [0, .5, 0], [1.3, 1.25, 1.25]).p('head', 'cyl', '#b06f22', [0, -.04, 0], [1.15, .22, 1.05]).p('head', 'cyl', '#8a5418', [0, .5, .5], [.86, .3, .86], [PI / 2, 0, 0]).g('head', 'cyl', '#a8ecff', [0, .5, .6], [.68, .16, .68], [PI / 2, 0, 0]);
    for (const k of [-1, 1]) f.p('head', 'box', '#153a5c', [k * .15, .52, .7], [.11, .2, .02]).p('head', 'cyl', '#8a5418', [k * .62, .5, 0], [.4, .16, .4], [0, 0, PI / 2]).p('body', 'cyl', '#e0963a', [k * .26, 1.65, -.52], [.42, 1.1, .42]); f.p('head', 'cyl', '#8a5418', [0, 1.14, 0], [.3, .2, .3]);
    f.p('ra', 'box', '#8fa3b8', [0, -.95, .5], [.14, .14, 1.5]).p('ra', 'arc', '#8fa3b8', [0, -.95, 1.15], [1.2, 1.1, 1.6], [0, PI / 2, -PI / 2]).p('ra', 'ring', '#8fa3b8', [0, -.95, -.35], [.35, .35, .8], [0, PI / 2, 0]); },
  4: f => { f.joint = PIVOT; f.scale = .82 / 1.56; for (const [j, shape, c, x, y, z, w, h, d, ...q] of PARTS) f.p(j.replace('*', ''), shape, '#' + c, [x, y, z], [w, h, d], q, j.endsWith('*')); },
  5: f => { // người gỗ
    base(f, { top: '#7a5230', hand: '#5f3f24', pants: '#6b4729', shoe: '#4f341d', wide: 1.12 }); f.p('head', 'box', '#8a5f38', [0, .4, 0], [.96, .86, .86]); for (const k of [-1, 1]) f.g('head', 'box', '#c8ff6a', [k * .22, .46, .44], [.2, .16, .04]).p('body', 'box', '#5fbf4a', [k * .62, 2.24, 0], [.5, .3, .7]).p('head', 'box', '#6b4729', [k * .52, .9, 0], [.14, .5, .14], [0, 0, -k * .5]); f.p('head', 'box', '#4f341d', [0, .18, .44], [.36, .08, .03]);
    f.p('head', 'box', '#3f9a3a', [0, 1.1, 0], [1.4, .55, 1.3]).p('head', 'box', '#5fbf4a', [.1, 1.5, -.05], [.95, .5, .9]).p('head', 'ball', '#ff6a5e', [.5, 1.05, .62], .24).p('head', 'ball', '#ff6a5e', [-.4, 1.4, .45], .22).p('body', 'box', '#5fbf4a', [.2, 1.5, .33], [.4, .16, .05]).p('body', 'box', '#5fbf4a', [-.2, 1.7, -.34], [.5, .2, .06]); f.both((k, a, l) => f.p(a, 'box', '#5fbf4a', [k * .2, -.4, 0], [.1, .3, .3]).p(l, 'box', '#4f341d', [k * .25, -.92, .2], [.2, .2, .5])); },
  6: f => { // thủ thư im lặng, khăn che miệng
    base(f, { top: '#8d84c4', sleeve: '#a99be0', pants: '#4a4470', shoe: '#2f2b4a', belt: '#e8e2ff' }); head(f, { eye: '#3a3470', brow: '#e8e6f4', mouth: null }); cap(f, '#e8e6f4', .7); bangs(f, '#e8e6f4'); f.p('body', 'box', '#5b5296', [0, 2.38, .02], [1.16, .5, .98]).p('body', 'box', '#5b5296', [-.32, 1.75, .4], [.3, 1, .1]).p('body', 'box', '#e8e2ff', [-.32, 1.3, .41], [.32, .1, .1]);
    for (const k of [-1, 1]) f.p('head', 'ring', '#2f2b4a', [k * .21, .43, .46], [.36, .36, .5]); f.p('head', 'box', '#2f2b4a', [0, .45, .46], [.1, .04, .04]).p('la', 'box', '#6a2f4a', [0, -.85, .4], [.85, .16, .65], [.35, 0, 0]).p('la', 'box', '#fff6e0', [0, -.76, .42], [.76, .1, .58], [.35, 0, 0]).p('body', 'box', '#6a2f4a', [0, 1.6, -.46], [.7, .9, .26]).p('body', 'box', '#fff6e0', [0, 1.6, -.46], [.6, .94, .18]); },
  7: f => { // cô làm vườn
    base(f, { top: '#fff3dc', pants: '#4f7fb8', shoe: '#d8574a', belt: '#4f7fb8' }); head(f, { eye: '#5a3a20', brow: '#8a4a2a', blush: '#ff9a9a' }); cap(f, '#a85a30', .7); f.p('body', 'box', '#4f7fb8', [0, 1.5, .32], [.8, .7, .06]).p('body', 'box', '#ffc94f', [0, 1.55, .36], [.3, .3, .04]); for (const k of [-1, 1]) f.p('body', 'box', '#4f7fb8', [k * .32, 1.95, 0], [.16, .56, .68]).p('head', 'box', '#a85a30', [k * .56, .1, -.05], [.24, .8, .26]).p('head', 'box', '#ff8fc0', [k * .56, .3, -.05], [.28, .12, .3]);
    f.p('head', 'cyl', '#f0cf7a', [0, .95, 0], [1.9, .08, 1.9]).p('head', 'cyl', '#f0cf7a', [0, 1.15, 0], [1.02, .42, 1.02]).p('head', 'cyl', '#5fbf4a', [0, 1.03, 0], [1.08, .12, 1.08]); ['#ff8fc0', '#ffffff', '#ffc94f', '#ff5b7a', '#c58bff'].forEach((c, i) => { const a = i * 1.257 + .5; f.p('head', 'ball', c, [Math.cos(a) * .58, 1.1, Math.sin(a) * .58], .32); });
    f.p('ra', 'cyl', '#5fc4b0', [0, -1.05, .35], [.6, .55, .6]).p('ra', 'cyl', '#5fc4b0', [0, -.95, .85], [.14, .7, .14], [1.1, 0, 0]).p('ra', 'arc', '#3f9a8a', [0, -.8, .35], [.55, .5, 1], [0, PI / 2, 0]); },
  8: f => { // robot đồng hồ cổ
    base(f, { top: '#b8863a', sleeve: '#8f6428', hand: '#e0b050', pants: '#5a4a6a', shoe: '#b8863a', wide: 1.2 }); f.p('body', 'cyl', '#5f3f1a', [0, 1.62, .33], [1, .12, 1], [PI / 2, 0, 0]).p('body', 'cyl', '#fff6e0', [0, 1.62, .37], [.84, .12, .84], [PI / 2, 0, 0]).p('body', 'box', '#24304f', [0, 1.75, .45], [.06, .3, .03]).p('body', 'box', '#24304f', [.1, 1.62, .45], [.24, .06, .03]); for (let i = 0; i < 4; i++) f.p('body', 'box', '#24304f', [Math.cos(i * PI / 2) * .33, 1.62 + Math.sin(i * PI / 2) * .33, .44], .07);
    f.p('head', 'box', '#d9a648', [0, .42, 0], [.95, .8, .8]).p('head', 'box', '#ffffff', [0, .2, .44], [.5, .13, .1]); for (const k of [-1, 1]) f.g('head', 'cyl', '#8fe0ff', [k * .22, .5, .42], [.26, .08, .26], [PI / 2, 0, 0]).p('head', 'box', '#ffffff', [k * .32, .14, .44], [.2, .12, .1], [0, 0, k * .5]).p('head', 'cyl', '#8f6428', [k * .53, .42, 0], [.3, .14, .3], [0, 0, PI / 2]);
    f.p('head', 'cyl', '#3a3050', [0, .9, 0], [1.3, .08, 1.3]).p('head', 'cyl', '#3a3050', [0, 1.2, 0], [.8, .6, .8]).p('head', 'cyl', '#5f8dff', [0, 1, 0], [.84, .14, .84]).p('body', 'cyl', '#e0b050', [0, 1.65, -.48], [1.5, .16, 1.5], [PI / 2, 0, 0]).p('body', 'cyl', '#5f3f1a', [0, 1.65, -.57], [.5, .1, .5], [PI / 2, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * PI / 4; f.p('body', 'box', '#e0b050', [Math.cos(a) * .8, 1.65 + Math.sin(a) * .8, -.48], [.26, .22, .15], [0, 0, a]); } },
  9: lucSi,
  10: f => { // bóng ma cầm đèn lồng
    f.p('body', 'box', '#8d86d8', [0, 1.35, 0], [1.2, 1.7, .85]).p('body', 'box', '#7a72c4', [0, .5, 0], [1.4, .5, 1]); for (let i = 0; i < 4; i++) f.p('body', 'pyr', '#7a72c4', [-.52 + i * .35, .16, i % 2 ? .25 : -.25], [.34, .5, .4], [PI, 0, 0]); f.p('head', 'box', '#8d86d8', [0, .46, -.06], [1.16, 1.12, 1.04]).p('head', 'pyr', '#8d86d8', [0, 1.2, -.2], [.9, .7, .8], [-.4, 0, 0]).p('head', 'box', '#1f1a3d', [0, .42, .42], [.8, .76, .12]);
    for (const k of [-1, 1]) f.g('head', 'box', '#c8ffc0', [k * .2, .48, .5], [.18, .24, .03]); f.p('body', 'box', '#c9c4ff', [0, 2.24, 0], [1.24, .16, .9]); f.both((k, a) => f.p(a, 'box', '#8d86d8', [0, -.4, 0], [.56, 1, .62]).p(a, 'box', '#1f1a3d', [0, -.92, 0], [.42, .08, .48]));
    f.p('ra', 'box', '#5b3d2b', [0, -.75, .6], [.09, .09, 1.3]).p('ra', 'box', '#3a3050', [0, -.98, 1.2], [.5, .1, .5]).g('ra', 'box', '#a8ffb0', [0, -1.3, 1.2], [.4, .54, .4]).p('ra', 'box', '#3a3050', [0, -1.6, 1.2], [.5, .1, .5]); },
  11: loiQuyen,
  12: f => { // cục tẩy sống
    base(f, { top: '#f4f0ff', hand: '#ffffff', pants: '#4a3c78', shoe: '#2f2650', belt: '#b06bff' }); f.p('head', 'box', '#ff8fb0', [0, .95, 0], [1.2, .5, .95]).p('head', 'box', '#5f6fd8', [0, .55, 0], [1.24, .4, .99]).p('head', 'box', '#ffffff', [0, .2, 0], [1.2, .5, .95]).p('head', 'box', '#ffffff', [0, .55, .5], [1.25, .1, .02]); for (const k of [-1, 1]) f.p('head', 'box', '#241a2e', [k * .26, .3, .49], [.15, .24, .03]).p('head', 'box', '#ff9a9a', [k * .44, .12, .49], [.16, .08, .02]); f.p('head', 'box', '#241a2e', [0, .14, .49], [.2, .05, .02]);
    f.p('body', 'box', '#b06bff', [0, 1.95, .34], [.36, .18, .08]).p('body', 'box', '#8a45e0', [0, 1.95, .37], [.12, .2, .08]).p('body', 'cyl', '#ffc94f', [0, 1.8, -.48], [.36, 1.9, .36], [0, 0, .6]).p('body', 'cone', '#f2d3a0', [-.68, 2.78, -.48], [.36, .4, .36], [0, 0, .6]).p('body', 'cyl', '#ff8fb0', [.58, .95, -.48], [.36, .2, .36], [0, 0, .6]); },
  13: domDom,
  14: f => { // võ sĩ quyền anh
    base(f, { skin: '#c98a5c', top: '#c98a5c', sleeve: '#c98a5c', pants: '#2f6fd8', shoe: '#ffffff', belt: '#ffffff' }); head(f, { skin: '#c98a5c', eye: '#241a2e', brow: '#241a2e', angry: -.35 }); f.p('head', 'box', '#2f6fd8', [0, .84, -.02], [1.02, .34, .98]).p('head', 'box', '#2f6fd8', [0, .45, -.42], [1.02, .7, .2]).p('head', 'box', '#ffffff', [0, .84, .48], [.4, .16, .02]); for (const k of [-1, 1]) f.p('head', 'box', '#2f6fd8', [k * .48, .42, 0], [.14, .56, .7]).p('body', 'box', '#ffffff', [k * .54, .82, 0], [.08, .5, .68]);
    f.p('body', 'box', '#2f6fd8', [0, .92, 0], [1.16, .3, .7]).p('body', 'box', '#b87848', [0, 1.7, .32], [.05, .5, .02]).p('body', 'box', '#b87848', [0, 1.42, .32], [.5, .04, .02]); f.both((k, a) => f.p(a, 'ball', '#e02f2f', [0, -.95, .06], [.92, .95, 1]).p(a, 'box', '#e02f2f', [-k * .34, -.86, .2], [.24, .4, .34]).p(a, 'cyl', '#ffffff', [0, -.52, 0], [.62, .2, .66])); },
  15: f => { // cừu buồn ngủ ôm gối
    base(f, { top: '#a8cdf5', sleeve: '#a8cdf5', pants: '#a8cdf5', shoe: '#fff6ee' }); for (const y of [1.3, 1.62, 1.94]) f.p('body', 'box', '#ffffff', [0, y, 0], [1.12, .08, .64]); f.p('head', 'box', '#f7d3b4', [0, .38, .05], [.84, .74, .76]); for (const k of [-1, 1]) f.p('head', 'box', '#5b4a6a', [k * .2, .38, .45], [.22, .05, .02]).p('head', 'box', '#ffa8a8', [k * .31, .24, .44], [.14, .08, .02]).p('head', 'box', '#3a3250', [k * .66, .5, 0], [.34, .2, .16], [0, 0, -k * .35]); f.p('head', 'box', '#b8604a', [0, .18, .44], [.08, .08, .02]);
    [[0, .95, 0, .8], [-.4, .85, .1, .62], [.4, .85, .1, .62], [0, .85, .36, .6], [-.3, .85, -.35, .7], [.3, .85, -.35, .7], [0, .45, -.45, .8], [-.42, .45, -.25, .55], [.42, .45, -.25, .55]].forEach(([x, y, z, s]) => f.p('head', 'ball', '#fffdf6', [x, y, z], s)); f.p('body', 'ball', '#fffdf6', [0, 1.15, -.45], .5).p('la', 'box', '#ffe9a8', [.45, -.75, .45], [1.2, .8, .34], [.2, 0, .1]).p('la', 'box', '#ffffff', [.45, -.75, .63], [.2, .2, .02], [.2, 0, .8]); },
  16: huyenAm,
  17: f => { // nấm tí hon
    f.scale = .74; base(f, { top: '#fff3dc', pants: '#8a5a35', shoe: '#5b3d2b', belt: '#5fbf4a' }); head(f, { eye: '#3a2a1a', blush: '#ff9a8a' }); f.p('head', 'ball', '#ef4f45', [0, 1.05, 0], [2.1, 1.35, 2.1]).p('head', 'cyl', '#ffe9cf', [0, .8, 0], [1.7, .12, 1.7]); [[0, 1.68, .2], [.7, 1.3, .45], [-.72, 1.28, .4], [.15, 1.32, .9], [.5, 1.35, -.68], [-.45, 1.4, -.65]].forEach(([x, y, z], i) => f.p('head', 'ball', '#ffffff', [x, y, z], i ? .38 : .5));
    f.p('body', 'box', '#5fbf4a', [0, 2.12, .1], [.9, .16, .7]).p('ra', 'box', '#8a5a35', [0, -.9, .5], [.13, .13, 1.4]).p('ra', 'octa', '#d8e4ee', [0, -.9, 1.35], [.34, .34, .6]).p('body', 'box', '#8a5a35', [0, 1.55, -.44], [.7, .7, .3]); },
  18: f => { // hiệp sĩ khiên gương
    base(f, { top: '#c4d2e4', sleeve: '#dbe6f2', hand: '#8fa3b8', pants: '#5b6f94', shoe: '#c4d2e4', belt: '#3f7fd8' }); f.p('head', 'box', '#dbe6f2', [0, .45, 0], [1, .96, .94]).p('head', 'box', '#1f2a44', [0, .48, .46], [.74, .15, .05]).p('head', 'box', '#8fa3b8', [0, .24, .48], [.1, .46, .05]).p('head', 'box', '#3f7fd8', [0, 1.12, -.12], [.16, .5, .95]).p('head', 'box', '#3f7fd8', [0, .8, -.6], [.16, .8, .3]); for (const k of [-1, 1]) f.g('head', 'box', '#8fe0ff', [k * .18, .48, .49], [.14, .08, .02]);
    f.both((k, a) => f.p(a, 'box', '#dbe6f2', [k * .08, .06, 0], [.66, .34, .72])); f.p('body', 'box', '#3f7fd8', [0, 1.65, .33], [.34, .6, .03]); f.p('la', 'cyl', '#8fa3b8', [-.12, -.7, .5], [1.8, .12, 1.8], [PI / 2, 0, 0]).g('la', 'cyl', '#d4f0ff', [-.12, -.7, .56], [1.54, .1, 1.54], [PI / 2, 0, 0]).g('la', 'box', '#ffffff', [-.3, -.55, .63], [.16, .8, .02], [0, 0, -.7]).g('la', 'box', '#ffffff', [0, -.75, .63], [.07, .7, .02], [0, 0, -.7]); cape(f, '#3f7fd8', '#ffffff', 1.7, 1.1); },
  19: f => { // người đầu tivi tua ngược
    base(f, { top: '#8a6f4a', sleeve: '#8a6f4a', pants: '#3f3a4a', shoe: '#2a2630', belt: '#5b472c' }); f.p('body', 'box', '#8a6f4a', [0, .78, -.05], [1.2, .7, .72]).p('body', 'box', '#f4f0ff', [0, 1.85, .32], [.36, .56, .02]).p('body', 'box', '#a13d4a', [0, 1.8, .34], [.13, .5, .02]); f.p('head', 'box', '#6a4f8c', [0, .55, 0], [1.4, 1.12, .95]).p('head', 'box', '#2a2040', [-.12, .56, .48], [1, .84, .04]).g('head', 'box', '#b8a0ff', [-.12, .56, .5], [.9, .74, .02]);
    for (const x of [-.32, .02]) f.p('head', 'box', '#ffffff', [x, .66, .52], [.34, .1, .02], [0, 0, .7]).p('head', 'box', '#ffffff', [x, .46, .52], [.34, .1, .02], [0, 0, -.7]); f.p('head', 'cyl', '#ffc94f', [.55, .76, .5], [.18, .1, .18], [PI / 2, 0, 0]).p('head', 'cyl', '#ffc94f', [.55, .48, .5], [.18, .1, .18], [PI / 2, 0, 0]); for (const k of [-1, 1]) f.p('head', 'box', '#c4c0d0', [k * .3, 1.45, 0], [.05, .8, .05], [0, 0, -k * .5]).p('head', 'ball', '#ff6f91', [k * .5, 1.84, 0], .18).p('body', 'cyl', '#2a2630', [k * .3, 1.65, -.42], [.56, .22, .56], [PI / 2, 0, 0]).p('body', 'cyl', '#e8e2ff', [k * .3, 1.65, -.54], [.26, .06, .26], [PI / 2, 0, 0]); },
  20: f => { // sát thủ bướm đêm
    base(f, { skin: '#e8d3e8', top: '#4a2470', sleeve: '#3a1a5c', hand: '#c58bff', pants: '#2b1445', shoe: '#1c0d30', belt: '#c58bff' }); f.p('head', 'box', '#3a1a5c', [0, .44, 0], [.92, .88, .86]); for (const k of [-1, 1]) { f.g('head', 'octa', '#d6ff8a', [k * .24, .46, .42], [.34, .4, .14]).p('head', 'box', '#c58bff', [k * .26, 1.15, .15], [.07, .62, .07], [.4, 0, -k * .45]).p('head', 'box', '#c58bff', [k * .46, 1.4, .3], [.3, .07, .07], [0, 0, k * .4]); f.p('body', 'box', '#7a3fc0', [k * .85, 1.95, -.45], [1.3, 1.1, .07], [0, k * .35, k * .35]).p('body', 'box', '#5b2a9c', [k * .65, 1.05, -.45], [.9, .9, .07], [0, k * .35, -k * .4]).p('body', 'cyl', '#ffd0ff', [k * .95, 1.98, -.42], [.44, .12, .44], [PI / 2, 0, 0]).p('body', 'cyl', '#2b1445', [k * .95, 1.98, -.41], [.22, .15, .22], [PI / 2, 0, 0]); }
    [-.45, -.15, .15, .45].forEach(x => f.p('body', 'ball', '#f0dcff', [x, 2.2, .12], .46)); f.p('body', 'ball', '#f0dcff', [0, 2.2, -.3], [1.1, .44, .5]); f.both((k, a) => f.p(a, 'box', '#e8e2ff', [0, -.95, .5], [.08, .16, .8])); },
  21: keoNgot,
  22: nguoiDa,
  23: f => { // xạ thủ không gian
    base(f, { top: '#f4f0fa', sleeve: '#f4f0fa', hand: '#7a4a9c', pants: '#7a4a9c', shoe: '#f4f0fa', belt: '#e07aff' }); f.p('head', 'box', '#f4f0fa', [0, .46, 0], [1.04, .98, .98]).g('head', 'box', '#ff8af0', [0, .5, .46], [.86, .3, .1]).p('head', 'box', '#7a4a9c', [0, 1, 0], [.2, .16, .96]); for (const k of [-1, 1]) f.p('head', 'box', '#7a4a9c', [k * .56, .5, 0], [.12, .4, .4]).g('body', 'box', '#ff8af0', [k * .28, 1.7, .32], [.3, .08, .03], [0, 0, k * .5]).p('body', 'cyl', '#c9bfe0', [k * .28, 1.6, -.5], [.4, .9, .4]).g('body', 'cone', '#ff8af0', [k * .28, 1, -.5], [.3, .4, .3], [PI, 0, 0]);
    f.p('ra', 'box', '#7a4a9c', [0, -.75, .1], [.66, .8, .74]).p('ra', 'cyl', '#c9bfe0', [0, -.85, .8], [.5, 1.2, .5], [PI / 2, 0, 0]).g('ra', 'cyl', '#ffc8ff', [0, -.85, 1.42], [.36, .06, .36], [PI / 2, 0, 0]).g('ra', 'ring', '#ff8af0', [0, -.85, .8], [.62, .62, 1.2]).p('ra', 'cyl', '#7a4a9c', [0, -.85, 1.3], [.6, .16, .6], [PI / 2, 0, 0]); },
  24: cungThu,
  25: f => { // em bé tắm bong bóng
    f.scale = .92; base(f, { top: '#fffdf6', sleeve: '#f2c39a', pants: '#fffdf6', shoe: '#5fc4e8', belt: '#5fc4e8' }); head(f, { eye: '#24507a', brow: '#c8903c', blush: '#ff9a9a' }); f.p('head', 'ball', '#79d4ff', [0, .98, -.02], [1.35, .85, 1.3]).p('head', 'cyl', '#ffffff', [0, .8, 0], [1.24, .1, 1.24]); [[.45, 1.15, .3], [-.4, 1.2, .35], [.1, 1.2, -.5]].forEach(p => f.p('head', 'ball', '#ffffff', p, .2)); f.p('head', 'ball', '#ffd23e', [0, 1.5, 0], [.5, .4, .6]).p('head', 'ball', '#ffd23e', [0, 1.78, .16], .34).p('head', 'box', '#ff8a3c', [0, 1.76, .36], [.16, .07, .14]);
    f.p('body', 'box', '#5fc4e8', [0, 1.9, .33], [.8, .09, .02]).p('body', 'box', '#5fc4e8', [0, 1.55, .33], [.8, .09, .02]).p('body', 'cyl', '#ff8fc0', [0, 1.65, -.5], [.6, .95, .6]).p('body', 'cyl', '#ffffff', [0, 2.2, -.5], [.3, .2, .3]).p('ra', 'box', '#ff8fc0', [0, -.85, .5], [.3, .36, .9]).p('ra', 'cyl', '#ffd23e', [0, -.8, 1.05], [.46, .24, .46], [PI / 2, 0, 0]); [[.1, -.6, 1.5, .4], [-.3, -.2, 1.35, .28], [.3, -.1, 1.2, .2]].forEach(([x, y, z, s]) => f.g('ra', 'ball', '#c8f0ff', [x, y, z], s)); },
  26: f => { // người tuyết leo núi
    f.p('body', 'ball', '#f4faff', [0, .75, 0], [1.75, 1.5, 1.6]).p('body', 'ball', '#ffffff', [0, 1.72, 0], [1.35, 1.2, 1.2]).p('head', 'ball', '#ffffff', [0, .36, 0], [1.12, 1.05, 1.05]).p('head', 'cone', '#ff8a3c', [0, .34, .68], [.2, .5, .2], [PI / 2, 0, 0]).p('head', 'box', '#24304f', [0, .12, .47], [.26, .06, .06]); for (const k of [-1, 1]) f.p('head', 'box', '#24304f', [k * .22, .5, .47], [.13, .2, .06]).p('head', 'box', '#7a4a2a', [k * .55, .5, 0], [.14, .5, .5]);
    f.p('head', 'ball', '#3f7fc4', [0, .82, 0], [1.2, .7, 1.16]).p('head', 'cyl', '#ffffff', [0, .72, 0], [1.22, .2, 1.2]).p('head', 'ball', '#ffffff', [0, 1.25, 0], .34).p('body', 'cyl', '#e0554a', [0, 2.2, 0], [1.15, .26, 1.1]).p('body', 'box', '#e0554a', [.4, 1.75, .56], [.28, .8, .1], [-.1, 0, .15]); [1.9, 1.55].forEach(y => f.p('body', 'box', '#24304f', [0, y, .6], .13)); f.p('body', 'box', '#5b7a9c', [0, 1.6, -.72], [1, 1, .5]).p('body', 'cyl', '#e0b050', [0, 2.2, -.72], [.3, 1.2, .3], [0, 0, PI / 2]); f.both((k, a) => f.p(a, 'box', '#7a4a2a', [k * .05, -.35, 0], [.14, .8, .14]).p(a, 'box', '#e0554a', [k * .05, -.85, 0], [.42, .44, .46]));
    f.p('ra', 'box', '#8a5a35', [.05, -.7, .4], [.12, 1.9, .12]).p('ra', 'octa', '#a9d8ff', [.05, .28, .45], [.24, .34, 1.4]); },
  27: f => { // rocker mang loa
    base(f, { top: '#2a2a3c', sleeve: '#2a2a3c', pants: '#3f5fa8', shoe: '#1a1a26', belt: '#c4d2e4' }); head(f, { eye: '#24407a', brow: '#3f7fff', angry: -.3 }); f.p('head', 'box', '#2a2a3c', [0, .55, -.38], [.88, .6, .1]); for (let i = 0; i < 6; i++) f.p('head', 'pyr', i % 2 ? '#7ab8ff' : '#3f7fff', [0, 1.12 - Math.max(0, i - 3) * .22, .36 - i * .2], [.26, .75, .3], [.25 - i * .32, 0, 0]); f.p('body', 'box', '#ffffff', [0, 1.65, .32], [.44, 1.05, .02]).g('body', 'box', '#7ab8ff', [0, 1.7, .34], [.2, .34, .02], [0, 0, .6]);
    for (const k of [-1, 1]) { f.p('body', 'box', '#1a1a26', [k * .55, 2.1, -.62], [.95, 1.5, .55]); for (const [y, s] of [[2.45, .44], [1.8, .7]]) for (const z of [-.33, -.91]) f.p('body', 'cyl', '#5a6a8c', [k * .55, y, z], [s, .06, s], [PI / 2, 0, 0]).g('body', 'cyl', '#7ab8ff', [k * .55, y, z + (z > -.5 ? .02 : -.02)], [s * .45, .07, s * .45], [PI / 2, 0, 0]); }
    f.p('ra', 'cyl', '#1a1a26', [0, -.9, .35], [.2, .6, .2], [PI / 2, 0, 0]).p('ra', 'ball', '#c4d2e4', [0, -.9, .75], .38); },
  28: mayBong,
  29: mongDu,
  30: f => { // du mục sa mạc
    base(f, { skin: '#b87a4a', top: '#e8cf9a', sleeve: '#f4e2ba', pants: '#c49a5a', shoe: '#6b4428', belt: '#b8402f' }); head(f, { skin: '#b87a4a', eye: '#3a2010', brow: '#3a2010', mouth: null, angry: -.2 }); f.p('head', 'box', '#c98a3a', [0, .18, .06], [.96, .42, .88]).p('head', 'ball', '#f4e2ba', [0, .98, 0], [1.4, .85, 1.35]).p('head', 'box', '#e0b872', [0, .92, .08], [1.3, .16, 1.24], [0, 0, .15]).p('head', 'box', '#b8402f', [0, 1.02, .62], [.24, .24, .1]).g('head', 'octa', '#5fe0d0', [0, 1.02, .68], [.18, .22, .12]).p('head', 'box', '#c98a3a', [.3, .1, -.5], [.4, 1.2, .1], [.15, 0, .1]);
    f.p('body', 'box', '#c98a3a', [0, 1.7, .33], [.3, 1.2, .03], [0, 0, .5]); skirt(f, '#e8cf9a', '#b8402f', .7); cape(f, '#c98a3a', '#b8402f', 1.6, 1.2); f.p('ra', 'box', '#6b4428', [0, -.9, .2], [.14, .14, .5]).p('ra', 'box', '#e0b050', [0, -.9, .48], [.14, .5, .1]).p('ra', 'box', '#e4ecf4', [0, -.85, .95], [.07, .26, .9], [-.12, 0, 0]).p('ra', 'box', '#e4ecf4', [0, -.62, 1.6], [.07, .3, .6], [-.6, 0, 0]); },
  31: f => { // bá tước bóng đêm
    base(f, { skin: '#d8d0e8', top: '#2a1a44', sleeve: '#1c1030', hand: '#f4f0ff', pants: '#1c1030', shoe: '#0e0818', belt: '#c8a0ff' }); head(f, { skin: '#d8d0e8', eye: '#a01f4a', brow: '#c9c4dc', angry: -.3, mouth: '#7a3a5a' }); cap(f, '#dcd8ec', .9); for (const k of [-1, 1]) f.p('head', 'box', '#dcd8ec', [k * .3, .74, .43], [.34, .3, .1], [0, 0, k * .4]).p('body', 'box', '#5b2a9c', [k * .55, 2.6, -.2], [.16, 1, .8], [0, 0, -k * .25]).p('body', 'box', '#ffffff', [k * .14, 1.95, .34], [.24, .24, .06], [0, 0, k * .6]);
    f.p('body', 'box', '#5b2a9c', [0, 2.6, -.55], [1.3, 1, .12]); cape(f, '#1c1030', '#8a5cff', 2, 1.6); f.p('body', 'box', '#8a5cff', [0, 1.6, .33], [.1, .9, .02]).g('body', 'octa', '#ff5b8a', [0, 1.95, .4], .2); f.p('ra', 'box', '#3a2a5c', [0, -.4, .3], [.12, 2.9, .12]).g('ra', 'arc', '#e4d4ff', [0, 1.5, .3], [1.1, 1.1, 2], [0, 0, PI * .75]).g('ra', 'ball', '#8a5cff', [0, 1.5, .3], .36); },
  32: f => { // chiến binh mặt trời, mũ lông chim Đông Sơn
    base(f, { skin: '#c98a5c', top: '#c98a5c', sleeve: '#c98a5c', hand: '#c98a5c', pants: '#b8402f', shoe: '#e0a030', belt: '#ffd23e' }); head(f, { skin: '#c98a5c', eye: '#5a2a0a', brow: '#241a2e', angry: -.2 }); cap(f, '#241a2e', .7); f.p('head', 'box', '#ffc93d', [0, .84, .02], [1.04, .2, 1]); for (let i = 0; i < 7; i++) { const a = (i - 3) * .32; f.p('head', 'box', i % 2 ? '#ffffff' : '#ff8a3c', [Math.sin(a) * .85, .85 + Math.cos(a) * .75, -.1], [.2, .95, .07], [0, 0, -a]); }
    f.p('body', 'box', '#ffc93d', [0, 1.95, 0], [1.2, .42, .7]).g('body', 'octa', '#ff6a3c', [0, 1.9, .38], .26).p('body', 'box', '#ffc93d', [0, .75, .34], [.46, .7, .06]).p('body', 'box', '#ffc93d', [0, .75, -.34], [.46, .7, .06]).p('body', 'cyl', '#d9962a', [0, 1.75, -.5], [1.9, .12, 1.9], [PI / 2, 0, 0]).g('body', 'cyl', '#ffe88a', [0, 1.75, -.57], [.6, .06, .6], [PI / 2, 0, 0]).p('body', 'ring', '#ffe88a', [0, 1.75, -.57], [1.5, 1.5, .8]); for (let i = 0; i < 10; i++) { const a = i * PI / 5; f.g('body', 'pyr', '#ffc93d', [Math.cos(a) * 1.08, 1.75 + Math.sin(a) * 1.08, -.5], [.3, .42, .12], [0, 0, a - PI / 2]).g('body', 'box', '#ffe88a', [Math.cos(a) * .48, 1.75 + Math.sin(a) * .48, -.57], [.3, .07, .04], [0, 0, a]); }
    f.both((k, a) => f.p(a, 'box', '#ffc93d', [0, -.55, 0], [.48, .2, .56]).p(a, 'box', '#ffc93d', [k * .05, .05, 0], [.56, .22, .62])); f.p('ra', 'box', '#6b4428', [0, -.6, .3], [.11, 2.6, .11]).p('ra', 'octa', '#ffc93d', [0, .95, .3], [.34, .9, .16]); },
  33: songXa,
  34: diaChan,
  35: f => { // phi hành gia hư không
    base(f, { top: '#241238', sleeve: '#1a0c2a', hand: '#a13dff', pants: '#1a0c2a', shoe: '#3a1c5c', belt: '#a13dff' }); f.p('head', 'ball', '#3a1c5c', [0, .52, -.05], [1.4, 1.35, 1.3]).p('head', 'ball', '#07030f', [0, .54, .12], [1.2, 1.15, 1.15]); [[-.25, .75, .6], [.2, .62, .66], [.05, .32, .66], [-.3, .4, .6], [.36, .84, .5], [.38, .36, .55]].forEach((p, i) => f.g('head', 'octa', i % 2 ? '#ffffff' : '#d9a8ff', p, i < 2 ? .16 : .1)); f.g('head', 'ring', '#a13dff', [0, .54, .1], [2, 2, .7], [PI / 2 - .3, .2, 0]).g('head', 'ring', '#e0b0ff', [0, .54, .1], [1.65, 1.65, .5], [PI / 2 - .3, .2, 0]);
    f.g('body', 'cyl', '#a13dff', [0, 1.7, .32], [.56, .06, .56], [PI / 2, 0, 0]).p('body', 'cyl', '#07030f', [0, 1.7, .34], [.4, .08, .4], [PI / 2, 0, 0]).p('body', 'box', '#3a1c5c', [0, 1.65, -.52], [.95, 1.1, .44]); for (const k of [-1, 1]) f.g('body', 'box', '#a13dff', [k * .28, 1.65, -.75], [.1, .8, .03]).g('body', 'box', '#d9a8ff', [k * 1.25, 2.7, -.2], .26, [.6, .6, 0]).g('body', 'box', '#a13dff', [k * 1.35, 1, .3], .18, [.4, .9, 0]); },
  36: f => { // cô gái cầm đèn ông sao
    base(f, { top: '#ff9ac4', sleeve: '#ffb3d3', pants: '#fffdf6', shoe: '#e0709a' }); head(f, { eye: '#6a2f4a', brow: '#3a2430', blush: '#ff8aa8' }); cap(f, '#3a2430', .8); bangs(f, '#3a2430'); f.p('head', 'ring', '#ffd75e', [0, .92, -.02], [1.3, 1.3, 2.6], [PI / 2 - .15, 0, 0]).p('head', 'ring', '#ff7aae', [0, 1.02, -.04], [1.15, 1.15, 2.2], [PI / 2 - .15, 0, 0]).p('body', 'box', '#ff9ac4', [0, .7, .32], [.9, 1, .07]).p('body', 'box', '#ff9ac4', [0, .7, -.34], [.9, 1, .07]).p('body', 'box', '#ffd75e', [0, .24, .32], [.92, .1, .09]).p('body', 'box', '#ffd75e', [0, .24, -.34], [.92, .1, .09]).p('body', 'box', '#ffd75e', [0, 2.2, 0], [.7, .14, .66]);
    [[.25, 1.8], [-.2, 1.5], [.2, .9], [-.15, .55]].forEach(([x, y]) => f.p('body', 'octa', '#fff3c4', [x, y, .37], [.2, .2, .05])); f.p('body', 'box', '#ff7aae', [0, 1.35, -.4], [.8, .34, .1]).p('body', 'box', '#ff7aae', [.2, .9, -.42], [.22, .8, .07], [0, 0, .15]).p('body', 'box', '#ff7aae', [-.2, .9, -.42], [.22, .8, .07], [0, 0, -.15]);
    f.p('ra', 'box', '#a8743a', [0, -.2, .35], [.09, 2, .09]); for (let i = 0; i < 5; i++) { const a = PI / 2 + i * 1.2566; f.g('ra', 'pyr', '#ff4f5e', [Math.cos(a) * .42, 1.3 + Math.sin(a) * .42, .35], [.46, .62, .16], [0, 0, a - PI / 2]); } f.g('ra', 'cyl', '#ffe98a', [0, 1.3, .35], [.56, .2, .56], [PI / 2, 0, 0]).p('ra', 'ring', '#ffd75e', [0, 1.3, .35], [1.7, 1.7, .6]); },
};

const cache = new Map();
export function makeFigure(id, ghost) {
  if (!cache.has(id)) { const f = new Fig(); MODEL[id](f); cache.set(id, { parts: f.build(), scale: f.scale, joint: f.joint || JOINT }); }
  const { parts, scale, joint } = cache.get(id), root = new THREE.Group(), J = {}; root.scale.setScalar(scale * 1.12);
  for (const k in joint) { const [x, y, z, up = 'body'] = joint[k]; J[k] = new THREE.Group(); J[k].position.set(x, y, z); (k === 'body' ? root : J[up]).add(J[k]); }
  for (const p of parts) { const m = new THREE.Mesh(p.g, ghost || (p.glow ? THANG : THAN)); m.castShadow = !ghost; J[p.j].add(m); }
  if (id === 34 && !ghost) haoQuang34(J); if (id === 2 && !ghost) haoQuang2(J); if (id === 33 && !ghost) haoQuang33(J); if (id === 22 && !ghost) sang22(J); if (id === 11 && !ghost) sang11(J); if (id === 16 && !ghost) haoQuang16(J); if (id === 29 && !ghost) haoQuang29(J);
  return { root, J };
}
// dáng đứng và động tác ra chiêu. a: 0..1 cường độ đòn, side: tay đang đánh
const PUNCH = new Set([14]), AIM = new Set([3, 17, 23, 25, 30]);
export function pose(J, id, t, a, side) {
  const s = Math.sin(t * 2.2 + id); J.body.position.y = s * .025; J.body.rotation.set(-a * .08, 0, 0); J.head.rotation.set(s * .03, Math.sin(t * .7 + id) * .12 * (1 - a), 0);
  let l = -s * .05, r = s * .05; if (PUNCH.has(id)) { l = side < 0 ? -a * 1.7 : -.35; r = side > 0 ? -a * 1.7 : -.35; J.body.rotation.y = -side * a * .35; } else if (id === 4) { l = -s * .04; r = s * .04; } else if (AIM.has(id)) { r = -.25 - a * 1.35; l -= a * .3; } else if (id === 24) { l = -a * 1.5; r = -a * 1.1; } else if (id === 5 || id === 10 || id === 32) { r = -a * 1.2; l = -a * 2.2; } else { l -= a * 2.3; r -= a * .9; }
  if (id === 15) l = -.5 - a * .4; if (id === 34) { l = .06 + s * .03 - a * .5; r = -.95 - s * .04 - a * 1.1; J.halo.rotation.z = Math.sin(t * .5) * .12; J.rocks.position.y = Math.sin(t * 1.3) * .07 + a * .25; J.rocks.rotation.y = Math.sin(t * .6) * .07; bay34(J, t, a); J.cape.rotation.set(.06 + Math.sin(t * 1.4) * .04 + a * .12, 0, Math.sin(t * 1.1) * .03); } if (id === 2) { r = -1.0 - s * .04 - a * .3; l = .12 + s * .04 - a * 2.3; dang2(J, t, a); } if (id === 21) { r = -.35 - a * 1.5; l = .1 - a * 1.2; } if (id === 13) { r = -.7 - a * .8; l = -.1 - a * 2.2; }
  if (id === 1) { J.body.position.y = 1.05 + Math.sin(t * 1.6) * .14; J.body.rotation.x = .05 + a * .1; l = -.62; r = -1.12; J.gust.rotation.y = -t * 4; J.coil.rotation.set(Math.sin(t * 1.2) * .025, Math.sin(t * .9) * .07 + a * .5, Math.sin(t * 1.5) * .025); J.coil.position.y = Math.sin(t * 1.8) * .03; J.ll.rotation.x = .16 + Math.sin(t * 1.1) * .08; J.rl.rotation.x = .42 - Math.sin(t * 1.1) * .08; }
  J.la.rotation.set(l, 0, -.05 - a * .12); J.ra.rotation.set(r, 0, .05 + a * .12); if (id === 13) treo13(J); if (id === 16) { dang16(J, t, a); dan16(J, t, a); } if (id === 29) { dang29(J, t, a); song29(J, t, a); } if (id === 1) dang1(J, side); if (id === 4) dang4(J); if (id === 9) dang9(J, t); if (id === 11) dang11(J, t, a, side); if (id === 22) dang22(J, t, a); if (id === 33) dang33(J, t, a, side); if (id === 28) { const z = Math.floor(t * 9), w = (t * .55) % 1, fl = w < .3 ? w / .3 : 0; J.la.rotation.set(-1.0 - s * .03 - a * .2, 0, -.2); J.ra.rotation.set(-.35 - s * .04 - a * 2.0, 0, .32 - a * .3); J.book.position.y = 1.72 + Math.sin(t * 2) * .05 + a * .22; J.book.rotation.set(.5 - a * .2, .18, Math.sin(t * 1.3) * .04); J.pl.rotation.z = -.2 - fl * 2.74; J.pr.rotation.z = .2 + Math.min(.3, a * .3); J.arc.rotation.y = z % 2 * Math.PI; J.arc.rotation.x = -.35; J.arc.scale.y = .8 + z * 7 % 5 * .1 + a * .8; J.spark.rotation.set(z * 1.3, z * 2.1, 0); J.cape.rotation.x = .04 + Math.sin(t * 1.5) * .04 + a * .15; } if (id === 24) { const g = Math.min(1, a * 1.6); J.la.rotation.set(-.22 + s * .03 - g * 1.3, 0, -.2 + g * .16); J.ra.rotation.set(-.05 - s * .04 - g * 1.25, 0, .1 - g * .75); J.bow.rotation.set(-J.la.rotation.x, .95 * (1 - g), .16 * (1 - g)); J.bow.position.y = -.92 + .24 * (1 - g); J.cape.rotation.x = .05 + Math.sin(t * 1.4) * .035 + g * .1; } if (id === 2) { J.ra.rotation.z = .6; J.la.rotation.z = -.32 + a * .5; J.sword.rotation.x = .72 - a * .5; } if (id === 34) { J.ra.rotation.z = .62; J.la.rotation.z = -.2 - a * .2; } if (id === 21) { J.ra.rotation.z = .42; J.la.rotation.z = -.5 - a * .5; J.spoon.rotation.set(-r + a * .9, 0, -.8); J.bl.rotation.set(Math.sin(t * 1.6) * .03, 0, Math.sin(t * 1.9) * .035 - a * .1); J.br.rotation.set(Math.sin(t * 1.6 + 1) * .03, 0, Math.sin(t * 1.9 + .8) * .035 + a * .1); } if (id === 1) { J.ra.rotation.z = -.5 + a * 1.9; J.la.rotation.z = .62 - a * 1.4; } if (id === 13) { J.la.rotation.z = -.55 - a * .4; J.ra.rotation.z = .28 + s * .03; }
}
