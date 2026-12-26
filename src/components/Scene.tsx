"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

const xs = [-1.2, 0, 1.2];
function Layers({ animate }: { animate: boolean }) {
  const g = useRef<Group>(null);
  useFrame(({ clock }) => { if (animate && g.current) g.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.5; });
  return (
    <group ref={g} rotation={[0.25, 0.4, 0]}>
      {[1.3, 0, -1.3].map((y, i) => xs.map((x) => (
        <RoundedBox key={`${i}${x}`} args={[0.85, 0.22, 0.85]} radius={0.08} position={[x, y, 0]}>
          <meshStandardMaterial color={i === 1 ? "#8B6CFF" : "#3D8BFF"} transparent opacity={0.75} />
        </RoundedBox>
      )))}
      {xs.map((x) => <Line key={x} points={[[x, 1.3, 0], [0, 0, 0], [x, -1.3, 0]]} color="#8B6CFF" />)}
    </group>
  );
}
export default function Scene() {
  const box = useRef<HTMLDivElement>(null);
  const [s, set] = useState({ gl: false, seen: true, animate: false, low: true });
  useEffect(() => {
    const c = document.createElement("canvas");
    set((v) => ({ ...v, gl: !!c.getContext("webgl2"), low: innerWidth < 768 || navigator.hardwareConcurrency <= 4,
      animate: !matchMedia("(prefers-reduced-motion: reduce)").matches }));
    const o = new IntersectionObserver(([e]) => set((v) => ({ ...v, seen: e.isIntersecting })));
    if (box.current) o.observe(box.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={box} className="scene" aria-hidden="true">
      {s.gl ? (
        <Canvas camera={{ position: [0, 0, 6] }} dpr={s.low ? 1 : [1, 1.75]} frameloop={s.seen && s.animate ? "always" : "demand"}>
          <ambientLight intensity={0.8} /><directionalLight position={[3, 4, 5]} intensity={1.5} />
          <Layers animate={s.animate} />
        </Canvas>
      ) : <div className="fallback" />}
    </div>
  );
}
