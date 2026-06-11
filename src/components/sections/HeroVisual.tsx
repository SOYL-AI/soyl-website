'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

// The brand mark as the hero: the SOYL AI logo sits as a glowing medallion with
// fine mint orbital rings sweeping around it. Logo-forward, premium, in motion —
// no generic wireframe AI orb.

const MINT = '#AFD0CC'

function makeGlowTexture() {
  const size = 256
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(175,208,204,0.55)')
  g.addColorStop(0.3, 'rgba(175,208,204,0.22)')
  g.addColorStop(1, 'rgba(175,208,204,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}

function LogoMark() {
  const tex = useTexture('/images/logo.png')
  const glow = useMemo(() => makeGlowTexture(), [])
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!group.current) return
    // Gentle dimensional sway + subtle pointer parallax; stays legible.
    group.current.rotation.y = Math.sin(t * 0.3) * 0.26 + state.pointer.x * 0.15
    group.current.rotation.x = Math.sin(t * 0.22) * 0.07 + state.pointer.y * 0.1
  })

  return (
    <group ref={group}>
      {/* soft mint glow behind the mark */}
      <sprite scale={[8, 8, 1]} position={[0, 0, -1]}>
        <spriteMaterial map={glow} transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {/* dark backing disc so the full emblem reads as a medallion */}
      <mesh position={[0, 0, -0.06]}>
        <circleGeometry args={[1.95, 64]} />
        <meshBasicMaterial color="#0b1318" transparent opacity={0.92} />
      </mesh>
      {/* mint rim */}
      <mesh position={[0, 0, -0.05]}>
        <ringGeometry args={[1.95, 2.03, 80]} />
        <meshBasicMaterial color={MINT} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      {/* the logo */}
      <mesh>
        <planeGeometry args={[3.7, 3.7]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  )
}

function OrbitRings() {
  const r1 = useRef<THREE.Group>(null)
  const r2 = useRef<THREE.Group>(null)
  const r3 = useRef<THREE.Group>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (r1.current) {
      r1.current.rotation.x = 1.15
      r1.current.rotation.y = t * 0.25
    }
    if (r2.current) {
      r2.current.rotation.x = 0.55
      r2.current.rotation.z = 0.4
      r2.current.rotation.y = -t * 0.18 + 1
    }
    if (r3.current) {
      r3.current.rotation.x = 1.5
      r3.current.rotation.y = t * 0.12 + 2
    }
  })

  return (
    <>
      <group ref={r1}>
        <mesh>
          <torusGeometry args={[2.7, 0.008, 16, 140]} />
          <meshBasicMaterial color={MINT} transparent opacity={0.4} />
        </mesh>
      </group>
      <group ref={r2}>
        <mesh>
          <torusGeometry args={[3.1, 0.006, 16, 140]} />
          <meshBasicMaterial color={MINT} transparent opacity={0.28} />
        </mesh>
      </group>
      <group ref={r3}>
        <mesh>
          <torusGeometry args={[2.45, 0.006, 16, 140]} />
          <meshBasicMaterial color={MINT} transparent opacity={0.3} />
        </mesh>
      </group>
    </>
  )
}

export default function HeroVisual() {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 13], fov: 45 }} dpr={[1, 1.75]} className="w-full h-full">
        <Suspense fallback={null}>
          <LogoMark />
        </Suspense>
        <OrbitRings />
      </Canvas>
    </div>
  )
}
