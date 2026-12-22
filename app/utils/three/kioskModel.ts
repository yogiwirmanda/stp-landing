// @ts-nocheck
// Bank sampah kiosk and scale, built in code (no model file to download).
// Units are metres, Y is up, the front faces +Z. Change the sizes in S below.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export interface KioskModel { group: THREE.Group; repaint: () => void; dispose: () => void }

export function createKioskModel(): KioskModel {
  /* ---------- Sizes in metres. Change these to match the real machine. ---------- */
  const S = {
    caseW: 0.48, caseBack: -0.34, baseW: 0.57, baseFront: 0.40, baseBack: -0.37,
    baseY0: 0.055, baseY1: 0.225, lowerTop: 0.965, bandTop: 1.125, top: 1.575,
    bandZ: -0.05, topZ: -0.11, recess: 0.075
  };

  /* ---------- Materials ---------- */
  const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
  const M = {
    green: std(0x1f9a4c, 0.38, 0.1), greenDark: std(0x14733a, 0.5, 0.1), side: std(0x8fb52c, 0.5),
    inner: std(0x34383a, 0.8), black: std(0x0b0d0e, 0.45, 0.2), rubber: std(0x17191a, 0.9), metal: std(0xc3cbce, 0.3, 0.85)
  };
  const shadowed = m => { m.castShadow = m.receiveShadow = true; return m; };
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = unit) => { const m = shadowed(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); parent.add(m); return m; };
  const unit = new THREE.Group();

  /* ---------- Printed artwork, drawn on canvases ---------- */
  const PX = 2000; // pixels per metre
  const art = [];
  function artTexture(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const paint = () => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; };
    paint(); art.push(paint); return t;
  }
  function vgrad(g, w, h, stops) { const l = g.createLinearGradient(0, 0, 0, h); stops.forEach(([p, c]) => l.addColorStop(p, c)); g.fillStyle = l; g.fillRect(0, 0, w, h); }
  function blob(g, color, pts) { g.fillStyle = color; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 6) g.bezierCurveTo(...pts.slice(i, i + 6)); g.closePath(); g.fill(); }
  function ell(g, color, x, y, rx, ry, rot = 0) { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); }
  function rr(g, color, x, y, w, h, r) { g.fillStyle = color; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
  function leaf(g, x, y, len, rot, color) {
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = color;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * .32, -len * .5, 0, -len); g.quadraticCurveTo(-len * .32, -len * .5, 0, 0); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -6); g.lineTo(0, -len * .85); g.stroke(); g.restore();
  }
  function plant(g, x, y, s) { [[-1.05, .7, '#2c7d45'], [-.6, .95, '#5da83f'], [-.15, 1.1, '#1f6b3b'], [.3, 1, '#7dbb45'], [.75, .85, '#2f8a4b'], [1.15, .6, '#5da83f']].forEach(([r, l, c]) => leaf(g, x, y, s * l, r, c)); }
  function person(g, x, y, s, o) { // (x, y) is the centre of the bottom edge
    g.save(); g.translate(x, y); g.scale(s, s);
    const skin = '#f2b48f';
    if (o.long) { ell(g, '#33241f', 0, -232, 62, 66); ell(g, '#33241f', -44, -190, 26, 44); ell(g, '#33241f', 44, -190, 26, 44); }
    rr(g, skin, -16, -190, 32, 50, 10);
    rr(g, o.shirt, -84, -160, 168, 175, 52);
    ell(g, skin, 0, -222, 40, 46);
    if (o.long) { g.fillStyle = '#33241f'; g.beginPath(); g.arc(0, -236, 44, Math.PI, 0); g.quadraticCurveTo(12, -262, -44, -236); g.fill(); }
    else { g.fillStyle = '#231c1b'; g.beginPath(); g.arc(0, -238, 43, Math.PI * .95, Math.PI * .05); g.quadraticCurveTo(0, -262, -42, -232); g.fill(); }
    ell(g, '#3a2620', -14, -222, 4, 5); ell(g, '#3a2620', 14, -222, 4, 5);
    g.strokeStyle = '#a8523f'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(0, -210, 12, .3, Math.PI - .3); g.stroke();
    rr(g, o.box, -58, -92, 116, 84, 10); rr(g, 'rgba(255,255,255,.35)', -58, -92, 116, 16, 8);
    rr(g, '#e9f3ee', -34, -118, 20, 34, 6); rr(g, '#7fc4e0', -4, -122, 18, 38, 6); rr(g, '#e9f3ee', 22, -114, 18, 30, 6);
    g.strokeStyle = skin; g.lineWidth = 24; g.beginPath(); g.moveTo(-74, -78); g.quadraticCurveTo(-66, -34, -30, -36); g.moveTo(74, -78); g.quadraticCurveTo(66, -34, 30, -36); g.stroke();
    g.restore();
  }
  const F = (w, s) => `${w} ${s}px "Sora", sans-serif`;

  const slant = (a, b) => Math.hypot(a, b);
  const headL = slant(S.top - S.bandTop, S.topZ - S.bandZ), bandL = slant(S.bandTop - S.lowerTop, S.bandZ), lowerL = S.lowerTop - S.baseY1;
  const win = {x0: -0.165, x1: 0.169, y0: headL * 0.12, y1: headL * 0.745};

  const headTex = artTexture(Math.round(S.caseW * PX), Math.round(headL * PX), (g, w, h) => {
    vgrad(g, w, h, [[0, '#f3dfa4'], [.35, '#e3cf6d'], [.7, '#a9c13a'], [1, '#5ea43c']]);
    blob(g, '#3f9a4b', [0, h, 0, h * .84, w * .3, h * .86, w * .5, h * .91, w * .7, h * .96, w, h * .88, w, h * .86, w, h, w, h, w, h]);
    g.textAlign = 'left'; g.fillStyle = '#4b5a2a'; g.font = '500 24px "DM Sans", sans-serif'; g.fillText('Bank Sampah', w * .16, 74);
    g.fillStyle = '#2f7a3c'; g.font = F(800, 62); g.fillText('GRAHA SEMBRANI', w * .16, 142, w * .68);
    plant(g, 72, h * .93, 150);
    person(g, w - 78, h * .94, .95, {long: true, shirt: '#e4572e', box: '#f0913e'});
  });
  const bandTex = artTexture(Math.round(S.caseW * PX), Math.round(bandL * PX), (g, w, h) => {
    vgrad(g, w, h, [[0, '#2f9150'], [1, '#257a45']]);
    blob(g, '#4fae5b', [w * .45, 0, w * .6, h * .6, w * .85, h * .5, w, h * .62, w, 0, w, 0, w, 0]);
    blob(g, '#1c6a3a', [0, h, 0, h * .7, w * .4, h * .9, w, h * .8, w, h, w, h, w, h]);
    plant(g, 90, h, 190); plant(g, 270, h + 10, 230);
    person(g, w * .57, h + 14, .98, {shirt: '#e8703a', box: '#d9a066'});
    for (let i = 0; i < 6; i++) ell(g, '#e23b36', w * .79 + 36 * Math.cos(i * 1.047), h * .7 + 36 * Math.sin(i * 1.047), 27, 27);
    ell(g, '#f7c948', w * .79, h * .7, 20, 20);
  });
  const lowerTex = artTexture(Math.round(S.caseW * PX), Math.round(lowerL * PX), (g, w, h) => {
    vgrad(g, w, h, [[0, '#e6d27a'], [.3, '#ecdf9e'], [.5, '#d2cd59'], [.62, '#9dbb2f'], [.8, '#58a144'], [1, '#2f8a4b']]);
    blob(g, 'rgba(60,150,72,.75)', [0, h * .8, w * .3, h * .7, w * .6, h * .84, w, h * .72, w, h, w, h, w, h, w * .5, h, 0, h, 0, h]);
    blob(g, '#2f8a4b', [0, h * .92, w * .35, h * .84, w * .65, h * .95, w, h * .87, w, h, w, h, w, h, w * .5, h, 0, h, 0, h]);
    // badge: ring split red and charcoal, joining at the bottom
    const cx = w * .49, cy = h * .275, R = 232;
    ell(g, '#fbf7e6', cx, cy, R, R);
    const crescent = (sgn, col) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, R + 14, -Math.PI / 2, Math.PI / 2, sgn < 0); g.lineTo(cx, cy + R + 58);
      g.bezierCurveTo(cx + sgn * R * .5, cy + R * .98, cx + sgn * R * .86, cy + R * .6, cx + sgn * R * .97, cy); g.arc(cx, cy, R * .985, sgn > 0 ? 0 : Math.PI, -Math.PI / 2, sgn > 0); g.closePath(); g.fill(); };
    crescent(-1, '#d1232f'); crescent(1, '#37383c');
    ell(g, '#d1232f', cx, cy + R + 26, 62, 30);
    g.textAlign = 'center'; g.fillStyle = '#2b2d2f'; g.font = F(800, 68); g.fillText('GRAHA', cx, cy - 96); g.font = F(800, 58); g.fillText('SEMBRANI', cx, cy - 34, 350);
    g.fillStyle = '#2f9a4d'; g.beginPath(); g.moveTo(cx - 150, cy + 4); g.lineTo(cx - 96, cy + 4); g.lineTo(cx - 74, cy + 40); g.lineTo(cx - 60, cy); g.lineTo(cx + 60, cy); g.lineTo(cx + 74, cy + 40); g.lineTo(cx + 96, cy + 4); g.lineTo(cx + 150, cy + 4); g.lineTo(cx + 112, cy + 88); g.lineTo(cx - 112, cy + 88); g.fill();
    rr(g, '#fbf7e6', cx - 40, cy + 16, 80, 24, 6); rr(g, '#14623a', cx - 102, cy + 78, 204, 84, 16);
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'butt'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx, cy + 120, 24, i * 2.094, i * 2.094 + 1.5); g.stroke(); }
    person(g, w * .165, h + 6, 1.42, {long: true, shirt: '#f2a03d', box: '#e4572e'});
    person(g, w * .83, h + 6, 1.5, {shirt: '#dd4b3a', box: '#f0913e'});
  });
  const screenTex = artTexture(1000, 860, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = F(700, 44); g.fillText('Bank Sampah', 60, 96);
    g.textAlign = 'right'; g.fillStyle = '#7ee2a8'; g.font = '500 32px "DM Sans", sans-serif'; g.fillText('Timbangan siap', w - 60, 94);
    g.textAlign = 'center'; g.fillStyle = '#4dff9d'; g.font = F(700, 190); g.fillText('0.00', w / 2 - 50, 350);
    g.font = F(600, 64); g.fillText('kg', w / 2 + 250, 350);
    [['Setor Sampah', '#25c26a', '#00210f'], ['Cek Saldo', '#1c2320', '#fff'], ['Riwayat', '#1c2320', '#fff']].forEach(([t, bg, fg], i) => {
      const y = i ? 610 : 450, x = i === 2 ? w / 2 + 12 : 60, bw = i ? w / 2 - 72 : w - 120;
      rr(g, bg, x, y, bw, i ? 120 : 136, 24); g.fillStyle = fg; g.font = F(700, i ? 40 : 52); g.fillText(t, x + bw / 2, y + (i ? 75 : 87)); });
    g.fillStyle = '#9fb3a8'; g.font = '400 30px "DM Sans", sans-serif'; g.fillText('Letakkan sampah di atas timbangan', w / 2, 806);
  });

  /* ---------- Casing ---------- */
  const printed = tex => new THREE.MeshPhysicalMaterial({map: tex, roughness: 0.6});
  // side profile: x is depth, y is height; the head stops short to leave room for the recess
  const p = new THREE.Shape();
  [[S.caseBack, S.baseY1], [-0.002, S.baseY1], [-0.002, S.lowerTop], [S.bandZ - 0.002, S.bandTop], [S.bandZ - S.recess, S.bandTop], [S.topZ - S.recess, S.top], [S.caseBack, S.top]].forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b));
  const caseGeo = new THREE.ExtrudeGeometry(p, {depth: S.caseW, bevelEnabled: false});
  caseGeo.translate(0, 0, -S.caseW / 2); caseGeo.rotateY(-Math.PI / 2);
  add(caseGeo, M.side);
  const panel = (h, tex, y, z, tilt) => { const holder = new THREE.Group(); holder.position.set(0, y, z); holder.rotation.x = -tilt; unit.add(holder); if (tex) add(new THREE.PlaneGeometry(S.caseW, h), printed(tex), 0, h / 2, 0.0005, holder); return holder; };
  panel(lowerL, lowerTex, S.baseY1, 0, 0);
  panel(bandL, bandTex, S.lowerTop, 0, Math.atan2(-S.bandZ, S.bandTop - S.lowerTop));

  // head: a frame with a real opening, and the display set back inside it
  const head = panel(headL, null, S.bandTop, S.bandZ, Math.atan2(S.bandZ - S.topZ, S.top - S.bandTop));
  const hs = new THREE.Shape(); hs.moveTo(-S.caseW / 2, 0); hs.lineTo(S.caseW / 2, 0); hs.lineTo(S.caseW / 2, headL); hs.lineTo(-S.caseW / 2, headL); hs.closePath();
  const hole = new THREE.Path(); hole.moveTo(win.x0, win.y0); hole.lineTo(win.x0, win.y1); hole.lineTo(win.x1, win.y1); hole.lineTo(win.x1, win.y0); hole.closePath(); hs.holes.push(hole);
  add(new THREE.ExtrudeGeometry(hs, {depth: S.recess, bevelEnabled: false}), M.side, 0, 0, -S.recess, head);
  const faceGeo = new THREE.ShapeGeometry(hs), uv = faceGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / S.caseW + 0.5, uv.getY(i) / headL);
  add(faceGeo, printed(headTex), 0, 0, 0.0005, head);
  const ww = win.x1 - win.x0, wh = win.y1 - win.y0, wx = (win.x0 + win.x1) / 2, wy = (win.y0 + win.y1) / 2, t = 0.004;
  for (const sx of [-1, 1]) add(new THREE.BoxGeometry(t, wh, S.recess - .002), M.inner, wx + sx * (ww - t) / 2, wy, -S.recess / 2 - .001, head);
  for (const sy of [-1, 1]) add(new THREE.BoxGeometry(ww, t, S.recess - .002), M.inner, wx, wy + sy * (wh - t) / 2, -S.recess / 2 - .001, head);
  const glass = new THREE.MeshPhysicalMaterial({color: 0x000000, roughness: 0.12, envMapIntensity: 0.12, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 1});
  add(new THREE.BoxGeometry(ww - .008, wh - .008, .012), M.black, wx, wy, -S.recess + .008, head);
  add(new THREE.PlaneGeometry(ww - .03, wh - .03), glass, wx, wy, -S.recess + .0146, head);

  /* ---------- Trolley scale: folded steel box on casters, opening at the front ---------- */
  const baseD = S.baseFront - S.baseBack, baseH = S.baseY1 - S.baseY0, baseY = (S.baseY0 + S.baseY1) / 2, midZ = (S.baseFront + S.baseBack) / 2, th = 0.006;
  add(new RoundedBoxGeometry(S.baseW, 0.016, baseD, 3, 0.005), M.green, 0, S.baseY1 - 0.008, midZ);
  for (const sx of [-1, 1]) add(new THREE.BoxGeometry(th, baseH - .01, baseD - .01), M.green, sx * (S.baseW - th) / 2, baseY - .005, midZ);
  add(new THREE.BoxGeometry(S.baseW, baseH - .01, th), M.green, 0, baseY - .005, S.baseBack + th);
  const fs = new THREE.Shape(), hw = S.baseW / 2, fh = baseH - .012;
  fs.moveTo(-hw, 0); fs.lineTo(-.105, 0); fs.lineTo(-.105, fh - .02); fs.lineTo(.03, fh - .02); fs.lineTo(.03, 0); fs.lineTo(hw, 0); fs.lineTo(hw, fh); fs.lineTo(-hw, fh); fs.closePath();
  add(new THREE.ExtrudeGeometry(fs, {depth: th, bevelEnabled: false}), M.green, 0, S.baseY0, S.baseFront - th - .002);
  add(new THREE.BoxGeometry(S.baseW - .02, .01, baseD - .02), M.greenDark, 0, S.baseY0 + .008, midZ);
  add(new THREE.BoxGeometry(.22, .11, .03), M.inner, -.0375, baseY, S.baseFront - .12);
  // weighing plate on the free area in front of the casing
  const plateD = S.baseFront - 0.05;
  add(new RoundedBoxGeometry(S.baseW - .05, .012, plateD, 3, .005), M.greenDark, 0, S.baseY1 + .006, .025 + plateD / 2);
  for (let i = 0; i < 7; i++) add(new RoundedBoxGeometry(S.baseW - .12, .003, .008, 2, .001), M.rubber, 0, S.baseY1 + .0125, .065 + i * .045);
  for (const x of [-.24, .1, .245]) { const b = add(new THREE.CylinderGeometry(.007, .007, .005, 18), M.metal, x, S.baseY1 - .035, S.baseFront); b.rotation.x = Math.PI / 2; }
  const knob = add(new THREE.CylinderGeometry(.017, .017, .035, 24), M.black, -S.baseW / 2 - .015, baseY + .01, S.baseFront - .07); knob.rotation.z = Math.PI / 2;
  for (const sx of [-1, 1]) for (const z of [S.baseBack + .08, S.baseFront - .08]) {
    const x = sx * (S.baseW / 2 - .07);
    add(new THREE.BoxGeometry(.05, .006, .05), M.metal, x, S.baseY0 + .001, z);
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(.004, .036, .026), M.metal, x + s * .015, .038, z);
    const wheel = add(new THREE.CylinderGeometry(.027, .027, .022, 28), M.rubber, x, .027, z); wheel.rotation.z = Math.PI / 2;
  }

  // soften the room reflections so the printed colours stay true
  unit.traverse(o => { if (o.isMesh && o.material !== glass) o.material.envMapIntensity = o.material === M.metal ? 1 : 0.55; });

  return {
    group: unit,
    // call once web fonts have loaded, so the printed text uses them
    repaint: () => art.forEach(paint => paint()),
    dispose: () => {
      const mats = new Set(Object.values(M))
      unit.traverse(o => { if (o.isMesh) { o.geometry.dispose(); mats.add(o.material) } })
      mats.forEach(m => { m.map?.dispose(); m.emissiveMap?.dispose(); m.dispose() })
    }
  }
}
