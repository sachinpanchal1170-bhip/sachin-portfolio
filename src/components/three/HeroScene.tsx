import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import PortraitSlab from './PortraitSlab';
import Avatar from './Avatar';
import { easeOutExpo, pointer } from './pointer';

/**
 * Personalised 3D model location (see docs/3D-AVATAR.md).
 * While it is absent, still loading, or fails to load, the photo slab is shown instead.
 */
export const AVATAR_URL = '/models/sachin.glb';

export type AvatarStatus = 'checking' | 'absent' | 'loading' | 'ready' | 'error';

function CameraRig({ lite }: { lite: boolean }) {
  const start = useRef<number | null>(null);
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const p = easeOutExpo(Math.min(1, (t - start.current) / 2.4));
    const cam = state.camera;
    const px = lite && !pointer.active ? 0 : pointer.x;
    const py = lite && !pointer.active ? 0 : pointer.y;
    // Gentle dolly-in on load, then a restrained parallax toward the cursor.
    cam.position.z = 8.6 - 1.0 * p;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, px * 0.32, 2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, 0.12 + py * 0.18, 2, dt);
    cam.lookAt(0, 0.04, 0);
  });
  return null;
}

/** A thin, open arc behind the portrait — a frame, not a feature. */
function Arc() {
  const ref = useRef<THREE.Mesh>(null!);
  const mat = useRef<THREE.MeshStandardMaterial>(null!);
  const start = useRef<number | null>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const p = easeOutExpo(Math.max(0, Math.min(1, (t - start.current - 0.6) / 2)));
    ref.current.rotation.z = 0.9 + t * 0.035;
    ref.current.scale.setScalar(0.92 + 0.08 * p);
    mat.current.opacity = 0.75 * p;
  });
  return (
    <mesh ref={ref} position={[0.25, 0.2, -1.3]}>
      <torusGeometry args={[1.9, 0.006, 12, 240, Math.PI * 1.55]} />
      <meshStandardMaterial ref={mat} color="#e9b13b" emissive="#e9b13b" emissiveIntensity={0.7} transparent opacity={0} />
    </mesh>
  );
}

/** Two quiet accents. They fade in after the portrait and stay out of the copy's way. */
function Accents({ lite }: { lite: boolean }) {
  const a = useRef<THREE.Mesh>(null!);
  const b = useRef<THREE.Mesh>(null!);
  const start = useRef<number | null>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const p = easeOutExpo(Math.max(0, Math.min(1, (t - start.current - 1.1) / 1.6)));
    a.current.position.set(1.42, 1.18 + Math.sin(t * 0.9) * 0.06, -0.35);
    a.current.rotation.set(t * 0.25, t * 0.3, 0);
    a.current.scale.setScalar(p);
    b.current.position.set(-1.22, -1.18 + Math.sin(t * 0.7 + 1) * 0.05, 0.3);
    b.current.scale.setScalar(p);
  });
  return (
    <>
      <mesh ref={a}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#e9b13b" wireframe />
      </mesh>
      <mesh ref={b} castShadow={!lite}>
        <sphereGeometry args={[0.15, 48, 48]} />
        <meshStandardMaterial color="#efe9dd" metalness={1} roughness={0.15} />
      </mesh>
    </>
  );
}

/** Catches the portrait's shadow on an invisible wall behind it, for depth. */
function ShadowWall() {
  return (
    <mesh position={[0, 0, -1.05]} receiveShadow>
      <planeGeometry args={[9, 7]} />
      <shadowMaterial transparent opacity={0.28} />
    </mesh>
  );
}

class ModelBoundary extends Component<{ fallback: ReactNode; onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn(`[portfolio] Could not load ${AVATAR_URL}; showing the photo instead.`, err);
    this.props.onError();
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

/**
 * Checks for a real model file before handing it to the 3D loader:
 * dev servers answer unknown paths with index.html, and a broken upload should never crash the hero.
 */
function useAvatarCheck(url: string): [AvatarStatus, (s: AvatarStatus) => void] {
  const [status, setStatus] = useState<AvatarStatus>('checking');
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch(url);
        if (!r.ok || (r.headers.get('content-type') ?? '').includes('text/html')) return alive && setStatus('absent');
        const head = new Uint8Array(await r.arrayBuffer(), 0, 4);
        const magic = String.fromCharCode(...head);
        const valid = magic === 'glTF' || magic.trimStart().startsWith('{');
        if (!valid) console.warn(`[portfolio] ${url} is not a valid GLB/glTF file; showing the photo instead.`);
        if (alive) setStatus(valid ? 'loading' : 'error');
      } catch {
        if (alive) setStatus('absent');
      }
    })();
    return () => {
      alive = false;
    };
  }, [url]);
  return [status, setStatus];
}

export default function HeroScene({
  lite = false,
  active = true,
  onReady,
  onAvatarStatus,
}: {
  lite?: boolean;
  active?: boolean;
  onReady?: () => void;
  onAvatarStatus?: (s: AvatarStatus) => void;
}) {
  const [status, setStatus] = useAvatarCheck(AVATAR_URL);
  useEffect(() => onAvatarStatus?.(status), [status, onAvatarStatus]);

  const photo = <PortraitSlab autoSway={lite} />;
  const useModel = status === 'loading' || status === 'ready';

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={lite ? [1, 1.5] : [1, 2]}
      shadows={lite ? false : 'percentage'}
      camera={{ position: [0, 0.12, 8.6], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.setClearColor(0x000000, 0);
        onReady?.();
      }}
      aria-hidden
    >
      {/* Key (warm, shadow-casting), rim (behind-left) and a low cool fill. */}
      <ambientLight intensity={0.18} />
      <directionalLight
        position={[3.2, 3.6, 4.5]}
        intensity={2.4}
        color="#ffe6bf"
        castShadow={!lite}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-radius={6}
        shadow-bias={-0.0004}
      />
      <spotLight position={[-3.5, 2.5, -2.5]} angle={0.6} penumbra={1} intensity={40} color="#f3c46a" />
      <pointLight position={[-3, -1.5, 3]} intensity={6} color="#8fa3ff" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#fff4e0" position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1} color="#e9b13b" position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="circle" intensity={0.6} color="#9fb4ff" position={[5, -1, -2]} scale={3} />
      </Environment>

      <CameraRig lite={lite} />
      <Arc />
      {!lite && <ShadowWall />}

      {useModel ? (
        <ModelBoundary fallback={photo} onError={() => setStatus('error')}>
          {/* The photo stays up while the model downloads. */}
          <Suspense fallback={photo}>
            <Avatar url={AVATAR_URL} autoSway={lite} />
            <Ready onReady={() => setStatus('ready')} />
          </Suspense>
        </ModelBoundary>
      ) : (
        <Suspense fallback={null}>{photo}</Suspense>
      )}

      <Accents lite={lite} />
      <ContactShadows position={[0, -1.78, 0]} opacity={0.5} scale={7} blur={2.6} far={2.4} resolution={lite ? 256 : 512} frames={lite ? 1 : Infinity} />
    </Canvas>
  );
}
