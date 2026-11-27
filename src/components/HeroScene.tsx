import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, [query]);

  return matches;
}

function AndroidBust({ mobile, reducedMotion }: { mobile: boolean; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const cursorLight = useRef<THREE.PointLight>(null);
  const { pointer } = useThree();

  useFrame(({ clock }, delta) => {
    const model = group.current;
    if (!model) return;

    const time = reducedMotion ? 0 : clock.elapsedTime;
    const scrollProgress = THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1);
    const targetX = -pointer.y * 0.18 + Math.sin(time * 0.32) * 0.018;
    const targetY = pointer.x * 0.28 + Math.sin(time * 0.2) * 0.025 - scrollProgress * 0.08;
    model.rotation.x = THREE.MathUtils.damp(model.rotation.x, targetX, 2.2, delta);
    model.rotation.y = THREE.MathUtils.damp(model.rotation.y, targetY, 2.2, delta);
    model.position.y = (reducedMotion ? 0 : Math.sin(time * 0.48) * 0.025) - scrollProgress * 0.12;
    if (cursorLight.current) {
      cursorLight.current.position.x = pointer.x * 2.1;
      cursorLight.current.position.y = pointer.y * 1.8;
    }
  });

  return (
    <group ref={group} scale={mobile ? 0.74 : 0.86}>
      <pointLight ref={cursorLight} color="#e2e8f0" intensity={12} position={[0, 0, 2.4]} />
      <mesh position={[0, -0.78, -0.02]} scale={[1.15, 0.73, 0.53]}>
        <sphereGeometry args={[1, 40, 32]} />
        <meshPhysicalMaterial color="#08090b" clearcoat={1} clearcoatRoughness={0.08} metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.58, 0.21]} scale={[0.78, 0.49, 0.38]}>
        <sphereGeometry args={[1, 40, 32]} />
        <meshPhysicalMaterial color="#111316" clearcoat={1} clearcoatRoughness={0.12} metalness={0.8} roughness={0.24} />
      </mesh>
      <mesh position={[0, -0.08, 0.02]}>
        <cylinderGeometry args={[0.23, 0.3, 0.46, 32]} />
        <meshPhysicalMaterial color="#090a0c" clearcoat={1} metalness={0.82} roughness={0.19} />
      </mesh>
      <group position={[0, 0.68, 0]} scale={[0.82, 0.94, 0.9]}>
        <mesh scale={[0.55, 0.72, 0.5]}>
          <sphereGeometry args={[1, 48, 40]} />
          <meshPhysicalMaterial color="#08090b" clearcoat={1} clearcoatRoughness={0.06} metalness={0.9} roughness={0.13} />
        </mesh>
        <mesh position={[0, -0.04, 0.458]} scale={[0.415, 0.54, 0.075]}>
          <sphereGeometry args={[1, 40, 32]} />
          <meshPhysicalMaterial color="#030405" clearcoat={1} metalness={0.72} roughness={0.12} />
        </mesh>
        <mesh position={[0, -0.04, 0.51]} scale={[0.78, 1.24, 1]}>
          <torusGeometry args={[0.43, 0.009, 8, 64]} />
          <meshBasicMaterial color="#70757c" />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.56, -0.2, 0]}>
            <mesh scale={[0.13, 0.22, 0.25]}>
              <sphereGeometry args={[1, 24, 20]} />
              <meshPhysicalMaterial color="#111316" clearcoat={1} metalness={0.82} roughness={0.18} />
            </mesh>
            <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.09, 0.009, 8, 32]} />
              <meshBasicMaterial color="#747980" />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, -0.86, 0.5]} scale={[0.38, 0.025, 0.012]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color="#aab0b9" />
      </mesh>
      <mesh position={[0, 0.44, -0.48]}>
        <torusGeometry args={[0.98, 0.006, 6, 96]} />
        <meshBasicMaterial color="#444a52" transparent opacity={0.58} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const mobile = useMediaQuery('(max-width: 720px), (pointer: coarse)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero-3d-canvas" ref={containerRef}>
      <Canvas
        aria-hidden="true"
        camera={{ fov: 38, near: 0.1, far: 20, position: [0, 0, 4.25] }}
        className="hero-3d-renderer"
        dpr={mobile ? 1 : [1, 1.15]}
        fallback={<span className="webgl-fallback">3D artwork unavailable</span>}
        frameloop={isVisible && !reducedMotion ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: !mobile, powerPreference: 'low-power', stencil: false }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <ambientLight intensity={0.42} />
        <hemisphereLight args={['#d9e0eb', '#08090b', 1.05]} />
        <spotLight color="#ffffff" intensity={62} angle={0.42} penumbra={0.72} position={[-2.2, 3.4, 3.8]} />
        <pointLight color="#a9c7eb" intensity={26} position={[2.8, 0.7, 2.8]} />
        <pointLight color="#536d91" intensity={18} position={[-2.4, -1.2, 1.4]} />
        <AndroidBust mobile={mobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
