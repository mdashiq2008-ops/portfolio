import { useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Android from './Android';
import { smooth } from '../../lib/motion';

/**
 * Procedural studio lighting: a black void with a few emissive soft-boxes baked into an
 * environment map. Nothing is downloaded, and the reflections slide across the helmet with the cursor.
 */
function Studio({ still }: { still: boolean }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = new THREE.Scene();
    env.background = new THREE.Color(0x000000);
    const panel = (w: number, h: number, pos: [number, number, number], color: number, power: number) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
      );
      mesh.position.set(...pos);
      mesh.lookAt(0, 0, 0);
      env.add(mesh);
    };
    panel(5, 3.2, [-4.5, 4.5, 4], 0xffffff, 11); // key soft-box, upper left
    panel(1.1, 9, [7, 0.5, -3.5], 0x7da2ff, 12); // blue rim strip, back right
    panel(1.4, 7, [6.5, 0, 4.5], 0xffffff, 3); // right fill strip
    panel(9, 1.2, [0, -5.5, 2.5], 0xffffff, 1.6); // floor bounce
    panel(6, 2, [0, 6, -2], 0xffffff, 2.4); // top kicker
    const rt = pmrem.fromScene(env, 0.025);
    scene.environment = rt.texture;
    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
      env.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
    };
  }, [gl, scene]);

  useFrame(() => {
    if (still) return;
    scene.environmentRotation.y = smooth.x * 0.55;
    scene.environmentRotation.x = smooth.y * 0.25;
  });

  return (
    <>
      <directionalLight
        position={[-4, 5, 6]}
        intensity={1.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[5, 1.5, -4]} color="#5b8cff" intensity={3.2} />
    </>
  );
}

interface HeroSceneProps {
  active: boolean;
  quality: 'high' | 'low';
  still: boolean;
  onReady: () => void;
}

export default function HeroScene({ active, quality, still, onReady }: HeroSceneProps) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={quality === 'high' ? [1, 1.75] : [1, 1.35]}
      shadows={quality === 'high'}
      camera={{ position: [0, 0, 9.5], fov: 28, near: 0.1, far: 40 }}
      gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : active ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        onReady();
      }}
      aria-hidden="true"
    >
      <Studio still={still} />
      <Android quality={quality} still={still} />
    </Canvas>
  );
}
