'use client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// A premium in-room device, rendered as soft product photography on a light
// (pearl) stage. It rotates slowly and emits gentle ground ripples — the room
// "sensing". Industrial-design language, calm motion, no gimmicks.

const MINT = '#AFD0CC'

function Ripple({ delay }: { delay: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const mat = useRef<THREE.MeshBasicMaterial>(null)
  useFrame((state) => {
    if (!ref.current || !mat.current) return
    // 4s loop, phase-offset by delay.
    const t = (state.clock.getElapsedTime() + delay) % 4
    const p = t / 4
    const s = 0.6 + p * 3.4
    ref.current.scale.set(s, s, s)
    mat.current.opacity = (1 - p) * 0.28
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]}>
      <ringGeometry args={[0.92, 1.0, 64]} />
      <meshBasicMaterial ref={mat} color={MINT} transparent opacity={0} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Device() {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = t * 0.22
      // subtle parallax tilt toward pointer
      group.current.rotation.x += (state.pointer.y * 0.12 - group.current.rotation.x) * 0.05
    }
    if (ring.current) ring.current.emissiveIntensity = 0.7 + Math.sin(t * 1.6) * 0.35
  })

  return (
    <group ref={group} position={[0, 0.05, 0]}>
      {/* Body — tapered ceramic cylinder: flat top & bottom, narrowing upward */}
      <mesh castShadow>
        <cylinderGeometry args={[0.56, 0.86, 2.2, 64]} />
        <meshStandardMaterial color="#EEF1F0" roughness={0.45} metalness={0.08} />
      </mesh>
      {/* Mint light ring near the top */}
      <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.032, 24, 80]} />
        <meshStandardMaterial ref={ring} color={MINT} emissive={MINT} emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
      {/* Speaker/sensor seam near the base */}
      <mesh position={[0, -0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.81, 0.012, 16, 80]} />
        <meshStandardMaterial color="#C9D2D0" roughness={0.6} />
      </mesh>
    </group>
  )
}

export default function SoylHubDevice() {
  return (
    <div className="w-full h-full">
      <Canvas shadows camera={{ position: [0, 1.2, 6], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
        {/* Soft product-studio lighting on a light stage */}
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 8, 5]} intensity={1.6} castShadow />
        <directionalLight position={[-5, 3, -2]} intensity={0.5} color={MINT} />
        <Device />
        <Ripple delay={0} />
        <Ripple delay={1.33} />
        <Ripple delay={2.66} />
        <ContactShadows position={[0, -1.05, 0]} opacity={0.32} scale={10} blur={2.6} far={3.5} color="#4f6b66" />
      </Canvas>
    </div>
  )
}
