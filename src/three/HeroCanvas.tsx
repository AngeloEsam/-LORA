import { Suspense, useState } from "react";
import type { MutableRefObject, RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { ImagePlane } from "./ImagePlane";
import { ModelBag } from "./ModelBag";

interface Props {
  image: { src: string; width: number; height: number };
  model: string | null;
  visible: boolean;
  eventSource: RefObject<HTMLElement>;
  onReady: () => void;
}

/** The single WebGL context on the page. Default export so it can be React.lazy'd. */
export default function HeroCanvas({ image, model, visible, eventSource, onReady }: Props) {
  const [maxDpr, setMaxDpr] = useState(1.5);
  return (
    <Canvas
      flat
      dpr={[1, maxDpr]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      eventSource={eventSource as MutableRefObject<HTMLElement>}
      eventPrefix="client"
    >
      {/* If the frame rate drops, render at 1x pixel density. */}
      <PerformanceMonitor onDecline={() => setMaxDpr(1)} />
      <Suspense fallback={null}>
        {model ? (
          <ModelBag url={model} onReady={onReady} />
        ) : (
          <ImagePlane src={image.src} aspect={image.width / image.height} onReady={onReady} />
        )}
      </Suspense>
    </Canvas>
  );
}
