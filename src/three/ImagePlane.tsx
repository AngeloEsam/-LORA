import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { MathUtils, SRGBColorSpace } from "three";
import type { Group } from "three";

interface Props { src: string; aspect: number; onReady: () => void }

/**
 * The hero photo as a textured plane that floats and tilts toward the pointer.
 * One draw call, no lights, no shadows: real depth feel for almost no GPU cost.
 */
export function ImagePlane({ src, aspect, onReady }: Props) {
  const group = useRef<Group>(null);
  const texture = useTexture(src);
  const viewport = useThree((s) => s.viewport);

  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;

  // Tell the DOM poster it can fade out, after two frames have actually been painted.
  useEffect(() => {
    let id2 = 0;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(onReady);
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, [onReady]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const px = MathUtils.clamp(state.pointer.x, -1, 1);
    const py = MathUtils.clamp(state.pointer.y, -1, 1);
    g.rotation.y = MathUtils.damp(g.rotation.y, px * 0.2, 3.5, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, -py * 0.12, 3.5, dt);
    g.position.y = Math.sin(t * 0.9) * 0.045;
  });

  const w = Math.min(viewport.width * 0.88, viewport.height * 0.88 * aspect);
  const h = w / aspect;

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}
