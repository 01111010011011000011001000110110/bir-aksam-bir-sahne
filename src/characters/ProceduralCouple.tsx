
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, MeshStandardMaterial } from 'three'

type PersonProps = {
  female?: boolean
  position: [number, number, number]
  walking?: boolean
  wave?: boolean
}

function Person({
  female = false,
  position,
  walking = false,
  wave = false
}: PersonProps) {
  const root = useRef<Group>(null)

  // These refs point to groups, not meshes.
  const leftLeg = useRef<Group>(null)
  const rightLeg = useRef<Group>(null)
  const leftArm = useRef<Group>(null)
  const rightArm = useRef<Group>(null)

  const skin = useMemo(
    () => new MeshStandardMaterial({
      color: '#efc6aa',
      roughness: 0.78
    }),
    []
  )

  const coat = useMemo(
    () => new MeshStandardMaterial({
      color: female ? '#d8c6a7' : '#18263b',
      roughness: 0.9
    }),
    [female]
  )

  const hair = useMemo(
    () => new MeshStandardMaterial({
      color: female ? '#2b1714' : '#241a18',
      roughness: 0.95
    }),
    [female]
  )

  const scarf = useMemo(
    () => new MeshStandardMaterial({
      color: female ? '#a88d78' : '#7c8795',
      roughness: 1
    }),
    [female]
  )

  useFrame(({ clock }) => {
    const t = clock.elapsedTime

    if (root.current) {
      root.current.position.y =
        position[1] + Math.sin(t * 1.5 + (female ? 0 : 1)) * 0.025
    }

    if (leftLeg.current && rightLeg.current) {
      const swing = walking ? Math.sin(t * 7) * 0.38 : 0
      leftLeg.current.rotation.x = swing
      rightLeg.current.rotation.x = -swing
    }

    if (leftArm.current) {
      leftArm.current.rotation.z = wave
        ? Math.sin(t * 5) * 0.42 - 0.5
        : Math.sin(t * 1.4) * 0.035
    }

    if (rightArm.current) {
      rightArm.current.rotation.z = wave
        ? -0.12
        : Math.sin(t * 1.4 + 1) * 0.035
    }
  })

  return (
    <group
      ref={root}
      position={position}
      scale={female ? 0.94 : 1}
    >
      {/* Coat torso */}
      <mesh position={[0, 1.42, 0]} material={coat} castShadow>
        <capsuleGeometry args={[0.34, 0.78, 6, 12]} />
      </mesh>

      <mesh position={[0, 1.02, 0]} material={coat} castShadow>
        <cylinderGeometry args={[0.32, 0.39, 0.48, 12]} />
      </mesh>

      {/* Neck and head */}
      <mesh position={[0, 1.99, 0]} material={skin}>
        <cylinderGeometry args={[0.105, 0.12, 0.22, 12]} />
      </mesh>

      <mesh position={[0, 2.25, 0]} material={skin} castShadow>
        <sphereGeometry args={[0.29, 24, 20]} />
      </mesh>

      {/* Facial features */}
      <mesh position={[-0.105, 2.29, 0.251]}>
        <sphereGeometry args={[0.027, 12, 10]} />
        <meshStandardMaterial color="#493126" />
      </mesh>

      <mesh position={[0.105, 2.29, 0.251]}>
        <sphereGeometry args={[0.027, 12, 10]} />
        <meshStandardMaterial color="#493126" />
      </mesh>

      <mesh position={[0, 2.20, 0.277]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshStandardMaterial color="#d99e82" />
      </mesh>

      <mesh position={[0, 2.12, 0.265]}>
        <boxGeometry args={[0.105, 0.018, 0.018]} />
        <meshStandardMaterial color="#9e514d" />
      </mesh>

      {/* Hair cap */}
      <mesh
        position={[0, 2.43, -0.005]}
        material={hair}
        scale={[1.02, 0.65, 1.02]}
      >
        <sphereGeometry args={[0.29, 20, 16]} />
      </mesh>

      {female && (
        <group>
          {Array.from({ length: 18 }, (_, i) => (
            <mesh
              key={i}
              position={[
                Math.sin(i * 2.4) * 0.27,
                2.35 + Math.cos(i * 1.7) * 0.12,
                Math.cos(i * 2.4) * 0.17
              ]}
              material={hair}
            >
              <sphereGeometry args={[0.105, 10, 8]} />
            </mesh>
          ))}

          {/* Glasses */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.105, 2.29, 0.28]}
              rotation={[0, 0, side * 0.05]}
            >
              <torusGeometry args={[0.075, 0.012, 8, 20]} />
              <meshStandardMaterial color="#111111" metalness={0.2} />
            </mesh>
          ))}

          <mesh position={[0, 2.29, 0.29]}>
            <boxGeometry args={[0.055, 0.012, 0.012]} />
            <meshStandardMaterial color="#111111" />
          </mesh>
        </group>
      )}

      {!female && (
        <mesh
          position={[0, 2.47, 0.13]}
          material={hair}
          scale={[0.95, 0.32, 0.65]}
        >
          <sphereGeometry args={[0.22, 16, 10]} />
        </mesh>
      )}

      {/* Scarf */}
      <mesh position={[0, 1.88, 0.03]} material={scarf}>
        <torusGeometry args={[0.17, 0.055, 8, 20]} />
      </mesh>

      {/* Arms */}
      <group ref={leftArm} position={[-0.38, 1.68, 0]}>
        <mesh position={[0, -0.25, 0]} material={coat} castShadow>
          <capsuleGeometry args={[0.105, 0.42, 5, 10]} />
        </mesh>
        <mesh position={[0, -0.51, 0.01]} material={skin}>
          <sphereGeometry args={[0.09, 12, 10]} />
        </mesh>
      </group>

      <group ref={rightArm} position={[0.38, 1.68, 0]}>
        <mesh position={[0, -0.25, 0]} material={coat} castShadow>
          <capsuleGeometry args={[0.105, 0.42, 5, 10]} />
        </mesh>
        <mesh position={[0, -0.51, 0.01]} material={skin}>
          <sphereGeometry args={[0.09, 12, 10]} />
        </mesh>
      </group>

      {/* Legs and boots */}
      <group ref={leftLeg} position={[-0.16, 0.83, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.13, 0.48, 5, 10]} />
          <meshStandardMaterial color="#252936" />
        </mesh>
        <mesh position={[0, -0.58, 0.07]}>
          <boxGeometry args={[0.22, 0.16, 0.36]} />
          <meshStandardMaterial color="#29231f" />
        </mesh>
      </group>

      <group ref={rightLeg} position={[0.16, 0.83, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.13, 0.48, 5, 10]} />
          <meshStandardMaterial color="#252936" />
        </mesh>
        <mesh position={[0, -0.58, 0.07]}>
          <boxGeometry args={[0.22, 0.16, 0.36]} />
          <meshStandardMaterial color="#29231f" />
        </mesh>
      </group>
    </group>
  )
}

export default function ProceduralCouple({
  walking = false,
  wave = false
}: {
  walking?: boolean
  wave?: boolean
}) {
  return (
    <group>
      <Person
        female
        position={[-0.72, 0, 0]}
        walking={walking}
        wave={wave}
      />

      <Person
        position={[0.72, 0, 0]}
        walking={walking}
        wave={wave}
      />
    </group>
  )
}
