import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import type { Mesh } from 'three'
import { useScrollY } from '../hooks/useScrollY'

function WalletOrb() {
  const meshRef = useRef<Mesh>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const scrollY = useScrollY()

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  useFrame((_, delta) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x +=
      delta * 0.15 + (mouse.current.y * 0.4 - meshRef.current.rotation.x * 0.02) * delta
    meshRef.current.rotation.y +=
      delta * 0.2 + scrollY * 0.0006 + mouse.current.x * 0.4 * delta
  })

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={meshRef} args={[1.4, 128, 128]}>
        <MeshDistortMaterial
          color="#34d399"
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0.15}
          metalness={0.6}
        />
      </Sphere>
    </Float>
  )
}

function Scene3D() {
  return (
    <div className="relative h-[420px] w-full sm:h-[520px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/25 blur-[90px] sm:h-96 sm:w-96" />
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        className="relative"
        style={{ filter: 'blur(0.6px)' }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#34d399" />
        <pointLight position={[-5, -3, -5]} intensity={0.6} color="#22d3ee" />
        <Stars radius={40} depth={30} count={1500} factor={2} fade speed={1} />
        <WalletOrb />
      </Canvas>
    </div>
  )
}

export default Scene3D
