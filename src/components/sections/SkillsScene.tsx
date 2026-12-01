import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { skillGroups } from '../../data/portfolio';
import { smooth } from '../../lib/motion';

export interface GraphNode {
  id: string;
  label: string;
  group: number; // -1 for the root
  kind: 'root' | 'hub' | 'skill';
  pos: THREE.Vector3;
}

/** Deterministic layout: a root, four category hubs around it, and skills orbiting each hub. */
export function buildGraph() {
  const nodes: GraphNode[] = [{ id: 'root', label: 'Ashiq', group: -1, kind: 'root', pos: new THREE.Vector3(0, 0, 0) }];
  const edges: [number, number][] = [];
  skillGroups.forEach((g, gi) => {
    const ang = (gi / skillGroups.length) * Math.PI * 2 + Math.PI / 4;
    const hub = new THREE.Vector3(Math.cos(ang) * 2.7, (gi % 2 ? -0.7 : 0.7), Math.sin(ang) * 2.3);
    const hubIndex = nodes.length;
    nodes.push({ id: `hub-${g.id}`, label: g.label, group: gi, kind: 'hub', pos: hub });
    edges.push([0, hubIndex]);
    const out = hub.clone().normalize();
    g.items.forEach((item, si) => {
      const n = g.items.length;
      const phi = Math.acos(1 - (2 * (si + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (si + 0.5);
      const off = new THREE.Vector3(Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)).multiplyScalar(1.05);
      off.addScaledVector(out, 0.75);
      nodes.push({ id: `${g.id}-${item}`, label: item, group: gi, kind: 'skill', pos: hub.clone().add(off) });
      edges.push([hubIndex, nodes.length - 1]);
    });
  });
  return { nodes, edges };
}

interface GraphProps {
  active: number;
  labelRefs: MutableRefObject<(HTMLElement | null)[]>;
  still: boolean;
}

function Graph({ active, labelRefs, still }: GraphProps) {
  const { nodes, edges } = useMemo(buildGraph, []);
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const activeRef = useRef(active);
  activeRef.current = active;

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setFromPoints(edges.flatMap(([a, b]) => [nodes[a].pos, nodes[b].pos]));
    return g;
  }, [edges, nodes]);
  const lineMat = useMemo(() => new THREE.LineBasicMaterial({ color: 0xf4f4f1, transparent: true, opacity: 0.22 }), []);
  const nodeGeo = useMemo(() => new THREE.SphereGeometry(1, 24, 16), []);
  useEffect(() => () => { lineGeo.dispose(); lineMat.dispose(); nodeGeo.dispose(); }, [lineGeo, lineMat, nodeGeo]);

  // Per-node materials so highlight colours can ease independently.
  const mats = useMemo(() => nodes.map(() => new THREE.MeshStandardMaterial({ color: 0x2a2d35, metalness: 0.9, roughness: 0.3 })), [nodes]);
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats]);

  const tmp = useMemo(() => new THREE.Vector3(), []);
  const colA = useMemo(() => new THREE.Color(0xf4f4f1), []);
  const colB = useMemo(() => new THREE.Color(0x2a2d35), []);
  const colBlue = useMemo(() => new THREE.Color(0x5b8cff), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);
    // Keep the whole graph inside the stage whatever its shape.
    const aspect = state.size.width / state.size.height;
    state.camera.position.z = Math.min(20, Math.max(10.8, 12.8 / aspect));
    if (!still) {
      g.rotation.y += dt * 0.14;
      g.rotation.x += (smooth.y * 0.18 - g.rotation.x) * Math.min(1, dt * 3);
    }
    g.updateMatrixWorld();
    const cam = state.camera;
    const { width, height } = state.size;
    const act = activeRef.current;
    const compact = width < 520;

    nodes.forEach((n, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      const on = act < 0 || n.group === act || n.kind === 'root';
      const base = n.kind === 'root' ? 0.2 : n.kind === 'hub' ? 0.15 : 0.085;
      const target = on ? base * (act >= 0 && n.kind === 'hub' && n.group === act ? 1.35 : 1) : base * 0.7;
      mesh.scale.setScalar(mesh.scale.x + (target - mesh.scale.x) * Math.min(1, dt * 8));
      const m = mats[i];
      const goal = n.kind === 'root' ? colA : on ? (n.kind === 'hub' ? colBlue : colA) : colB;
      m.color.lerp(goal, Math.min(1, dt * 6));
      m.emissive.copy(m.color).multiplyScalar(on ? 0.35 : 0.02);

      const el = labelRefs.current[i];
      if (el) {
        mesh.getWorldPosition(tmp);
        const depth = cam.position.distanceTo(tmp);
        tmp.project(cam);
        const x = (tmp.x * 0.5 + 0.5) * width;
        const y = (-tmp.y * 0.5 + 0.5) * height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        const near = Math.min(1, Math.max(0.25, 1.15 - (depth - 6) / 7));
        const hidden = compact && n.kind === 'skill' && act < 0;
        el.style.opacity = hidden ? '0' : String((on ? 1 : 0.28) * near);
      }
    });
    lineMat.opacity += ((act < 0 ? 0.22 : 0.12) - lineMat.opacity) * Math.min(1, dt * 5);
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeo} material={lineMat} />
      {nodes.map((n, i) => (
        <mesh key={n.id} ref={(el) => { meshes.current[i] = el; }} position={n.pos} geometry={nodeGeo} material={mats[i]} scale={0.001} />
      ))}
    </group>
  );
}

interface SkillsSceneProps {
  active: number;
  onSelect: (group: number) => void;
  visible: boolean;
  still: boolean;
}

export default function SkillsScene({ active, onSelect, visible, still }: SkillsSceneProps) {
  const { nodes } = useMemo(buildGraph, []);
  const labelRefs = useRef<(HTMLElement | null)[]>([]);

  return (
    <div className="skills-canvas">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 9.6], fov: 38 }}
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true }}
        style={{ pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 6]} intensity={60} />
        <pointLight position={[-5, -2, -3]} intensity={30} color="#5b8cff" />
        <Graph active={active} labelRefs={labelRefs} still={still} />
      </Canvas>
      <div className="skills-labels" aria-hidden="true">
        {nodes.map((n, i) =>
          n.kind === 'hub' ? (
            <button key={n.id} type="button" tabIndex={-1} ref={(el) => { labelRefs.current[i] = el; }} className="sk-label is-hub" onClick={() => onSelect(n.group)}>
              {n.label}
            </button>
          ) : (
            <span key={n.id} ref={(el) => { labelRefs.current[i] = el; }} className={`sk-label ${n.kind === 'root' ? 'is-root' : ''}`}>
              {n.label}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
