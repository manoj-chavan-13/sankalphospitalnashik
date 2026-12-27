import { Component, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useInView, useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

class Safe extends Component {
  state = { error: false }
  static getDerivedStateFromError() { return { error: true } }
  render() { return this.state.error ? <div className="m-auto size-2/3 animate-liquid bg-gradient-to-br from-sky to-brand" /> : this.props.children }
}

/* studio reflections, generated locally (no HDR download) */
function Studio() {
  const { gl, scene, invalidate } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    invalidate()
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene, invalidate])
  return null
}

/* gentle float that follows the pointer */
function Rig({ children, spin = 0.25 }) {
  const g = useRef()
  const size = useThree((s) => s.viewport.width)
  useFrame(({ clock, pointer }, d) => {
    const t = clock.elapsedTime
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, Math.sin(t * spin) * 0.5 + pointer.x * 0.35, 3, d)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -pointer.y * 0.2, 3, d)
    g.current.position.y = Math.sin(t * 0.8) * 0.1
  })
  return <group scale={Math.min(1, size / 4.2)}><group ref={g}>{children}</group></group>
}

export function Stage({ children, className, camera = 7, label }) {
  const ref = useRef(null)
  const near = useInView(ref, { margin: '200px' })
  const reduce = useReducedMotion()
  return (
    <div ref={ref} className={className} role="img" aria-label={label}>
      {near && (
        <Safe>
          <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, camera], fov: 36 }} frameloop={reduce ? 'demand' : 'always'} gl={{ alpha: true, antialias: true }}>
            <Studio />
            <directionalLight position={[4, 5, 5]} intensity={1.6} />
            <directionalLight position={[-5, -2, 2]} intensity={1.2} color="#6f97ff" />
            {children}
          </Canvas>
        </Safe>
      )}
    </div>
  )
}

const chrome = <meshStandardMaterial color="#e8edf5" metalness={1} roughness={0.14} />
const V = (p) => new THREE.Vector3(...p)

function Tube({ points, r, children }) {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(V)), 120, r, 24), [points, r])
  return <mesh geometry={geo}>{children}</mesh>
}
const rubber = <meshPhysicalMaterial color="#13296b" roughness={0.38} clearcoat={0.7} clearcoatRoughness={0.3} />

const ears = [-1, 1].map((s) => ({
  metal: [[s * 0.28, 2.02, 0.35], [s * 0.55, 2.05, 0.1], [s * 0.78, 1.65, 0], [s * 0.72, 1.05, 0]],
  hose: [[s * 0.72, 1.05, 0], [s * 0.52, 0.45, 0], [s * 0.12, 0.08, 0], [0, -0.15, 0]],
  tip: [s * 0.28, 2.02, 0.35],
}))
const main = [[0, -0.1, 0], [-0.05, -0.75, 0], [-0.75, -1.35, 0.1], [-0.2, -2, 0.2], [0.75, -1.85, 0.3], [1.15, -1.15, 0.35], [1.15, -0.55, 0.35]]

function Stethoscope() {
  return (
    <group position={[-0.15, 0.05, 0]}>
      {ears.map((e, i) => (
        <group key={i}>
          <Tube points={e.metal} r={0.065}>{chrome}</Tube>
          <Tube points={e.hose} r={0.11}>{rubber}</Tube>
          <mesh position={e.tip} scale={[1, 0.85, 1.15]}><sphereGeometry args={[0.14, 32, 32]} />{rubber}</mesh>
        </group>
      ))}
      <Tube points={main} r={0.13}>{rubber}</Tube>
      <mesh position={[0, -0.15, 0]}><cylinderGeometry args={[0.17, 0.15, 0.32, 32]} />{chrome}</mesh>
      <group position={[1.15, -0.12, 0.35]}>
        <mesh position={[0, -0.45, 0]}><cylinderGeometry args={[0.1, 0.14, 0.3, 32]} />{chrome}</mesh>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh><cylinderGeometry args={[0.5, 0.42, 0.24, 64]} />{chrome}</mesh>
          <mesh position={[0, 0.125, 0]}><cylinderGeometry args={[0.4, 0.4, 0.02, 64]} /><meshPhysicalMaterial color="#cfe0ff" metalness={0.3} roughness={0.25} clearcoat={1} /></mesh>
          <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.45, 0.05, 24, 96]} />{rubber}</mesh>
        </group>
      </group>
    </group>
  )
}

