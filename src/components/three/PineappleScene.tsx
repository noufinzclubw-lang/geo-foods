"use client";
import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

const SLICES = 9, H = 3.1, SH = H / SLICES;
const radius = (y: number) => 1.12 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(y) / (H / 2 + 0.22), 2.6)), 0.5);

function Slice({ i }: { i: number }) {
  const y = (i - (SLICES - 1) / 2) * SH;
  const eyes = useRef<THREE.InstancedMesh>(null);
  const n = 14, rTop = radius(y + SH / 2), rBot = radius(y - SH / 2), r = radius(y);
  useLayoutEffect(() => {
    const o = new THREE.Object3D(), m = eyes.current!;
    for (let k = 0; k < n; k++) {
      const a = ((k + (i % 2) / 2) / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * r * 0.97, 0, Math.sin(a) * r * 0.97);
      o.rotation.set(0, -a, Math.atan2(rBot - rTop, SH));
      o.scale.set(0.09, SH * 0.66, r * 0.25);
      o.updateMatrix(); m.setMatrixAt(k, o.matrix);
      m.setColorAt(k, new THREE.Color().setHSL(0.085 + ((k * 7 + i * 3) % 5) * 0.006, 0.9, 0.44 + ((k * 3 + i) % 4) * 0.02));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [i, r, rTop, rBot]);
  return (
    <>
      <mesh><cylinderGeometry args={[rTop * 0.97, rBot * 0.97, SH * 0.96, 40]} /><meshStandardMaterial color="#8f4a0c" roughness={0.75} /></mesh>
      {[1, -1].map((s) => (
        <group key={s} position-y={s * SH * 0.485} rotation-x={-s * Math.PI / 2}>
          <mesh><circleGeometry args={[(s > 0 ? rTop : rBot) * 0.93, 40]} /><meshStandardMaterial color="#ffd23f" roughness={0.35} /></mesh>
          <mesh position-z={0.003}><circleGeometry args={[(s > 0 ? rTop : rBot) * 0.26, 24]} /><meshStandardMaterial color="#fff0a8" roughness={0.5} /></mesh>
        </group>
      ))}
      <instancedMesh ref={eyes} args={[undefined, undefined, n]}><octahedronGeometry args={[1, 1]} /><meshStandardMaterial roughness={0.45} /></instancedMesh>
    </>
  );
}
function Crown() {
  const ref = useRef<THREE.InstancedMesh>(null), n = 42;
  const geo = useMemo(() => { const g = new THREE.ConeGeometry(0.15, 1, 5, 6); g.translate(0, 0.5, 0); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); p.setZ(k, p.getZ(k) * 0.3 + y * y * 0.34); } g.computeVertexNormals(); return g; }, []);
  useLayoutEffect(() => {
    const o = new THREE.Object3D(); o.rotation.order = "YXZ";
    for (let k = 0; k < n; k++) {
      const t = k / n;
      o.position.set(0, t * 0.35, 0); o.rotation.set(1.05 - t * 1, k * 2.39996, 0); o.scale.set(1, 0.85 + t * 0.75, 1); o.updateMatrix();
      ref.current!.setMatrixAt(k, o.matrix); ref.current!.setColorAt(k, new THREE.Color().setHSL(0.27 + (k % 4) * 0.012, 0.42, 0.24 + t * 0.12));
    }
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, []);
  return <instancedMesh ref={ref} args={[geo, undefined, n]}><meshStandardMaterial roughness={0.5} side={THREE.DoubleSide} /></instancedMesh>;
}
function Fruit({ progress }: { progress: RefObject<number> }) {
  const root = useRef<THREE.Group>(null), slices = useRef<(THREE.Group | null)[]>([]), crown = useRef<THREE.Group>(null), drops = useRef<THREE.InstancedMesh>(null);
  const s = useRef({ p: 0, t: 0 });
  const o = useMemo(() => new THREE.Object3D(), []);
  const size = useThree((st) => st.viewport);
  useFrame((st, dt) => {
    const c = s.current;
    c.t += Math.min(dt, 0.05);
    c.p += (progress.current - c.p) * Math.min(1, dt * 6);
    const open = THREE.MathUtils.smoothstep(c.p, 0.25, 0.75);
    const g = root.current!;
    g.rotation.y = c.p * Math.PI * 2.2 + st.pointer.x * 0.25;
    g.rotation.x = 0.12 + open * 0.32 - st.pointer.y * 0.12;
    g.rotation.z = -0.12 + open * 0.2;
    g.scale.setScalar(Math.min(1, size.height / 6.4, size.width / 3.9) * (1 - open * 0.16));
    slices.current.forEach((m, i) => { if (!m) return; const k = i - (SLICES - 1) / 2; m.position.set(Math.sin(i * 1.9) * open * 0.16, k * SH * (1 + open * 0.75), 0); m.rotation.y = open * k * 0.25; });
    crown.current!.position.y = (H / 2 - 0.12) * (1 + open * 0.75);
    for (let k = 0; k < 16; k++) {
      const a = c.t * (0.22 + (k % 3) * 0.06) + k * 2.4, r = 1.6 + (k % 4) * 0.16;
      o.position.set(Math.cos(a) * r, Math.sin(k * 1.7 + c.t * 0.5) * 1.7, Math.sin(a) * r); o.scale.setScalar(0.05 + (k % 5) * 0.022); o.updateMatrix(); drops.current!.setMatrixAt(k, o.matrix);
    }
    drops.current!.instanceMatrix.needsUpdate = true;
  });
  return (
    <group position-y={-0.45}>
      <group ref={root}>
        {Array.from({ length: SLICES }, (_, i) => <group key={i} ref={(m) => { slices.current[i] = m; }}><Slice i={i} /></group>)}
        <group ref={crown}><Crown /></group>
      </group>
      <instancedMesh ref={drops} args={[undefined, undefined, 16]} frustumCulled={false}><sphereGeometry args={[1, 24, 16]} /><meshPhysicalMaterial color="#ffb01f" roughness={0.05} clearcoat={1} clearcoatRoughness={0.05} /></instancedMesh>
    </group>
  );
}
function Wake({ visible }: { visible: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { if (visible) invalidate(); }, [visible, invalidate]);
  return null;
}
export default function PineappleScene({ progress, visible, onReady }: { progress: RefObject<number>; visible: boolean; onReady: () => void }) {
  return (
    <Canvas flat dpr={[1, 1.5]} frameloop={visible ? "always" : "demand"} camera={{ position: [0, 0, 8.5], fov: 42 }} gl={{ antialias: true, alpha: true }} onCreated={() => requestAnimationFrame(onReady)} aria-hidden="true">
      <ambientLight intensity={0.25} /><directionalLight position={[-4, 5, 5]} intensity={1.7} /><directionalLight position={[5, 1, -4]} intensity={1.6} color="#ffd9a0" />
      <Environment resolution={128} frames={1}><Lightformer intensity={1.3} position={[-4, 3, 4]} scale={[4, 6, 1]} /><Lightformer intensity={0.8} position={[5, 0, 3]} scale={[2, 7, 1]} color="#ffe2b0" /><Lightformer intensity={0.5} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={8} /></Environment>
      <Fruit progress={progress} /><Wake visible={visible} />
    </Canvas>
  );
}
