
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'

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
  wave = false,
}: PersonProps) {
  const root = useRef<Group>(null)
  const leftArm = useRef<Group>(null)
  const rightArm = useRef<Group>(null)
  const leftLeg = useRef<Group>(null)
  const rightLeg = useRef<Group>(null)

  const materials = useMemo(() => ({
    skin: '#f2c6aa',
    skinShadow: '#d99f86',
    hair: female ? '#38201e' : '#211d25',
    hairLight: female ? '#56302a' : '#39303a',
    coat: female ? '#ead8d0' : '#27354c',
    coatDark: female ? '#b98e83' : '#172338',
    accent: female ? '#b77d83' : '#a9b8c9',
    trousers: female ? '#493a43' : '#303747',
    shoes: '#29232a',
    eye: '#38252a',
  }), [female])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime

    if (root.current) {
      root.current.position.y =
        position[1] + Math.sin(t * 1.5 + (female ? 0 : 1)) * 0.018
    }

    const step = walking ? Math.sin(t * 6) * 0.35 : 0

    if (leftLeg.current) leftLeg.current.rotation.x = step
    if (rightLeg.current) rightLeg.current.rotation.x = -step

    if (leftArm.current) {
      leftArm.current.rotation.z = wave
        ? Math.sin(t * 4) * 0.3 - 0.55
        : Math.sin(t * 1.5) * 0.025
    }

    if (rightArm.current) {
      rightArm.current.rotation.z = Math.sin(t * 1.5 + 1) * 0.025
    }
  })

  return (
    <group ref={root} position={position} scale={female ? 0.96 : 1}>
      {/* Body */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <capsuleGeometry args={[0.29, 0.65, 8, 16]} />
        <meshStandardMaterial color={materials.coat} roughness={0.8} />
      </mesh>

      <mesh position={[0, 1.08, 0]} castShadow>
        <cylinderGeometry args={[0.29, 0.34, 0.35, 24]} />
        <meshStandardMaterial color={materials.coatDark} roughness={0.85} />
      </mesh>

      {/* Female coat detail */}
      {female && (
        <>
          <mesh position={[0, 1.05, 0.02]}>
            <coneGeometry args={[0.43, 0.55, 24]} />
            <meshStandardMaterial color="#d6b9b0" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.48, 0.285]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#a77c71" />
          </mesh>
        </>
      )}

      {/* Neck */}
      <mesh position={[0, 1.87, 0]}>
        <cylinderGeometry args={[0.09, 0.105, 0.22, 16]} />
        <meshStandardMaterial color={materials.skin} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 2.13, 0]} castShadow>
        <sphereGeometry args={[0.275, 32, 32]} />
        <meshStandardMaterial
          color={materials.skin}
          roughness={0.72}
        />
      </mesh>

      {/* Ears */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.265, 2.12, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={materials.skinShadow} />
        </mesh>
      ))}

      {/* Eyes */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.105, 2.16, 0.235]}>
          <mesh>
            <sphereGeometry args={[0.043, 16, 16]} />
            <meshStandardMaterial color="#fffaf5" />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <sphereGeometry args={[0.026, 16, 16]} />
            <meshStandardMaterial color={materials.eye} />
          </mesh>
          <mesh position={[0.008, 0.012, 0.055]}>
            <sphereGeometry args={[0.008, 8, 8]} />
            <meshBasicMaterial color="white" />
          </mesh>
        </group>
      ))}

      {/* Eyebrows */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.105, 2.225, 0.245]}
          rotation={[0, 0, side * -0.08]}
        >
          <boxGeometry args={[0.085, 0.014, 0.018]} />
          <meshStandardMaterial color={materials.hair} />
        </mesh>
      ))}

      {/* Nose */}
      <mesh position={[0, 2.105, 0.275]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color={materials.skinShadow} />
      </mesh>

      {/* Smile */}
      <mesh position={[0, 2.035, 0.263]}>
        <boxGeometry args={[0.075, 0.012, 0.012]} />
        <meshStandardMaterial color="#a85f63" />
      </mesh>

      {/* Hair cap */}
      <mesh
        position={[0, 2.34, -0.025]}
        scale={female ? [1.05, 0.72, 1.05] : [1.05, 0.62, 1.08]}
      >
        <sphereGeometry args={[0.29, 32, 24]} />
        <meshStandardMaterial color={materials.hair} roughness={0.88} />
      </mesh>

      {female ? (
        <>
          {/* Long hair behind the shoulders */}
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh
                position={[side * 0.245, 1.85, -0.11]}
                rotation={[0, 0, side * -0.08]}
                castShadow
              >
                <capsuleGeometry args={[0.105, 0.75, 8, 16]} />
                <meshStandardMaterial color={materials.hair} roughness={0.85} />
              </mesh>
              <mesh
                position={[side * 0.29, 1.55, -0.09]}
                rotation={[0, 0, side * -0.1]}
              >
                <capsuleGeometry args={[0.07, 0.42, 8, 12]} />
                <meshStandardMaterial color={materials.hairLight} />
              </mesh>
            </group>
          ))}

          {/* Front hair strands */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.21, 2.23, 0.16]}
              rotation={[0, 0, side * 0.2]}
            >
              <capsuleGeometry args={[0.075, 0.24, 8, 12]} />
              <meshStandardMaterial color={materials.hairLight} />
            </mesh>
          ))}

          {/* Hair fringe */}
          <mesh position={[0, 2.39, 0.19]} rotation={[0.1, 0, 0]}>
            <sphereGeometry args={[0.22, 24, 12]} />
            <meshStandardMaterial color={materials.hair} />
          </mesh>
        </>
      ) : (
        <>
          {/* Modern textured hairstyle */}
          {[-1, -0.5, 0, 0.5, 1].map((side, i) => (
            <mesh
              key={i}
              position={[side * 0.12, 2.48 + (i % 2) * 0.035, 0.08]}
              rotation={[0, 0, side * -0.28]}
            >
              <coneGeometry args={[0.12, 0.25, 12]} />
              <meshStandardMaterial color={materials.hairLight} />
            </mesh>
          ))}
          <mesh position={[0, 2.34, 0.17]}>
            <sphereGeometry args={[0.22, 24, 16]} />
            <meshStandardMaterial color={materials.hair} />
          </mesh>
        </>
      )}

      {/* Collar */}
      <mesh position={[0, 1.82, 0.02]}>
        <torusGeometry args={[0.125, 0.035, 10, 24]} />
        <meshStandardMaterial color={materials.accent} />
      </mesh>

      {/* Arms */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          ref={side === -1 ? leftArm : rightArm}
          position={[side * 0.34, 1.62, 0]}
        >
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.37, 8, 12]} />
            <meshStandardMaterial color={materials.coat} />
          </mesh>
          <mesh position={[0, -0.46, 0.015]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color={materials.skin} />
          </mesh>
        </group>
      ))}

      {/* Legs */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          ref={side === -1 ? leftLeg : rightLeg}
          position={[side * 0.15, 0.82, 0]}
        >
          <mesh position={[0, -0.27, 0]} castShadow>
            <capsuleGeometry args={[0.115, 0.43, 8, 12]} />
            <meshStandardMaterial color={materials.trousers} />
          </mesh>
          <mesh position={[0, -0.53, 0.075]} castShadow>
            <boxGeometry args={[0.2, 0.14, 0.34]} />
            <meshStandardMaterial color={materials.shoes} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function ProceduralCouple({
  walking = false,
  wave = false,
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