/* biconcave red blood cells (Evans & Fung profile) */
function Cells() {
  const outline = useMemo(() => {
    const half = (sign) => Array.from({ length: 33 }, (_, i) => {
      const r = Math.sin((i / 32) * Math.PI / 2)
      return new THREE.Vector2(Math.max(r, 0.001), sign * 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.21 + 2 * r * r - 1.12 * r ** 4))
    })
    const g = new THREE.LatheGeometry([...half(-1), ...half(1).reverse().slice(1)], 64)
    g.computeVertexNormals()
    return g
  }, [])
  useEffect(() => () => outline.dispose(), [outline])
  const cells = useMemo(() => [[0, 0, 0.6, 1.25], [-2, 1.1, -1, 0.75], [1.9, 1.2, -0.6, 0.65], [1.8, -1.1, 0, 0.8], [-1.7, -1.2, 0.2, 0.55], [0.3, 1.8, -2, 0.6], [-0.4, -1.9, -1.4, 0.7], [3, 0.1, -2.2, 0.7], [-3, -0.1, -2, 0.6]], [])
  const g = useRef()
  useFrame((_, d) => g.current.children.forEach((c, i) => { c.rotation.x += d * (0.12 + i * 0.02); c.rotation.z += d * 0.1 }))
  return (
    <group ref={g}>
      {cells.map(([x, y, z, s], i) => (
        <mesh key={i} geometry={outline} position={[x, y, z]} scale={s} rotation={[i * 0.9 + 1, i * 0.4, i]}>
          <meshPhysicalMaterial color="#b3101f" roughness={0.33} clearcoat={0.5} sheen={1} sheenColor="#ff6b6b" side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

/* two-piece medicine capsule with a clear half full of granules */
function Capsule() {
  const beads = useMemo(() => {
    let n = 7
    const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 150 }, () => {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.58
      return { p: [Math.cos(a) * r, -0.05 - rnd() * 1.25, Math.sin(a) * r], c: ['#ffffff', '#2b63f6', '#9cbcff'][Math.floor(rnd() * 3)] }
    })
  }, [])
  const g = useRef()
  useFrame((_, d) => { g.current.rotation.y += d * 0.5 })
  return (
    <group rotation={[0.25, 0, -0.75]}>
      <group ref={g}>
        <group position={[0, 0.75, 0]}>
          <mesh><capsuleGeometry args={[0.76, 1.1, 24, 64]} /><meshPhysicalMaterial color="#1f55e8" roughness={0.12} clearcoat={1} /></mesh>
        </group>
        <group position={[0, -0.55, 0]}>
          <mesh><capsuleGeometry args={[0.73, 1.3, 24, 64]} /><meshPhysicalMaterial color="#ffffff" roughness={0.04} transparent opacity={0.22} clearcoat={1} depthWrite={false} /></mesh>
        </group>
        {beads.map((b, i) => <mesh key={i} position={b.p}><sphereGeometry args={[0.11, 16, 16]} /><meshPhysicalMaterial color={b.c} roughness={0.25} clearcoat={1} /></mesh>)}
      </group>
    </group>
  )
}

function Helix() {
  const { strands, rungs } = useMemo(() => {
    const at = (t, off) => [Math.cos(t * 0.95 + off) * 1.05, t * 0.4, Math.sin(t * 0.95 + off) * 1.05]
    const ts = Array.from({ length: 120 }, (_, i) => -5.5 + i * (11 / 119))
    return {
      strands: [0, Math.PI].map((o) => ts.map((t) => at(t, o))),
      rungs: Array.from({ length: 22 }, (_, i) => -5.2 + i * 0.495).map((t) => ({ y: t * 0.4, a: t * 0.95 })),
    }
  }, [])
  const g = useRef()
  useFrame((_, d) => { g.current.rotation.y += d * 0.45 })
  const col = ['#2b63f6', '#22b8cf', '#8b7cf6', '#e8edf5']
  return (
    <group rotation={[0, 0, 0.32]}>
      <group ref={g}>
        {strands.map((s, i) => <Tube key={i} points={s} r={0.11}>{chrome}</Tube>)}
        {rungs.map(({ y, a }, i) => (
          <group key={i} position={[0, y, 0]} rotation={[0, -a, 0]}>
            {[1, -1].map((s, k) => (
              <group key={s}>
                <mesh position={[s * 0.52, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.055, 0.055, 1, 16]} /><meshPhysicalMaterial color={col[(i + k * 2) % 4]} roughness={0.15} clearcoat={1} /></mesh>
                <mesh position={[s * 1.05, 0, 0]}><sphereGeometry args={[0.17, 32, 32]} /><meshPhysicalMaterial color={col[(i + k * 2) % 4]} roughness={0.1} clearcoat={1} /></mesh>
              </group>
            ))}
          </group>
        ))}
      </group>
    </group>
  )
}

const models = {
  stethoscope: [<Stethoscope />, 7.6, '3D stethoscope'],
  cells: [<Cells />, 7.5, '3D red blood cells'],
  capsule: [<Capsule />, 6.8, '3D medicine capsule'],
  dna: [<Helix />, 8.5, '3D DNA double helix'],
}
export function Model({ name, className }) {
  const [node, camera, label] = models[name]
  return <Stage className={className} camera={camera} label={label}><Rig>{node}</Rig></Stage>
}
