"use client";

import { Center, PresentationControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { ExtrudeGeometry, Path, Shape } from "three";

function Letterform() {
  const geometry = useMemo(() => {
    const outline = new Shape();
    outline.moveTo(10, 7);
    outline.lineTo(32, 7);
    outline.lineTo(55, 22);
    outline.lineTo(55, 42);
    outline.lineTo(32, 57);
    outline.lineTo(10, 57);
    outline.closePath();
    const hole = new Path();
    hole.moveTo(22, 19);
    hole.lineTo(22, 45);
    hole.lineTo(29, 45);
    hole.lineTo(43, 36);
    hole.lineTo(43, 28);
    hole.lineTo(29, 19);
    hole.closePath();
    outline.holes.push(hole);
    const shape = new ExtrudeGeometry(outline, {depth: 8, bevelEnabled: true, bevelThickness: 1, bevelSize: 1, bevelSegments: 3});
    shape.center();
    shape.rotateX(Math.PI);
    shape.scale(.046, .046, .046);
    return shape;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return <mesh geometry={geometry}>
    <meshStandardMaterial color="#24429f" metalness={.45} roughness={.31} />
  </mesh>;
}

export default function DStudyScene({ onReady }: { onReady: () => void }) {
  return <Canvas frameloop="demand" camera={{position:[0, 0, 4.6], fov: 41}} dpr={[1, 1.4]}
    gl={{alpha:true, antialias:true, powerPreference:"low-power"}} onCreated={onReady}>
    <ambientLight intensity={1.35} />
    <directionalLight position={[-3, 4, 5]} color="#fff0cf" intensity={3.1} />
    <directionalLight position={[2,-3,4]} color="#a0b7fc" intensity={1.5} />
    <PresentationControls snap rotation={[.14, -.28, -.05]} polar={[-.5, .5]} azimuth={[-.8, .8]}>
      <Center><Letterform /></Center>
    </PresentationControls>
  </Canvas>;
}
