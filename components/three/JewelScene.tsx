"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const pointer = { x: 0, y: 0 };

function useMaterials() {
  return useMemo(
    () => ({
      gold: new THREE.MeshPhysicalMaterial({ color: "#e9b75c", metalness: 1, roughness: 0.18, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
      goldDark: new THREE.MeshPhysicalMaterial({ color: "#b98535", metalness: 1, roughness: 0.32 }),
      goldShell: new THREE.MeshPhysicalMaterial({ color: "#e9b75c", metalness: 1, roughness: 0.2, side: THREE.DoubleSide }),
      rose: new THREE.MeshPhysicalMaterial({ color: "#e8a27e", metalness: 1, roughness: 0.2, clearcoat: 0.6 }),
      pearl: new THREE.MeshPhysicalMaterial({ color: "#fff4e6", metalness: 0, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 1, sheenColor: new THREE.Color("#ffd9c2"), iridescence: 0.4 }),
      ruby: new THREE.MeshPhysicalMaterial({ color: "#a3121f", metalness: 0.1, roughness: 0.05, clearcoat: 1, emissive: "#3a0308", emissiveIntensity: 0.6 }),
      emerald: new THREE.MeshPhysicalMaterial({ color: "#0f6b4a", metalness: 0.1, roughness: 0.05, clearcoat: 1, emissive: "#02170f", emissiveIntensity: 0.6 }),
      enamel: new THREE.MeshPhysicalMaterial({ color: "#7f1a22", metalness: 0.3, roughness: 0.25, clearcoat: 1 }),
    }),
    [],
  );
}

type Mats = ReturnType<typeof useMaterials>;

function ring<T>(n: number, fn: (a: number, i: number) => T) {
  return Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2, i));
}

function Jhumka({ m, phase = 0, ...props }: { m: Mats; phase?: number } & React.ComponentProps<"group">) {
  const swing = useRef<THREE.Group>(null);
  const tassel = useRef<THREE.Group>(null);

  const bell = useMemo(() => {
    const pts = [
      [0.05, 0], [0.16, -0.04], [0.32, -0.16], [0.46, -0.34], [0.56, -0.55],
      [0.64, -0.76], [0.72, -0.92], [0.8, -1.02], [0.86, -1.07],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 72);
  }, []);
  const bead = useMemo(() => new THREE.SphereGeometry(1, 20, 16), []);
  const wire = useMemo(() => new THREE.CylinderGeometry(0.008, 0.008, 1, 6), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase;
    if (swing.current) {
      swing.current.rotation.z = Math.sin(t * 1.1) * 0.1 + pointer.x * 0.08;
      swing.current.rotation.x = Math.cos(t * 0.9) * 0.05 - pointer.y * 0.05;
    }
    if (tassel.current) tassel.current.rotation.y = t * 0.35;
  });

  return (
    <group {...props}>
      {/* stud */}
      <mesh material={m.gold} geometry={bead} scale={[0.36, 0.36, 0.12]} />
      <mesh material={m.goldDark} position={[0, 0, 0.05]}>
        <torusGeometry args={[0.24, 0.022, 12, 48]} />
      </mesh>
      <mesh material={m.ruby} position={[0, 0, 0.06]} scale={[0.16, 0.16, 0.09]} geometry={bead} />
      {ring(10, (a, i) => (
        <mesh key={i} material={m.pearl} geometry={bead} scale={0.045} position={[Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0.04]} />
      ))}
      {/* link */}
      <mesh material={m.gold} position={[0, -0.44, 0]}>
        <torusGeometry args={[0.07, 0.018, 10, 24]} />
      </mesh>

      <group ref={swing} position={[0, -0.5, 0]}>
        <group ref={tassel}>
          <mesh geometry={bell} material={m.goldShell} />
          {[
            [0.33, -0.17],
            [0.57, -0.56],
            [0.8, -1.02],
          ].map(([r, y], i) => (
            <mesh key={i} material={m.goldDark} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r, 0.022, 10, 72]} />
            </mesh>
          ))}
          {ring(22, (a, i) => (
            <mesh key={i} material={i % 2 ? m.gold : m.emerald} geometry={bead} scale={0.032}
              position={[Math.cos(a) * 0.6, -0.66, Math.sin(a) * 0.6]} />
          ))}
          <mesh material={m.gold} position={[0, -1.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.86, 0.035, 12, 96]} />
          </mesh>
          {ring(20, (a, i) => {
            const len = 0.14 + (i % 2) * 0.08;
            return (
              <group key={i} position={[Math.cos(a) * 0.86, -1.08, Math.sin(a) * 0.86]}>
                <mesh geometry={wire} material={m.gold} scale={[1, len, 1]} position={[0, -len / 2, 0]} />
                <mesh geometry={bead} material={m.pearl} scale={0.06} position={[0, -len - 0.05, 0]} />
              </group>
            );
          })}
          {/* clapper */}
          <mesh geometry={wire} material={m.gold} scale={[1, 0.9, 1]} position={[0, -0.6, 0]} />
          <mesh geometry={bead} material={m.ruby} scale={[0.09, 0.13, 0.09]} position={[0, -1.15, 0]} />
        </group>
      </group>
    </group>
  );
}

