'use client'
import { useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Line, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

// 3D MOMENT #2 — The Butler AI journey.
// A stylized editorial scene (not photorealistic, not cartoonish): a guest's
// room with a QR card, a phone that rises, and a request that travels through
// the system — Butler → Operations → Staff → PMS — then returns confirmed.
// Camera and elements are choreographed entirely by scroll progress (0→1).
// Every component reads the live scroll ref inside its own useFrame — no
// React re-renders per frame.

const MINT = '#AFD0CC'
const OBSIDIAN = '#030709'

const ease = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const range = (x: number, a: number, b: number) => clamp01((x - a) / (b - a))

type Ref = MutableRefObject<number>

// Soft radial glow texture for additive light halos (client-only).
function makeGlowTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(175,208,204,0.95)')
  g.addColorStop(0.25, 'rgba(175,208,204,0.35)')
  g.addColorStop(1, 'rgba(175,208,204,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}

// The pipeline the request travels through (after leaving the phone).
const STATIONS: [number, number, number][] = [
  [-3.0, 1.4, 0], // Butler
  [-1.0, 2.0, -1], // Operations
  [1.2, 1.6, -1.5], // Staff
  [3.2, 1.0, -1], // PMS
]

function Room() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#0a1013" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[0, 2.4, -4.2]}>
        <planeGeometry args={[24, 12]} />
        <meshStandardMaterial color="#0b1114" roughness={1} metalness={0} />
      </mesh>
      <RoundedBox args={[4.2, 0.8, 3]} radius={0.12} smoothness={3} position={[-2.4, -1.1, -1.4]}>
        <meshStandardMaterial color="#11181b" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[4.2, 1.4, 0.25]} radius={0.08} smoothness={3} position={[-2.4, -0.4, -2.85]}>
        <meshStandardMaterial color="#0e1417" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[1.1, 1, 1.1]} radius={0.06} smoothness={3} position={[0.5, -1.0, -1.4]}>
        <meshStandardMaterial color="#12191c" roughness={0.85} />
      </RoundedBox>
    </group>
  )
}

