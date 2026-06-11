'use client'
import { useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// A living knowledge graph. Domains of a life — files, conversations, tasks,
// projects, memories, preferences, context — start scattered and, as the user
// scrolls, connect into an increasingly dense web around a central intelligence.
// Connectivity grows in tiers; the centre brightens. Intelligence from context.

const MINT = '#AFD0CC'
type Ref = MutableRefObject<number>
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function seeded(n: number) {
  const x = Math.sin(n * 91.7 + 47.3) * 43758.5453
  return x - Math.floor(x)
}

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

const CLUSTERS = 7
const PER_CLUSTER = 3

function buildGraph() {
  const nodes: THREE.Vector3[] = []
  const clusterCenters: THREE.Vector3[] = []
  // Fibonacci-ish distribution of cluster centres on a sphere.
  for (let c = 0; c < CLUSTERS; c++) {
    const phi = Math.acos(1 - (2 * (c + 0.5)) / CLUSTERS)
    const theta = Math.PI * (1 + Math.sqrt(5)) * c
    const r = 3.4
    const center = new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi) * 0.8,
      r * Math.sin(phi) * Math.sin(theta),
    )
    clusterCenters.push(center)
    for (let i = 0; i < PER_CLUSTER; i++) {
      const off = new THREE.Vector3(
        (seeded(c * 10 + i) - 0.5) * 1.4,
        (seeded(c * 10 + i + 99) - 0.5) * 1.4,
        (seeded(c * 10 + i + 199) - 0.5) * 1.4,
      )
      nodes.push(center.clone().add(off))
    }
  }

  // Edges bucketed into 3 reveal tiers.
  const tiers: [number, number][][] = [[], [], []]
  // Tier 0: intra-cluster + cluster→centre (the "self").
  for (let c = 0; c < CLUSTERS; c++) {
    const baseIdx = c * PER_CLUSTER
    for (let i = 0; i < PER_CLUSTER; i++) {
      for (let j = i + 1; j < PER_CLUSTER; j++) {
        if (seeded(c * 50 + i * 7 + j) > 0.4) tiers[0].push([baseIdx + i, baseIdx + j])
      }
    }
  }
  // Tier 1 + 2: cross-cluster links (adjacent then far), growing density.
  for (let a = 0; a < nodes.length; a++) {
    for (let b = a + 1; b < nodes.length; b++) {
      const sameCluster = Math.floor(a / PER_CLUSTER) === Math.floor(b / PER_CLUSTER)
      if (sameCluster) continue
      const d = nodes[a].distanceTo(nodes[b])
      const s = seeded(a * 131 + b)
      if (d < 4.2 && s > 0.78) tiers[1].push([a, b])
      else if (d < 6 && s > 0.9) tiers[2].push([a, b])
    }
  }
  return { nodes, clusterCenters, tiers }
}

function tierGeometry(nodes: THREE.Vector3[], edges: [number, number][], center?: THREE.Vector3) {
  const pos: number[] = []
  edges.forEach(([a, b]) => {
    pos.push(nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z)
  })
  // Tier 0 also links each cluster's first node to the centre.
  if (center) {
    for (let c = 0; c < CLUSTERS; c++) {
      const n = nodes[c * PER_CLUSTER]
      pos.push(n.x, n.y, n.z, center.x, center.y, center.z)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  return geo
}

function Scene({ scrollRef }: { scrollRef: Ref }) {
  const group = useRef<THREE.Group>(null)
  const glow = useMemo(() => makeGlowTexture(), [])
  const { nodes, tiers } = useMemo(() => buildGraph(), [])
  const center = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  const geo0 = useMemo(() => tierGeometry(nodes, tiers[0], center), [nodes, tiers, center])
  const geo1 = useMemo(() => tierGeometry(nodes, tiers[1]), [nodes, tiers])
  const geo2 = useMemo(() => tierGeometry(nodes, tiers[2]), [nodes, tiers])

  const m0 = useRef<THREE.LineBasicMaterial>(null)
  const m1 = useRef<THREE.LineBasicMaterial>(null)
  const m2 = useRef<THREE.LineBasicMaterial>(null)
  const centerRef = useRef<THREE.Sprite>(null)
  const nodeRefs = useRef<(THREE.Sprite | null)[]>([])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const p = scrollRef.current
    if (group.current) {
      group.current.rotation.y = t * 0.05 + p * 0.6
      group.current.rotation.x = Math.sin(t * 0.08) * 0.05
    }
    // Connectivity grows in tiers as scroll advances (kept calm/subtle).
    if (m0.current) m0.current.opacity = 0.08 + clamp01(p / 0.3) * 0.15
    if (m1.current) m1.current.opacity = clamp01((p - 0.3) / 0.35) * 0.13
    if (m2.current) m2.current.opacity = clamp01((p - 0.6) / 0.4) * 0.1

    nodeRefs.current.forEach((s, i) => {
      if (!s) return
      const breathe = 0.85 + Math.sin(t * 0.7 + i) * 0.15
      s.scale.setScalar(0.42 * breathe)
      ;(s.material as THREE.SpriteMaterial).opacity = 0.26 + p * 0.2
    })
    if (centerRef.current) {
      const grow = 0.7 + p * 1.6
      centerRef.current.scale.setScalar(grow * (1 + Math.sin(t * 2) * 0.06 * p))
    }
  })

  return (
    <group ref={group} position={[1.9, 0, 0]}>
      <lineSegments geometry={geo0}>
        <lineBasicMaterial ref={m0} color={MINT} transparent opacity={0.1} />
      </lineSegments>
      <lineSegments geometry={geo1}>
        <lineBasicMaterial ref={m1} color={MINT} transparent opacity={0} />
      </lineSegments>
      <lineSegments geometry={geo2}>
        <lineBasicMaterial ref={m2} color={MINT} transparent opacity={0} />
      </lineSegments>

      {nodes.map((n, i) => (
        <sprite
          key={i}
          position={n}
          ref={(el) => {
            nodeRefs.current[i] = el
          }}
        >
          <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.35} />
        </sprite>
      ))}

      {/* Central intelligence */}
      <sprite ref={centerRef} position={center} scale={0.7}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.95} />
      </sprite>
    </group>
  )
}

export default function AiDeskGraph({ scrollRef }: { scrollRef: Ref }) {
  return (
    <Canvas camera={{ position: [0, 0, 11], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true }}>
      <fog attach="fog" args={['#030709', 8, 20]} />
      <Scene scrollRef={scrollRef} />
    </Canvas>
  )
}
