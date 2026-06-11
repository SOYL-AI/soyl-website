'use client'
import { useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// Scroll-driven exploded view: the device assembles, deconstructs into its
// components along the axis, holds for inspection, then reassembles — the way a
// premium tech brand reveals a gadget. Light product stage to match the page.

const MINT = '#AFD0CC'
type Ref = MutableRefObject<number>

const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const range = (x: number, a: number, b: number) => clamp01((x - a) / (b - a))
const lerp = THREE.MathUtils.lerp

// Each part: assembled Y and exploded Y. Parts spread along the vertical axis.
type Part = { assembled: number; exploded: number }
const PARTS: Record<string, Part> = {
  base: { assembled: -1.1, exploded: -2.7 },
  board: { assembled: -0.7, exploded: -1.45 },
  core: { assembled: -0.15, exploded: -0.35 },
  driver: { assembled: 0.45, exploded: 0.95 },
  ring: { assembled: 0.92, exploded: 1.95 },
  shell: { assembled: 0, exploded: 3.4 },
}

function Hub({ scrollRef }: { scrollRef: Ref }) {
  const group = useRef<THREE.Group>(null)
  const baseRef = useRef<THREE.Group>(null)
  const boardRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Group>(null)
  const driverRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Group>(null)
  const shellRef = useRef<THREE.Group>(null)
  const shellMat = useRef<THREE.MeshStandardMaterial>(null)
  const ringMat = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((state) => {
    const p = scrollRef.current
    const t = state.clock.getElapsedTime()
    // deconstruct (0→0.45), hold, reconstruct (0.7→1)
    const explode = ease(range(p, 0, 0.45))
    const reassemble = ease(range(p, 0.7, 1))
    const e = explode * (1 - reassemble)

    const place = (g: THREE.Group | null, part: Part) => {
      if (g) g.position.y = lerp(part.assembled, part.exploded, e)
    }
    place(baseRef.current, PARTS.base)
    place(boardRef.current, PARTS.board)
    place(coreRef.current, PARTS.core)
    place(driverRef.current, PARTS.driver)
    place(ringRef.current, PARTS.ring)
    place(shellRef.current, PARTS.shell)

    if (shellMat.current) shellMat.current.opacity = 0.42 + e * 0.25
    if (ringMat.current) ringMat.current.emissiveIntensity = 0.7 + Math.sin(t * 1.6) * 0.3

    if (group.current) {
      group.current.rotation.y = t * 0.16
      group.current.rotation.x += (state.pointer.y * 0.1 - group.current.rotation.x) * 0.04
    }
  })

  return (
    <group ref={group} position={[0, 0.1, 0]}>
      {/* Base — matches the wide flat bottom */}
      <group ref={baseRef}>
        <mesh castShadow>
          <cylinderGeometry args={[0.82, 0.84, 0.2, 64]} />
          <meshStandardMaterial color="#C9D2D0" roughness={0.5} metalness={0.1} />
        </mesh>
      </group>

      {/* Sensor board */}
      <group ref={boardRef}>
        <mesh>
          <cylinderGeometry args={[0.62, 0.62, 0.07, 48]} />
          <meshStandardMaterial color="#2a3230" roughness={0.7} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.42, 0.05, Math.sin(a) * 0.42]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.6} />
            </mesh>
          )
        })}
      </group>

      {/* Edge-compute core */}
      <group ref={coreRef}>
        <mesh>
          <boxGeometry args={[0.5, 0.4, 0.5]} />
          <meshStandardMaterial color="#1b211f" roughness={0.4} metalness={0.5} />
        </mesh>
      </group>

      {/* Speaker driver */}
      <group ref={driverRef}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.42, 0.4, 48]} />
          <meshStandardMaterial color="#3a423f" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <coneGeometry args={[0.3, 0.12, 32]} />
          <meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.3} roughness={0.4} />
        </mesh>
      </group>

      {/* Mint sensing ring */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.6, 0.035, 24, 80]} />
          <meshStandardMaterial ref={ringMat} color={MINT} emissive={MINT} emissiveIntensity={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Outer ceramic shell — tapered cylinder: flat top & bottom, narrows up */}
      <group ref={shellRef}>
        <mesh>
          <cylinderGeometry args={[0.56, 0.86, 2.4, 64]} />
          <meshStandardMaterial ref={shellMat} color="#EEF1F0" roughness={0.35} metalness={0.05} transparent opacity={0.42} />
        </mesh>
      </group>
    </group>
  )
}

export default function SoylHubExploded({ scrollRef }: { scrollRef: Ref }) {
  return (
    <Canvas shadows camera={{ position: [0, 0.6, 7], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 9, 6]} intensity={1.5} castShadow />
      <directionalLight position={[-5, 3, -2]} intensity={0.5} color={MINT} />
      <Hub scrollRef={scrollRef} />
      <ContactShadows position={[0, -2.9, 0]} opacity={0.28} scale={12} blur={2.8} far={4} color="#4f6b66" />
    </Canvas>
  )
}
