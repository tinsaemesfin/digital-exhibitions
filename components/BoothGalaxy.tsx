'use client'

import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, Html, OrbitControls, Stars } from '@react-three/drei'
import { useRouter } from 'next/navigation'

type BoothGalaxyProps = {
  eventId: string
  booths: {
    id: string
    title: string
    tagline?: string | null
    booth_status?: string | null
    exhibitor_profiles?: {
      company_name?: string | null
    }
  }[]
}

const palette = ['#8c52ff', '#36f6ff', '#ff8ff0', '#5dffb1', '#ffb454', '#4dbbff']

export default function BoothGalaxy({ eventId, booths }: BoothGalaxyProps) {
  const nodes = useMemo(
    () =>
      booths.map((booth, index) => {
        const angle = (index / Math.max(booths.length, 1)) * Math.PI * 2
        const radius = 7
        return {
          booth,
          position: [Math.cos(angle) * radius, Math.sin(angle * 1.5) * 1.5 + 1.5, Math.sin(angle) * radius] as [
            number,
            number,
            number,
          ],
          color: palette[index % palette.length],
        }
      }),
    [booths],
  )

  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0b031d]/90 to-[#01030f]/30 shadow-[0_25px_70px_rgba(4,2,24,0.55)]">
      <Canvas camera={{ position: [0, 6, 12], fov: 45 }} dpr={[1, 1.5]} gl={{ powerPreference: 'high-performance' }}>
        <color attach="background" args={['#020312']} />
        <ambientLight intensity={0.75} />
        <pointLight position={[0, 10, 8]} intensity={1.2} color="#8c52ff" />
        <pointLight position={[0, -10, -5]} intensity={0.6} color="#36f6ff" />
        <Stars radius={80} depth={40} factor={4} saturation={0} fade speed={1} />
        <OrbitControls enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={(3 * Math.PI) / 4} />
        <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.9}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0, 9.8, 64]} />
            <meshBasicMaterial color="#301564" transparent opacity={0.2} />
          </mesh>
        </Float>
        {nodes.map(({ booth, position, color }) => (
          <BoothOrb key={booth.id} booth={booth} position={position} color={color} eventId={eventId} />
        ))}
      </Canvas>
      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-white/5" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#02020a]/80" />
    </div>
  )
}

function BoothOrb({
  booth,
  position,
  color,
  eventId,
}: {
  booth: BoothGalaxyProps['booths'][number]
  position: [number, number, number]
  color: string
  eventId: string
}) {
  const router = useRouter()
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={1.2} rotationIntensity={hovered ? 1.2 : 0.4} floatIntensity={0.8}>
      <mesh
        position={position}
        scale={hovered ? 1.3 : 1}
        onPointerOver={(event) => {
          event.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={() => router.push(`/events/${eventId}/booth/${booth.id}`)}
        className="cursor-pointer"
      >
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.9 : 0.6}
          metalness={0.35}
          roughness={0.2}
        />
      </mesh>
      <Html position={[position[0], position[1] + (hovered ? 1.9 : 1.4), position[2]]} center>
        <div className="cursor-pointer rounded-full border border-white/15 bg-black/70 px-4 py-1 text-xs uppercase tracking-wide text-white/90 backdrop-blur">
          {booth.title}
        </div>
        {booth.tagline && (
          <p className="mt-2 max-w-[10rem] text-center text-[11px] text-white/70">{booth.tagline}</p>
        )}
      </Html>
    </Float>
  )
}

