"use client";

import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
  DepthOfField,
} from "@react-three/postprocessing";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type PostProcessingEffectsProps = {
  tier?: "full" | "lite";
};

export function PostProcessingEffects({ tier = "full" }: PostProcessingEffectsProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  if (isMobile || tier === "lite") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.5} luminanceThreshold={0.3} mipmapBlur />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>
      <DepthOfField focusDistance={0.01} focalLength={0.02} bokehScale={3} height={480} />
      <Bloom
        intensity={1}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Noise opacity={0.025} />
      <Vignette eskil={false} offset={0.25} darkness={0.75} />
    </EffectComposer>
  );
}
