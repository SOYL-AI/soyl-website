'use client'
import { useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

// 3D MOMENT #1 — The SOYL AI vision.
// A calm constellation of life moments rendered as soft points of light. As the
// user scrolls, scattered moments connect, context accumulates, and one pathway
// lights up into Butler AI. Glowing nodes (not plastic spheres) + faint links +
// depth fog give it an elegant, expensive feel.

const MINT = '#AFD0CC'
const NODE_COUNT = 34

// Soft radial glow sprite texture (client-only).
function makeGlowTexture() {
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(216,238,234,1)')
  g.addColorStop(0.2, 'rgba(175,208,204,0.6)')
  g.addColorStop(1, 'rgba(175,208,204,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}

// Deterministic pseudo-random so the layout is stable across renders/SSR seeds.
function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

type NodeDef = { pos: THREE.Vector3; scale: number }

function buildNodes(): NodeDef[] {
  const nodes: NodeDef[] = []
  for (let i = 0; i < NODE_COUNT; i++) {
    const r = 3.2 + seeded(i * 3.1) * 3.6
    const theta = seeded(i * 1.7) * Math.PI * 2
    const phi = Math.acos(2 * seeded(i * 2.3) - 1)
    nodes.push({
      pos: new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.7,
        r * Math.cos(phi) * 0.6,
      ),
      scale: 0.5 + seeded(i * 5.9) * 0.7,
    })
  }
  return nodes
}

function buildConnections(nodes: NodeDef[]) {
  const pairs: [number, number][] = []
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].pos.distanceTo(nodes[j].pos) < 2.9) pairs.push([i, j])
    }
  }
  return pairs
}

const HIGHLIGHT_PATH = [2, 9, 17, 24, 30]

function Scene({ scrollRef }: { scrollRef: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null)
  const nodes = useMemo(() => buildNodes(), [])
  const connections = useMemo(() => buildConnections(nodes), [nodes])
  const glow = useMemo(() => makeGlowTexture(), [])
  const nodeRefs = useRef<(THREE.Sprite | null)[]>([])

  const webGeometry = useMemo(() => {
    const positions: number[] = []
    connections.forEach(([a, b]) => {
      positions.push(nodes[a].pos.x, nodes[a].pos.y, nodes[a].pos.z)
      positions.push(nodes[b].pos.x, nodes[b].pos.y, nodes[b].pos.z)
    })
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geo
  }, [connections, nodes])

  const webMat = useRef<THREE.LineBasicMaterial>(null)
  const highlightPoints = useMemo(() => HIGHLIGHT_PATH.map((i) => nodes[i].pos.clone()), [nodes])
  const focal = highlightPoints[highlightPoints.length - 1]
  const focalRef = useRef<THREE.Sprite>(null)
  const highlightRef = useRef<{ material: THREE.Material & { opacity: number } }>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const p = scrollRef.current

    if (group.current) {
      group.current.rotation.y = t * 0.04 + p * 0.5
      group.current.rotation.x = Math.sin(t * 0.1) * 0.06
      group.current.scale.setScalar(1 - p * 0.1)
    }

    if (webMat.current) webMat.current.opacity = 0.05 + p * 0.18

    nodeRefs.current.forEach((sprite, i) => {
      if (!sprite) return
      const breathe = 0.85 + Math.sin(t * 0.8 + i) * 0.15
      const isPath = HIGHLIGHT_PATH.includes(i)
      const base = nodes[i].scale * (isPath ? 0.95 : 0.62)
      sprite.scale.setScalar(base * breathe)
      const mat = sprite.material as THREE.SpriteMaterial
      mat.opacity = isPath ? 0.55 + p * 0.45 : 0.32 + p * 0.14
    })

    if (highlightRef.current) {
      highlightRef.current.material.opacity = Math.max(0, (p - 0.15) / 0.85)
    }

    if (focalRef.current) {
      const grow = 1.1 + Math.max(0, p - 0.3) * 1.4
      const pulse = 1 + Math.sin(t * 2) * 0.08 * p
      focalRef.current.scale.setScalar(grow * pulse)
    }
  })

  return (
    <group ref={group}>
      {/* Faint web of connections */}
      <lineSegments geometry={webGeometry}>
        <lineBasicMaterial ref={webMat} color={MINT} transparent opacity={0.05} />
      </lineSegments>

      {/* Life-moment nodes — soft points of light */}
      {nodes.map((n, i) => (
        <sprite
          key={i}
          position={n.pos}
          ref={(el) => {
            nodeRefs.current[i] = el
          }}
        >
          <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.32} />
        </sprite>
      ))}

      {/* Highlighted pathway → Butler AI */}
      <Line ref={highlightRef as never} points={highlightPoints} color={MINT} lineWidth={1.5} transparent opacity={0} />

      {/* Focal Butler node — the brightest light */}
      <sprite ref={focalRef} position={focal} scale={1.1}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.95} />
      </sprite>
    </group>
  )
}

export default function LifeConstellation({ scrollRef }: { scrollRef: MutableRefObject<number> }) {
  return (
    <Canvas camera={{ position: [0, 0, 12], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
      <fog attach="fog" args={['#030709', 9, 19]} />
      <Scene scrollRef={scrollRef} />
    </Canvas>
  )
}
