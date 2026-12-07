import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { easeOutExpo, pointer } from './pointer';

/**
 * The hero portrait: Sachin's real photograph mounted on a dimensional slab.
 * This is a photo in a 3D scene (with in-frame parallax and lighting) — not a 3D head model.
 * Drop a GLB at /public/models/sachin.glb and the scene swaps this for <Avatar />.
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uShift;
  uniform float uOpacity;
  uniform float uSweep;
  uniform vec2 uLight;
  varying vec2 vUv;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // Slight over-scale so the parallax shift never reveals the texture edge.
    vec2 uv = (vUv - 0.5) / 1.07 + 0.5 + uShift * 0.022;
    vec3 col = texture2D(uMap, uv).rgb;

    // Warm, gently desaturated grade to sit in the ink palette.
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(l), col, 0.9) * vec3(1.03, 1.0, 0.95);

    // Vignette + fade into the slab at the bottom.
    float v = smoothstep(0.95, 0.25, length((vUv - vec2(0.5, 0.55)) * vec2(1.0, 0.85)));
    col *= mix(0.6, 1.0, v);
    col = mix(col, vec3(0.012, 0.011, 0.009), smoothstep(0.22, 0.0, vUv.y) * 0.6);

    // Entrance light sweep across the glass…
    float s = vUv.x * 0.9 + vUv.y * 0.5 - uSweep;
    col += pow(max(0.0, 1.0 - abs(s) * 7.0), 3.0) * 0.08;
    // …then a faint glass sheen that follows the cursor.
    float g = 1.0 - smoothstep(0.0, 0.75, length(vUv - uLight));
    col += g * g * 0.045;

    float d = sdRoundBox(vUv - 0.5, vec2(0.5), 0.028);
    float a = 1.0 - smoothstep(-0.004, 0.0, d);
    gl_FragColor = vec4(col, a * uOpacity);
    #include <colorspace_fragment>
  }
`;

const W = 2.24;
const H = 2.8;

export default function PortraitSlab({ autoSway = false }: { autoSway?: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const tex = useTexture('/images/portrait-800.webp');
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const uniforms = useMemo(
    () => ({
      uMap: { value: tex },
      uShift: { value: new THREE.Vector2() },
      uOpacity: { value: 0 },
      uSweep: { value: -1 },
      uLight: { value: new THREE.Vector2(0.7, 0.8) },
    }),
    [tex],
  );
  const start = useRef<number | null>(null);
  const tilt = useRef(new THREE.Vector2());

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const p = easeOutExpo(Math.min(1, (t - start.current) / 2.2));

    const px = autoSway && !pointer.active ? Math.sin(t * 0.5) * 0.5 : pointer.x;
    const py = autoSway && !pointer.active ? Math.cos(t * 0.4) * 0.3 : pointer.y;
    tilt.current.x = THREE.MathUtils.damp(tilt.current.x, THREE.MathUtils.clamp(px, -1, 1), 2.5, dt);
    tilt.current.y = THREE.MathUtils.damp(tilt.current.y, THREE.MathUtils.clamp(py, -1, 1), 2.5, dt);

    const g = group.current;
    // Rests turned slightly toward the copy on the left; settles in from below with a soft yaw.
    g.position.y = (1 - p) * -1.2 + Math.sin(t * 0.7) * 0.025;
    g.position.z = (1 - p) * -0.8;
    g.rotation.y = -0.16 + (1 - p) * 0.55 + tilt.current.x * 0.2;
    g.rotation.x = -tilt.current.y * 0.1;
    g.rotation.z = (1 - p) * -0.05;
    g.scale.setScalar(0.9 + 0.1 * p);

    // Read uniforms off the live material (R3F may copy the object we pass in).
    const u = mat.current.uniforms;
    u.uOpacity.value = p;
    u.uShift.value.set(-tilt.current.x, -tilt.current.y);
    // One sweep as the entrance finishes.
    const k = t - start.current - 1.3;
    u.uSweep.value = k < 0 || k > 2 ? -1 : -0.6 + k * 1.1;
    u.uLight.value.set(0.5 + tilt.current.x * 0.45, 0.55 + tilt.current.y * 0.45);
  });

  return (
    <group ref={group}>
      {/* Slab body */}
      <RoundedBox args={[W + 0.16, H + 0.16, 0.16]} radius={0.07} smoothness={4} position={[0, 0, -0.085]} castShadow>
        <meshStandardMaterial color="#1a1814" metalness={0.55} roughness={0.38} />
      </RoundedBox>
      {/* Hairline accent frame */}
      <mesh position={[0, 0, 0.0]}>
        <planeGeometry args={[W + 0.03, H + 0.03]} />
        <meshStandardMaterial color="#e9b13b" metalness={0.9} roughness={0.3} emissive="#6b4a0c" emissiveIntensity={0.35} />
      </mesh>
      {/* Photograph */}
      <mesh position={[0, 0, 0.004]}>
        <planeGeometry args={[W, H]} />
        <shaderMaterial
          ref={mat}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
