import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as THREE from 'three';
import { easeOutExpo, pointer } from './pointer';

/**
 * Loads a personalised, rigged GLB of Sachin (see docs/3D-AVATAR.md for how to make one).
 * - Plays an animation clip named like "idle" (or the first clip) if the file has one.
 * - Turns the head/neck bones toward the cursor.
 * - Falls back to gentle procedural breathing when there is no animation.
 * - Auto-scales and frames the model as a head-and-shoulders bust.
 */
export default function Avatar({ url, autoSway = false }: { url: string; autoSway?: boolean }) {
  const { scene, animations } = useGLTF(url);
  const model = useMemo(() => cloneSkinned(scene), [scene]);
  const root = useRef<THREE.Group>(null!);
  const { actions, names } = useAnimations(animations, root);

  const { head, neck, scale, offset } = useMemo(() => {
    let head: THREE.Object3D | undefined;
    let neck: THREE.Object3D | undefined;
    model.traverse((o) => {
      const n = o.name.toLowerCase();
      if (!head && /head$|head_?\d*$|:head/.test(n) && !/headtop|end/.test(n)) head = o;
      if (!neck && /neck/.test(n)) neck = o;
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    // Full body → ~4.4 units tall so the bust fills the frame; heads-only models scale smaller.
    const scale = (size.y > size.x * 1.6 ? 4.4 : 2.6) / size.y;
    const offset = new THREE.Vector3(-(box.min.x + size.x / 2) * scale, 1.55 - box.max.y * scale, -(box.min.z + size.z / 2) * scale);
    return { head, neck, scale, offset };
  }, [model]);

  useEffect(() => {
    const clip = names.find((n) => /idle|breath|stand/i.test(n)) ?? names[0];
    if (clip) actions[clip]?.reset().fadeIn(0.6).play();
  }, [actions, names]);

  const look = useRef(new THREE.Vector2());
  const start = useRef<number | null>(null);
  // Rest pose of the bones we steer, captured once (used when the file has no animation clip).
  const rest = useMemo(() => ({ head: head?.rotation.clone(), neck: neck?.rotation.clone() }), [head, neck]);

  // Registered after useAnimations' own frame loop, so these offsets layer on top of any playing clip.
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const p = easeOutExpo(Math.min(1, (t - start.current) / 2.2));

    const px = autoSway && !pointer.active ? Math.sin(t * 0.5) * 0.4 : pointer.x;
    const py = autoSway && !pointer.active ? Math.cos(t * 0.4) * 0.2 : pointer.y;
    look.current.x = THREE.MathUtils.damp(look.current.x, THREE.MathUtils.clamp(px, -1, 1), 4, dt);
    look.current.y = THREE.MathUtils.damp(look.current.y, THREE.MathUtils.clamp(py, -1, 1), 4, dt);

    const r = root.current;
    r.position.y = (1 - p) * -1.2;
    r.rotation.y = -0.12 + (1 - p) * 0.5 + look.current.x * 0.1;

    const animated = names.length > 0;
    const breathe = animated ? 0 : Math.sin(t * 1.3) * 0.015;
    // Reset to the captured rest pose every frame before layering the look offset: some
    // animation clips don't keyframe the head/neck at all, so without this the "-=" / "+="
    // below would accumulate once per frame instead of staying a stable offset.
    if (head) {
      if (rest.head) head.rotation.copy(rest.head);
      head.rotation.x -= look.current.y * 0.3;
      head.rotation.y += look.current.x * 0.5;
    }
    if (neck) {
      if (rest.neck) neck.rotation.copy(rest.neck);
      neck.rotation.x += breathe - look.current.y * 0.08;
      neck.rotation.y += look.current.x * 0.15;
    }
    if (!animated) r.scale.setScalar(scale * (1 + Math.sin(t * 1.3) * 0.004));
  });

  return (
    <group ref={root} scale={scale}>
      <primitive object={model} position={offset.clone().divideScalar(scale)} />
    </group>
  );
}