function Bangles({ m, ...props }: { m: Mats } & React.ComponentProps<"group">) {
  const g = useRef<THREE.Group>(null);
  const bead = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []);
  useFrame(({ clock }, dt) => {
    if (!g.current) return;
    const scroll = typeof window !== "undefined" ? window.scrollY / window.innerHeight : 0;
    g.current.rotation.y += dt * 0.25;
    g.current.rotation.x = 1.15 + Math.sin(clock.elapsedTime * 0.5) * 0.08 + pointer.y * 0.15 + scroll * 0.6;
    g.current.rotation.z = -0.35 + pointer.x * 0.15;
  });
  const stack: { r: number; tube: number; mat: THREE.Material; gems?: THREE.Material }[] = [
    { r: 1, tube: 0.05, mat: m.gold },
    { r: 1, tube: 0.035, mat: m.rose },
    { r: 1, tube: 0.08, mat: m.gold, gems: m.ruby },
    { r: 1, tube: 0.035, mat: m.enamel },
    { r: 1, tube: 0.05, mat: m.goldDark },
    { r: 1, tube: 0.035, mat: m.gold },
    { r: 1, tube: 0.07, mat: m.gold, gems: m.pearl },
  ];
  let z = -0.36;
  return (
    <group {...props}>
      <group ref={g}>
        {stack.map((b, i) => {
          z += b.tube + 0.03;
          const pos = z;
          z += b.tube;
          return (
            <group key={i} position={[0, 0, pos]}>
              <mesh material={b.mat}>
                <torusGeometry args={[b.r, b.tube, 24, 120]} />
              </mesh>
              {b.gems &&
                ring(36, (a, j) => (
                  <mesh key={j} geometry={bead} material={b.gems} scale={b.tube * 0.55}
                    position={[Math.cos(a) * (b.r + b.tube * 0.75), Math.sin(a) * (b.r + b.tube * 0.75), 0]} />
                ))}
            </group>
          );
        })}
      </group>
    </group>
  );
}

function Rig() {
  const { camera } = useThree();
  useFrame(() => {
    const scroll = window.scrollY / window.innerHeight;
    camera.position.x += (pointer.x * 0.35 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.25 - scroll * 1.2 - camera.position.y) * 0.06;
    camera.lookAt(0, -scroll * 0.6, 0);
  });
  return null;
}

function Scene() {
  const m = useMaterials();
  const { viewport } = useThree();
  const narrow = viewport.aspect < 0.9;
  const s = narrow ? Math.min(0.85, viewport.width / 4.6) : 0.8;
  return (
    <>
      <Rig />
      <ambientLight intensity={0.15} />
      <directionalLight position={[-4, 5, 3]} intensity={2.2} color="#ffd9a0" />
      <Environment resolution={256} frames={1}>
        <group rotation={[0, 0, -0.5]}>
          {Array.from({ length: 7 }, (_, i) => (
            <Lightformer key={i} form="rect" intensity={2.6} color="#ffd59a"
              position={[-6 + i * 2, 2, -5]} scale={[0.7, 14, 1]} />
          ))}
        </group>
        <Lightformer form="rect" intensity={1.4} color="#fff3df" position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#a3242e" position={[6, 0, 0]} rotation-y={-Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer form="ring" intensity={1.6} color="#ffffff" position={[-3, 1, 7]} scale={2.5} />
      </Environment>

      <group scale={s} position={narrow ? [0, viewport.height * 0.25, 0] : [viewport.width * (viewport.aspect < 1.5 ? 0.27 : 0.21), -0.05, 0]}>
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
          <Jhumka m={m} position={narrow ? [-0.85, 0.95, 0.3] : [-0.5, 1.5, 0.4]} scale={0.95} />
        </Float>
        <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.5}>
          <Jhumka m={m} phase={1.7} position={narrow ? [1.25, 0.75, -1.2] : [1.9, 1.25, -1.3]} scale={0.7} />
        </Float>
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
          <Bangles m={m} position={narrow ? [0.35, -0.95, -0.4] : [0.7, -1.35, -0.2]} scale={narrow ? 0.85 : 1.05} />
        </Float>
      </group>

      <Sparkles count={70} scale={[viewport.width, viewport.height, 3]} size={2.6} speed={0.35} opacity={0.8} color="#f5d391" />
    </>
  );
}

export default function JewelScene({ active }: { active: boolean }) {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Scene />
    </Canvas>
  );
}
