import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { PerspectiveCamera, Environment, Float, ScrollControls, Scroll } from "@react-three/drei";
import FloatingPortal from "./FloatingPortal";
import Atmosphere from "./Atmosphere";

export default function ThreeScene({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <color attach="background" args={["#050505"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        
        {/* 强化手动光照，不再依赖外部 Environment 贴图 */}
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00f2ff" />
        <spotLight 
          position={[-10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={3} 
          color="#7000ff" 
          castShadow 
        />
        <directionalLight position={[0, 5, 5]} intensity={1} />
        <rectAreaLight width={10} height={10} intensity={2} position={[0, 0, 5]} color="#00f2ff" />

        <Suspense fallback={null}>
          <ScrollControls pages={4} damping={0.2}>
            <FloatingPortal />
            <Atmosphere />
            
            <Scroll html style={{ width: '100%' }}>
              {children}
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
