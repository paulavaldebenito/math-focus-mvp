import { useEffect, useRef } from "react";
import { fractionText } from "../lib/fractionText.js";
import type { Lang } from "../lib/i18n.js";
import * as THREE from "three";
import {
  LAYER_HEIGHT,
  WHOLE_SIZE,
  fractionLabel,
  layersFor,
  restingPosition,
  sectorAngle,
  slabWidth,
  snapsOntoWhole,
  type FractionPiece,
  type WholeShape,
} from "../lib/fractions3d.js";

/**
 * Escena 3D del material concreto de fracciones (specs/026). Se carga aparte (React.lazy) para que
 * three.js no pese en el resto de la app. Arrastrar una pieza la mueve por el piso; soltarla sobre
 * el entero la pone encima (en su propia capa). Arrastrar fuera de las piezas gira la escena.
 * El estado (qué piezas están puestas) vive en Fractions3D; esta escena solo lo dibuja y avisa.
 */
interface Props {
  shape: WholeShape;
  pieces: FractionPiece[];
  placedOrder: number[];
  /** Cada vez que cambia, la escena gira 45° (botón «Girar»). */
  spin: number;
  onPlace: (piece: number, onWhole: boolean) => void;
  lang?: Lang;
}

const COLORS = ["#2BA6A4", "#F08068", "#134A63", "#F2B33D"];
const PIECE_H = LAYER_HEIGHT * 0.9;

function pieceGeometry(shape: WholeShape, p: FractionPiece): THREE.BufferGeometry {
  if (shape === "cubo") {
    const w = slabWidth(p);
    const g = new THREE.BoxGeometry(w, PIECE_H, 2 * WHOLE_SIZE);
    // El borde izquierdo de la tajada coincide con el del cubo: todas parten del mismo lado.
    g.translate(w / 2 - WHOLE_SIZE, PIECE_H / 2, 0);
    return g;
  }
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.absarc(0, 0, WHOLE_SIZE, 0, sectorAngle(p), false);
  s.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: PIECE_H, bevelEnabled: false, curveSegments: 48 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function wholeGroup(shape: WholeShape, layers: number): THREE.Group {
  const h = LAYER_HEIGHT * Math.max(layers, 2);
  const geo = shape === "cubo" ? new THREE.BoxGeometry(2 * WHOLE_SIZE, h, 2 * WHOLE_SIZE) : new THREE.CylinderGeometry(WHOLE_SIZE, WHOLE_SIZE, h, 64);
  geo.translate(0, h / 2, 0);
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#DCEBFB", transparent: true, opacity: 0.35, depthWrite: false })));
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: "#134A63" })));
  return group;
}

