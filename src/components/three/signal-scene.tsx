"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, MathUtils, type Mesh } from "three";

const rings = 240;
const across = 16;

function Ribbon() {
  const mesh = useRef<Mesh>(null);
  const geometry = useMemo(() => {
    const vertices: number[] = [];
    const triangles: number[] = [];
    for (let i = 0; i <= rings; i++) {
      const u = i / rings * Math.PI * 2;
      for (let j = 0; j <= across; j++) {
        const v = (j / across - .5) * (.92 + .19 * Math.sin(u * 3));
        const twist = u * 1.5 + .4 * Math.sin(u * 2);
        const radius = 1.15 + .22 * Math.sin(u * 3) + v * Math.cos(twist);
        vertices.push(radius * Math.cos(u), radius * Math.sin(u), .41 * Math.sin(u * 2) + v * Math.sin(twist));
        if (i < rings && j < across) {
          const a = i * (across + 1) + j;
          const b = a + across + 1;
          triangles.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    }
    const shape = new BufferGeometry();
    shape.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    shape.setIndex(triangles);
    shape.computeVertexNormals();
    return shape;
  }, []);

  useFrame(({ pointer }, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = MathUtils.damp(mesh.current.rotation.x, .52 + pointer.y * .55, 5, delta);
    mesh.current.rotation.y = MathUtils.damp(mesh.current.rotation.y, -.33 + pointer.x * .8, 5, delta);
  });

  return <mesh ref={mesh} geometry={geometry} rotation={[.52, -.33, -.35]}>
    <meshStandardMaterial color="#b0a89d" roughness={.27} metalness={.43} side={DoubleSide} />
  </mesh>;
}

export default function SignalScene({ onReady }: { onReady: (ready: boolean) => void }) {
  return <Canvas camera={{ position: [0, 0, 4.8], fov: 41 }} dpr={[1, 1.45]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} onCreated={() => onReady(true)}>
    <ambientLight intensity={.65} />
    <directionalLight position={[-3, 4, 5]} color="#fff0d8" intensity={3.2} />
    <directionalLight position={[2, -4, 2]} color="#e3866c" intensity={1.2} />
    <directionalLight position={[1, 3, -4]} color="#fff9ee" intensity={2.9} />
    <Ribbon />
  </Canvas>;
}
