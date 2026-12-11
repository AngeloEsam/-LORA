import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";
import { MathUtils } from "three";
import type { Group } from "three";

interface Props { url: string; onReady: () => void }

/** Used only when brand.hero.model is set. Draco CDN is disabled; ship uncompressed or meshopt GLB. */
export function ModelBag({ url, onReady }: Props) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(url, false);

  useEffect(() => {
    const id = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const px = MathUtils.clamp(state.pointer.x, -1, 1);
    const py = MathUtils.clamp(state.pointer.y, -1, 1);
    g.rotation.y = MathUtils.damp(g.rotation.y, t * 0.25 + px * 0.5, 3, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, -py * 0.15, 3, dt);
    g.position.y = Math.sin(t * 0.9) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight position={[-4, 1, -2]} intensity={0.6} />
      <group ref={group}>
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </>
  );
}
