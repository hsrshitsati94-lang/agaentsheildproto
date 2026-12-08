import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

class SceneBoundary extends Component { constructor(props){super(props);this.state={failed:false}} static getDerivedStateFromError(){return {failed:true}} render(){return this.state.failed ? <div className="scene-fallback" aria-hidden="true"><i/><i/><i/><b/></div> : this.props.children} }
function InspectionLayer({ height, exploded, reduced, children }) {
 const layer = useRef();
 useFrame((_, delta) => {
   const target = height * (exploded ? 1.36 : 1);
   layer.current.position.y += (target - layer.current.position.y) * (reduced ? 1 : 1 - Math.exp(-8 * delta));
 });
 return <group ref={layer} position={[0, height, 0]}>{children}</group>;
}

function Sculpture({light, reduced, exploded}) {
 const group=useRef();
 useFrame((state)=>{if(group.current&&!reduced) group.current.position.y=Math.sin(state.clock.elapsedTime*.7)*.06;});
 const metal=light?'#70776d':'#555b54';
 return <group ref={group} rotation={[.18,.3,0]}>
  <ambientLight intensity={1.3}/><directionalLight position={[4,6,5]} intensity={3.5}/><directionalLight position={[-4,2,-5]} color="#e6f6b8" intensity={2}/><pointLight position={[-2,1,2]} color="#c7fa54" intensity={18}/>
  {[-1.45, -.55, .45, 1.5].map((height, index) => {
    const radius = index === 1 ? 1.08 : .98;
    return <InspectionLayer key={height} height={height} exploded={exploded} reduced={reduced}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, .105, 20, 96]}/>
        <meshStandardMaterial color={metal} metalness={.7} roughness={.28}/>
      </mesh>
      <mesh position={[0, .08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, .014, 8, 96]}/>
        <meshStandardMaterial color="#dce7d1" metalness={.7} roughness={.18}/>
      </mesh>
    </InspectionLayer>;
  })}
  {[-.98, .95].map(height => <InspectionLayer key={height} height={height} exploded={exploded} reduced={reduced}>
    <mesh rotation={[0, Math.PI / 4, 0]}>
      <boxGeometry args={[1.65, .055, 1.65]}/>
      <meshStandardMaterial color={light ? '#abb2a6' : '#707870'} metalness={.6} roughness={.35} transparent opacity={.8}/>
    </mesh>
  </InspectionLayer>)}
  <mesh><cylinderGeometry args={[.035,.035,3.1,16]}/><meshBasicMaterial color="#c5f65b"/></mesh>
  <mesh><cylinderGeometry args={[.24,.24,2.8,32]}/><meshStandardMaterial color="#a3c857" transparent opacity={.13} metalness={.25} roughness={.2}/></mesh>
 </group>
}
export default function Scene({light, paused = false, exploded = false}) {const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');const f=()=>setReduced(mq.matches);mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f)},[]);return <SceneBoundary><Canvas aria-hidden="true" dpr={[1,1.5]} camera={{position:[5,3.4,7],fov:32}} gl={{alpha:true,antialias:true}}><Sculpture exploded={exploded} light={light} reduced={reduced || paused}/><OrbitControls enablePan={false} enableZoom={false} enableDamping autoRotate={!reduced && !paused} autoRotateSpeed={.65} minPolarAngle={.35} maxPolarAngle={Math.PI-.35}/></Canvas></SceneBoundary>}
