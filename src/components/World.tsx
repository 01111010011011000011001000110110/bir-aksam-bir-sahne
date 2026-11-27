import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Float, OrbitControls, Stars } from '@react-three/drei'
import ProceduralCouple from '../characters/ProceduralCouple'
export default function World({scene}:{scene:number}) {
 const indoor=scene===3||scene===5
 return <Canvas shadows dpr={[1,1.5]} camera={{position:[0,2.5,7],fov:38}}>
  <color attach="background" args={[indoor?'#241a25':'#101a2b']}/>
  <fog attach="fog" args={[indoor?'#241a25':'#101a2b',9,22]}/>
  <ambientLight intensity={indoor?1.1:.65}/>
  <directionalLight position={[4,7,5]} intensity={indoor?2:1.5} castShadow/>
  {indoor?<pointLight position={[0,4,1]} color="#ffbd76" intensity={24}/>:<Stars radius={35} depth={30} count={500} factor={2} fade/>}
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.04,0]} receiveShadow><planeGeometry args={[30,30]}/><meshStandardMaterial color={indoor?'#4a3035':'#263343'} roughness={.92}/></mesh>
  {scene===3 && <group position={[0,0,-2]}><mesh position={[0,1.5,0]}><boxGeometry args={[7,3,.35]}/><meshStandardMaterial color="#6f182d"/></mesh><mesh position={[0,2.2,.22]}><boxGeometry args={[6.5,.12,.1]}/><meshStandardMaterial color="#d7a65a" metalness={.5}/></mesh>{[-2,-1,0,1,2].map(x=><mesh key={x} position={[x,-.2,.3]}><boxGeometry args={[.8,.35,.8]}/><meshStandardMaterial color="#74243a"/></mesh>)}</group>}
  {scene===5 && <group position={[0,0,-1]}><mesh position={[0,.8,0]}><cylinderGeometry args={[1.1,1.1,.15,32]}/><meshStandardMaterial color="#68462f"/></mesh>{[-.55,.55].map(x=><mesh key={x} position={[x,1.05,0]}><cylinderGeometry args={[.12,.12,.3,16]}/><meshStandardMaterial color="#eee1d1"/></mesh>)}</group>}
  <Float speed={1} rotationIntensity={.03} floatIntensity={.05}><ProceduralCouple walking={scene===2||scene===4} wave={scene===1}/></Float>
  <ContactShadows position={[0,0,0]} opacity={.35} scale={8} blur={2}/>
  <Environment preset={indoor?'apartment':'night'}/>
  <OrbitControls enablePan={false} minDistance={4.5} maxDistance={10} minPolarAngle={.9} maxPolarAngle={1.55}/>
 </Canvas>
}