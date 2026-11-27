import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group, Mesh, MeshStandardMaterial, Color } from 'three'

type PersonProps = { female?: boolean; position: [number,number,number]; walking?: boolean; wave?: boolean }
function Person({female=false,position,walking=false,wave=false}:PersonProps) {
  const root = useRef<Group>(null)
  const leftLeg = useRef<Mesh>(null), rightLeg = useRef<Mesh>(null)
  const leftArm = useRef<Mesh>(null), rightArm = useRef<Mesh>(null)
  const skin = useMemo(()=>new MeshStandardMaterial({color:'#efc6aa',roughness:.78}),[])
  const coat = useMemo(()=>new MeshStandardMaterial({color:female?'#d8c6a7':'#18263b',roughness:.9}),[female])
  const hair = useMemo(()=>new MeshStandardMaterial({color:female?'#2b1714':'#241a18',roughness:.95}),[female])
  const scarf = useMemo(()=>new MeshStandardMaterial({color:female?'#a88d78':'#7c8795',roughness:1}),[female])
  useFrame(({clock})=>{
    const t=clock.elapsedTime
    if(root.current) root.current.position.y=position[1]+Math.sin(t*1.5+(female?0:1))*0.025
    if(leftLeg.current && rightLeg.current){const s=walking?Math.sin(t*7)*.38:0;leftLeg.current.rotation.x=s;rightLeg.current.rotation.x=-s}
    if(leftArm.current) leftArm.current.rotation.z=wave?Math.sin(t*5)*.42-.5:Math.sin(t*1.4)*.035
    if(rightArm.current) rightArm.current.rotation.z=wave?-.12:Math.sin(t*1.4+1)*.035
  })
  return <group ref={root} position={position} scale={female?.94:1}>
    {/* coat torso */}
    <mesh position={[0,1.42,0]} material={coat} castShadow><capsuleGeometry args={[.34,.78,6,12]}/></mesh>
    <mesh position={[0,1.02,0]} material={coat} castShadow><cylinderGeometry args={[.32,.39,.48,12]}/></mesh>
    {/* neck and head */}
    <mesh position={[0,1.99,0]} material={skin}><cylinderGeometry args={[.105,.12,.22,12]}/></mesh>
    <mesh position={[0,2.25,0]} material={skin} castShadow><sphereGeometry args={[.29,24,20]}/></mesh>
    {/* facial features */}
    <mesh position={[-.105,2.29,.251]}><sphereGeometry args={[.027,12,10]}/><meshStandardMaterial color="#493126"/></mesh>
    <mesh position={[.105,2.29,.251]}><sphereGeometry args={[.027,12,10]}/><meshStandardMaterial color="#493126"/></mesh>
    <mesh position={[0,2.20,.277]}><sphereGeometry args={[.035,10,10]}/><meshStandardMaterial color="#d99e82"/></mesh>
    <mesh position={[0,2.12,.265]}><boxGeometry args={[.105,.018,.018]}/><meshStandardMaterial color="#9e514d"/></mesh>
    {/* hair cap */}
    <mesh position={[0,2.43,-.005]} material={hair} scale={[1.02,.65,1.02]}><sphereGeometry args={[.29,20,16]}/></mesh>
    {female && <group>
      {Array.from({length:18},(_,i)=><mesh key={i} position={[Math.sin(i*2.4)*.27,2.35+Math.cos(i*1.7)*.12,Math.cos(i*2.4)*.17]} material={hair}><sphereGeometry args={[.105,10,8]}/></mesh>)}
      {/* black cat-eye glasses */}
      {[-1,1].map((side)=><mesh key={side} position={[side*.105,2.29,.28]} rotation={[0,0,side*.05]}><torusGeometry args={[.075,.012,8,20]}/><meshStandardMaterial color="#111111" metalness={.2}/></mesh>)}
      <mesh position={[0,2.29,.29]}><boxGeometry args={[.055,.012,.012]}/><meshStandardMaterial color="#111111"/></mesh>
    </group>}
    {!female && <mesh position={[0,2.47,.13]} material={hair} scale={[.95,.32,.65]}><sphereGeometry args={[.22,16,10]}/></mesh>}
    {/* scarf */}
    <mesh position={[0,1.88,.03]} material={scarf}><torusGeometry args={[.17,.055,8,20]}/></mesh>
    {/* arms */}
    <group ref={leftArm} position={[-.38,1.68,0]}><mesh position={[0,-.25,0]} material={coat} castShadow><capsuleGeometry args={[.105,.42,5,10]}/></mesh><mesh position={[0,-.51,.01]} material={skin}><sphereGeometry args={[.09,12,10]}/></mesh></group>
    <group ref={rightArm} position={[.38,1.68,0]}><mesh position={[0,-.25,0]} material={coat} castShadow><capsuleGeometry args={[.105,.42,5,10]}/></mesh><mesh position={[0,-.51,.01]} material={skin}><sphereGeometry args={[.09,12,10]}/></mesh></group>
    {/* legs and boots */}
    <group ref={leftLeg} position={[-.16,.83,0]}><mesh material={new MeshStandardMaterial({color:'#252936'})} position={[0,-.28,0]}><capsuleGeometry args={[.13,.48,5,10]}/></mesh><mesh position={[0,-.58,.07]}><boxGeometry args={[.22,.16,.36]}/><meshStandardMaterial color="#29231f"/></mesh></group>
    <group ref={rightLeg} position={[.16,.83,0]}><mesh material={new MeshStandardMaterial({color:'#252936'})} position={[0,-.28,0]}><capsuleGeometry args={[.13,.48,5,10]}/></mesh><mesh position={[0,-.58,.07]}><boxGeometry args={[.22,.16,.36]}/><meshStandardMaterial color="#29231f"/></mesh></group>
  </group>
}
export default function ProceduralCouple({walking=false,wave=false}:{walking?:boolean;wave?:boolean}) {
 return <group>
  <Person female position={[-.72,0,0]} walking={walking} wave={wave}/>
  <Person position={[.72,0,0]} walking={walking} wave={wave}/>
 </group>
}