function QrCard({ scrollRef }: { scrollRef: Ref }) {
  const glow = useRef<THREE.MeshStandardMaterial>(null)
  const cells = useMemo(() => {
    const out: [number, number][] = []
    for (let x = 0; x < 5; x++) {
      for (let y = 0; y < 5; y++) {
        const s = Math.sin(x * 12.9 + y * 78.2) * 43758.5
        if (s - Math.floor(s) > 0.45) out.push([x, y])
      }
    }
    return out
  }, [])

  useFrame(() => {
    if (glow.current) {
      const p = scrollRef.current
      glow.current.emissiveIntensity = 0.4 + Math.sin(clamp01(p / 0.3) * Math.PI) * 0.7
    }
  })

  return (
    <group position={[0.5, -0.46, -1.2]} rotation={[-Math.PI / 2.2, 0, 0]}>
      <RoundedBox args={[0.62, 0.62, 0.04]} radius={0.03} smoothness={2}>
        <meshStandardMaterial color="#0c1215" roughness={0.6} />
      </RoundedBox>
      {cells.map(([x, y], i) => (
        <mesh key={i} position={[(x - 2) * 0.1, (y - 2) * 0.1, 0.03]}>
          <boxGeometry args={[0.08, 0.08, 0.01]} />
          <meshStandardMaterial ref={i === 0 ? glow : undefined} color={MINT} emissive={MINT} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

function Phone({ scrollRef }: { scrollRef: Ref }) {
  const ref = useRef<THREE.Group>(null)
  const screen = useRef<THREE.MeshStandardMaterial>(null)

  useFrame(() => {
    if (!ref.current) return
    const p = scrollRef.current
    const rise = ease(range(p, 0.18, 0.4))
    ref.current.position.set(0.5, -0.3 + rise * 1.5, -1.1 + rise * 0.5)
    ref.current.rotation.x = (1 - rise) * -1.1
    ref.current.scale.setScalar(0.6 + rise * 0.4)
    if (screen.current) {
      const on = ease(range(p, 0.28, 0.45))
      const confirm = ease(range(p, 0.86, 1))
      screen.current.emissiveIntensity = on * 0.9 + confirm * 0.9
    }
  })

  return (
    <group ref={ref}>
      <RoundedBox args={[0.95, 1.9, 0.1]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color="#05090b" roughness={0.4} metalness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[0.82, 1.74]} />
        <meshStandardMaterial ref={screen} color="#0a1417" emissive={MINT} emissiveIntensity={0} />
      </mesh>
      <mesh position={[0, 0.55, 0.07]}>
        <planeGeometry args={[0.6, 0.12]} />
        <meshBasicMaterial color={MINT} transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 0.2, 0.07]}>
        <planeGeometry args={[0.6, 0.36]} />
        <meshBasicMaterial color={MINT} transparent opacity={0.18} />
      </mesh>
    </group>
  )
}

function Pipeline({ scrollRef }: { scrollRef: Ref }) {
  const tokenGroup = useRef<THREE.Group>(null)
  const lineRef = useRef<{ material: THREE.Material & { opacity: number } } | null>(null)
  const stationsRef = useRef<(THREE.Group | null)[]>([])
  const spinRef = useRef<(THREE.Mesh | null)[]>([])
  const glow = useMemo(() => makeGlowTexture(), [])

  const phonePos = useMemo(() => new THREE.Vector3(0.5, 1.2, -0.6), [])
  const waypoints = useMemo(
    () => [phonePos, ...STATIONS.map((s) => new THREE.Vector3(...s))],
    [phonePos],
  )
  const linePoints = useMemo(() => waypoints.map((v) => v.clone()), [waypoints])

  useFrame((state) => {
    const p = scrollRef.current
    const t = state.clock.getElapsedTime()
    const reveal = ease(range(p, 0.42, 0.55))
    if (lineRef.current) lineRef.current.material.opacity = reveal * 0.45
    stationsRef.current.forEach((g, i) => {
      if (!g) return
      g.scale.setScalar(reveal)
      // gentle idle float, phase-offset per station
      g.position.y = STATIONS[i][1] + Math.sin(t * 1.1 + i * 1.3) * 0.06 * reveal
    })
    spinRef.current.forEach((m, i) => {
      if (m) m.rotation.y = m.rotation.x = t * 0.4 + i
    })

    if (tokenGroup.current) {
      const out = range(p, 0.5, 0.86)
      const back = range(p, 0.86, 1)
      const along = out * (1 - back)
      const seg = along * (waypoints.length - 1)
      const i = Math.min(waypoints.length - 2, Math.floor(seg))
      const f = seg - i
      const pos = waypoints[i].clone().lerp(waypoints[i + 1], ease(f))
      tokenGroup.current.position.copy(pos)
      const visible = out > 0.001 ? 1 : 0
      tokenGroup.current.scale.setScalar(visible)
    }
  })

  return (
    <group>
      <Line ref={lineRef as never} points={linePoints} color={MINT} lineWidth={1.1} transparent opacity={0} dashed dashSize={0.18} gapSize={0.12} />
      {STATIONS.map((s, i) => (
        <group
          key={i}
          position={s}
          scale={0}
          ref={(el) => {
            stationsRef.current[i] = el
          }}
        >
          {/* soft glow halo */}
          <sprite scale={[1.7, 1.7, 1.7]}>
            <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.7} />
          </sprite>
          <mesh
            ref={(el) => {
              spinRef.current[i] = el
            }}
          >
            <icosahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial color={OBSIDIAN} emissive={MINT} emissiveIntensity={0.4} roughness={0.25} metalness={0.7} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.46, 0]} />
            <meshBasicMaterial color={MINT} wireframe transparent opacity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Request token + its glow */}
      <group ref={tokenGroup} scale={0}>
        <sprite scale={[0.9, 0.9, 0.9]}>
          <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.9} />
        </sprite>
        <mesh>
          <sphereGeometry args={[0.12, 18, 18]} />
          <meshBasicMaterial color="#F8FCFD" />
        </mesh>
      </group>
    </group>
  )
}

function Rig({ scrollRef }: { scrollRef: Ref }) {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(0.5, -0.4, -1.2), [])
  const desired = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    const p = scrollRef.current
    const intro = ease(range(p, 0, 0.42))
    const wide = ease(range(p, 0.42, 0.7))
    const ret = ease(range(p, 0.86, 1))

    const camY = THREE.MathUtils.lerp(0.2, 2.2, intro) + wide * 1.0 - ret * 0.6
    const camZ = THREE.MathUtils.lerp(3.2, 4.6, intro) + wide * 3.2 - ret * 1.4
    desired.set(0.5, camY, camZ)
    camera.position.lerp(desired, 0.08)

    const ty = THREE.MathUtils.lerp(-0.4, 1.5, intro) + wide * 0.2 - ret * 0.8
    const tz = THREE.MathUtils.lerp(-1.2, -1.0, wide)
    desiredTarget.set(THREE.MathUtils.lerp(0.5, 0.4, wide), ty, tz)
    target.lerp(desiredTarget, 0.08)
    camera.lookAt(target)
  })
  return null
}

export default function ButlerJourney({ scrollRef }: { scrollRef: Ref }) {
  return (
    <Canvas camera={{ position: [0.5, 0.2, 3.2], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
      <color attach="background" args={[OBSIDIAN]} />
      <fog attach="fog" args={[OBSIDIAN, 7, 22]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 8, 4]} intensity={1.5} color={MINT} />
      <directionalLight position={[-6, 4, -2]} intensity={0.6} />
      <pointLight position={[0.5, 1, 0]} intensity={2.2} color={MINT} distance={6} />
      {/* Warm bedside accent for editorial hotel-room realism */}
      <pointLight position={[0.5, -0.2, -1.2]} intensity={1.1} color="#E8C9A0" distance={4} />
      <Rig scrollRef={scrollRef} />
      <Room />
      <QrCard scrollRef={scrollRef} />
      <Phone scrollRef={scrollRef} />
      <Pipeline scrollRef={scrollRef} />
    </Canvas>
  )
}