export default function Fractions3DScene({ shape, pieces, placedOrder, spin, onPlace, lang = "es" }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // Lo que la escena necesita leer en cada cuadro sin recrearse.
  const live = useRef({ placedOrder, onPlace, spin });
  live.current.placedOrder = placedOrder;
  live.current.onPlace = onPlace;

  const spinTarget = useRef(0);
  useEffect(() => {
    if (spin !== live.current.spin) spinTarget.current += Math.PI / 4;
    live.current.spin = spin;
  }, [spin]);

  useEffect(() => {
    const host = hostRef.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.prepend(renderer.domElement);
    renderer.domElement.className = "f3d-canvas";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 4 / 3, 0.1, 100);
    camera.position.set(0, 3.7, 5.6);
    camera.lookAt(0, 0.2, 0);
    scene.add(new THREE.HemisphereLight("#ffffff", "#c9c2b4", 2.2));
    const sun = new THREE.DirectionalLight("#ffffff", 1.6);
    sun.position.set(3, 6, 4);
    scene.add(sun);

    const world = new THREE.Group();
    world.rotation.y = 0;
    scene.add(world);
    const whole = wholeGroup(shape, pieces.length);
    world.add(whole);

    const meshes = pieces.map((p, i) => {
      const mesh = new THREE.Mesh(pieceGeometry(shape, p), new THREE.MeshStandardMaterial({ color: COLORS[i % COLORS.length], roughness: 0.55 }));
      const rest = restingPosition(i, pieces.length);
      mesh.position.set(rest.x, 0, rest.z);
      mesh.userData.index = i;
      world.add(mesh);
      return mesh;
    });

    const resize = () => {
      const w = host.clientWidth;
      const h = Math.round(w * 0.75);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Arrastre: una pieza se mueve por el piso; fuera de las piezas, se gira la escena.
    const ray = new THREE.Raycaster();
    const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const pointer = new THREE.Vector2();
    let dragging: THREE.Mesh | null = null;
    let rotating: { x: number; yaw: number } | null = null;
    const toPointer = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(pointer, camera);
    };
    const floorPoint = () => {
      const hit = new THREE.Vector3();
      if (!ray.ray.intersectPlane(floor, hit)) return null;
      return world.worldToLocal(hit);
    };
    const down = (e: PointerEvent) => {
      toPointer(e);
      const hit = ray.intersectObjects(meshes, false)[0];
      renderer.domElement.setPointerCapture(e.pointerId);
      if (hit) {
        dragging = hit.object as THREE.Mesh;
      } else {
        rotating = { x: e.clientX, yaw: world.rotation.y };
      }
    };
    const move = (e: PointerEvent) => {
      if (dragging) {
        toPointer(e);
        const p = floorPoint();
        if (p) dragging.position.set(p.x, LAYER_HEIGHT * 1.5, p.z);
      } else if (rotating) {
        world.rotation.y = rotating.yaw + (e.clientX - rotating.x) * 0.012;
        spinTarget.current = 0;
      }
    };
    const up = () => {
      if (dragging) {
        const i = dragging.userData.index as number;
        live.current.onPlace(i, snapsOntoWhole(dragging.position.x, dragging.position.z));
      }
      dragging = null;
      rotating = null;
    };
    const canvas = renderer.domElement;
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    // Cada cuadro: las piezas se deslizan a su lugar y las etiquetas siguen a su pieza.
    const v = new THREE.Vector3();
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (spinTarget.current) {
        const step = spinTarget.current * 0.12;
        world.rotation.y += step;
        spinTarget.current -= step;
        if (Math.abs(spinTarget.current) < 0.001) spinTarget.current = 0;
      }
      const layers = layersFor(live.current.placedOrder, meshes.length);
      meshes.forEach((mesh, i) => {
        if (mesh !== dragging) {
          const layer = layers[i];
          const rest = restingPosition(i, meshes.length);
          const target = layer === null ? new THREE.Vector3(rest.x, 0, rest.z) : new THREE.Vector3(0, layer * LAYER_HEIGHT, 0);
          mesh.position.lerp(target, 0.18);
        }
        const label = labelRefs.current[i];
        if (label) {
          mesh.updateWorldMatrix(true, false);
          // Etiqueta sobre el centro de la pieza (el medio del sector, o de la tajada), un poco más
          // adelante o atrás según la pieza para que dos piezas apiladas no se tapen.
          const mid = sectorAngle(pieces[i]!) / 2;
          const anchor =
            shape === "cubo"
              ? [slabWidth(pieces[i]!) / 2 - WHOLE_SIZE, 1.15 - i * 2.3]
              : [Math.cos(mid) * 1.15, -Math.sin(mid) * 1.15];
          v.set(anchor[0]!, PIECE_H + 0.12 + i * 0.55, anchor[1]!).applyMatrix4(mesh.matrixWorld).project(camera);
          label.style.left = `${((v.x + 1) / 2) * 100}%`;
          label.style.top = `${((1 - v.y) / 2) * 100}%`;
        }
      });
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (m.material as THREE.Material | undefined)?.dispose?.();
      });
      renderer.dispose();
      canvas.remove();
    };
  }, [shape, pieces]);

  return (
    <div ref={hostRef} className="f3d-stage">
      {pieces.map((p, i) => (
        <span key={i} ref={(el) => void (labelRefs.current[i] = el)} className="f3d-label" style={{ background: COLORS[i % COLORS.length] }} aria-hidden="true">
          {fractionText(fractionLabel(p), lang)}
        </span>
      ))}
    </div>
  );
}
