import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { easeOutExpo, intro, makeSpring, pointer, scroll, smooth, springStep } from '../../lib/motion';

/** Egg-shaped helmet profile, revolved around Y. Narrower at the chin, fuller at the crown. */
function helmetGeometry(segments: number) {
  const A = 0.74;
  const H = 1.08;
  const c = 0.2;
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= segments; i++) {
    const th = (i / segments) * Math.PI;
    const r = A * Math.sin(th) * (1 - c * Math.cos(th));
    pts.push(new THREE.Vector2(Math.max(r, 0.0001), -H * Math.cos(th)));
  }
  return new THREE.LatheGeometry(pts, segments * 2);
}

interface AndroidProps {
  quality: 'high' | 'low';
  still: boolean;
}

export default function Android({ quality, still }: AndroidProps) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const { size } = useThree();

  const seg = quality === 'high' ? 96 : 56;
  const headGeo = useMemo(() => helmetGeometry(seg), [seg]);
  useEffect(() => () => headGeo.dispose(), [headGeo]);

  const mats = useMemo(() => {
    const gloss = new THREE.MeshPhysicalMaterial({
      color: 0x16171b,
      metalness: 1,
      roughness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.35,
    });
    const body = new THREE.MeshPhysicalMaterial({
      color: 0x0a0b0d,
      metalness: 0.55,
      roughness: 0.5,
      clearcoat: 0.35,
      clearcoatRoughness: 0.45,
      envMapIntensity: 0.8,
    });
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a2c32, metalness: 1, roughness: 0.28, envMapIntensity: 1.2 });
    const led = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5b8cff).multiplyScalar(2.5) });
    return { gloss, body, metal, led };
  }, []);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  const sx = useRef(makeSpring());
  const sy = useRef(makeSpring());
  const clock = useRef({ started: false, t0: 0 });

  useFrame((state, delta) => {
    const g = root.current;
    const h = head.current;
    const b = torso.current;
    if (!g || !h || !b) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Entry: rises out of the dark with a springy ease once the loader lifts.
    if (!clock.current.started && (intro.ready || still)) {
      clock.current.started = true;
      clock.current.t0 = t;
    }
    const entry = still ? 1 : clock.current.started ? easeOutExpo(Math.min(1, (t - clock.current.t0) / 1.9)) : 0;

    // Where the head should look: the pointer, or a slow idle sweep when the user is still.
    const idle = performance.now() - pointer.last > 2600;
    const tx = still ? 0 : idle ? Math.sin(t * 0.45) * 0.38 : smooth.x;
    const ty = still ? 0 : idle ? Math.sin(t * 0.32) * 0.16 : smooth.y;
    const yaw = springStep(sx.current, tx * 0.62, dt, 90, 11);
    const pitch = springStep(sy.current, ty * 0.3, dt, 90, 11);

    const p = scroll.hero;
    const fit = Math.min(1, (size.width / size.height) * 1.1);
    const portrait = size.width / size.height < 0.8;
    const s = 0.86 * (portrait ? 1.28 : 1) * (0.5 + 0.5 * fit) * (0.9 + 0.1 * entry) * (1 - p * 0.12);

    h.rotation.y = yaw;
    h.rotation.x = pitch;
    h.rotation.z = -yaw * 0.06;
    b.rotation.y = yaw * 0.28 + p * 0.5;

    const breath = still ? 0 : Math.sin(t * 1.25) * 0.025;
    g.position.set(smooth.x * 0.12, (portrait ? -0.05 : -0.62) - (1 - entry) * 3.4 - p * 1.5 + breath, 0);
    g.scale.setScalar(s);

    // Small perspective drift for parallax depth.
    state.camera.position.x = smooth.x * 0.35;
    state.camera.position.y = -smooth.y * 0.18;
    state.camera.lookAt(0, -0.35, 0);
  });

  const shadows = quality === 'high';

  return (
    <group ref={root}>
      <group ref={head} position={[0, 0.05, 0]}>
        <mesh geometry={headGeo} material={mats.gloss} scale={[1, 1, 0.92]} castShadow={shadows} />
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.77, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh material={mats.metal} castShadow={shadows}>
              <cylinderGeometry args={[0.3, 0.3, 0.2, 48]} />
            </mesh>
            <mesh position={[0, side * 0.115, 0]} material={mats.gloss}>
              <cylinderGeometry args={[0.23, 0.23, 0.04, 48]} />
            </mesh>
            <mesh position={[0, side * 0.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.metal}>
              <torusGeometry args={[0.285, 0.014, 12, 64]} />
            </mesh>
            <mesh position={[0.17 * 0, side * 0.138, 0.12]} material={mats.led}>
              <sphereGeometry args={[0.016, 12, 12]} />
            </mesh>
          </group>
        ))}
      </group>

      <group ref={torso}>
        <mesh position={[0, -1.5, 0]} material={mats.body} castShadow={shadows} receiveShadow={shadows}>
          <cylinderGeometry args={[0.27, 0.42, 0.9, 40]} />
        </mesh>
        <mesh position={[0, -1.78, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.metal}>
          <torusGeometry args={[0.4, 0.03, 12, 64]} />
        </mesh>
        <mesh position={[0, -2.45, -0.05]} scale={[2.05, 0.95, 0.95]} material={mats.body} castShadow={shadows} receiveShadow={shadows}>
          <sphereGeometry args={[1, seg, seg / 2]} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 1.62, -2.4, -0.05]} scale={[0.72, 0.72, 0.72]} material={mats.body} receiveShadow={shadows}>
            <sphereGeometry args={[1, seg / 2, seg / 2]} />
          </mesh>
        ))}
        <mesh position={[0, -3.5, -0.1]} scale={[1.7, 1.6, 0.9]} material={mats.body} receiveShadow={shadows}>
          <sphereGeometry args={[1, seg / 2, seg / 2]} />
        </mesh>
      </group>
    </group>
  );
}
