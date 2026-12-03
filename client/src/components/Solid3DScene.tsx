import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { SolidKind } from '../lib/solids3d.js';

const BASE = '#A3D9C0';
const TOUCHED = ['#F2B33D', '#F08068', '#2BA6A4', '#9C8AE0', '#6FB7E8', '#F5A3C7'];
const LINE = '#2F3A40';

interface Props { kind: SolidKind; touched: number[]; open: boolean; onTouch: (face: number) => void }

/** Escena three.js: arrastrar gira la figura; un toque corto sobre una cara la pinta. */
export default function Solid3DScene({ kind, touched, open, onTouch }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const live = useRef({ touched, onTouch, open });
  live.current = { touched, onTouch, open };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.className = 'solid3d-canvas';
    host.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    // Cámara sin perspectiva: las dos bases del cilindro se ven del mismo tamaño (no parece un vaso).
    const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 50);
    camera.position.set(0, 0.6, 6);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight('#ffffff', '#d8cfbf', 2.4));
    const sun = new THREE.DirectionalLight('#ffffff', 1.4);
    sun.position.set(3, 5, 4);
    scene.add(sun);

    const solid = new THREE.Group();
    solid.rotation.set(0.45, -0.6, 0);
    scene.add(solid);
    const faceCount = kind === 'cubo' ? 6 : 3;
    const mats = Array.from({ length: faceCount }, () => new THREE.MeshStandardMaterial({ color: BASE, roughness: 0.75 }));
    const geo = kind === 'cubo' ? new THREE.BoxGeometry(2, 2, 2) : new THREE.CylinderGeometry(1.1, 1.1, 2.2, 48);
    const mesh = new THREE.Mesh(geo, mats);
    solid.add(mesh);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: LINE }));
    solid.add(edges);
    if (kind === 'cilindro') {
      // Borde de atrás de la base, punteado como en un cuaderno: la base se ve como un círculo completo.
      const rim = new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: 97 }, (_, i) => { const a = (i / 96) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * 1.1, -1.1, Math.sin(a) * 1.1); }),
      );
      const hidden = new THREE.Line(rim, new THREE.LineDashedMaterial({ color: LINE, dashSize: 0.12, gapSize: 0.1, depthTest: false, transparent: true, opacity: 0.55 }));
      hidden.computeLineDistances();
      hidden.renderOrder = 2;
      solid.add(hidden);
    }

    const resize = () => {
      const w = host.clientWidth;
      const h = Math.min(320, Math.round(w * 0.8));
      renderer.setSize(w, h);
      const half = 2.1;
      const aspect = w / Math.max(1, h);
      camera.left = -half * aspect; camera.right = half * aspect; camera.top = half; camera.bottom = -half;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let drag: { x: number; y: number; rx: number; ry: number; moved: boolean; slop: number } | null = null;
    const canvas = renderer.domElement;
    const down = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, rx: solid.rotation.x, ry: solid.rotation.y, moved: false, slop: e.pointerType === 'mouse' ? 6 : 14 };
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > drag.slop) drag.moved = true;
      if (!drag.moved) return; // a finger's small wobble stays a tap, not a turn
      solid.rotation.y = drag.ry + dx * 0.012;
      solid.rotation.x = Math.max(-1.3, Math.min(1.3, drag.rx + dy * 0.012));
    };
    const up = (e: PointerEvent) => {
      if (drag && !drag.moved) {
        const r = canvas.getBoundingClientRect();
        pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(pointer, camera);
        const hit = ray.intersectObject(mesh, false)[0];
        const face = hit?.face?.materialIndex;
        if (face !== undefined) live.current.onTouch(face);
      }
      drag = null;
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', () => (drag = null));

    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!drag && !live.current.open) solid.rotation.y += 0.003;
      mats.forEach((m, i) => {
        const order = live.current.touched.indexOf(i);
        m.color.set(order === -1 ? BASE : TOUCHED[order % TOUCHED.length]!);
      });
      renderer.render(scene, camera);
    };
    tick();
    host.dataset.sceneReady = 'true';
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      geo.dispose();
      mats.forEach((m) => m.dispose());
      edges.geometry.dispose();
      (edges.material as THREE.Material).dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [kind]);

  return <div ref={hostRef} className="solid3d-stage" />;
}
