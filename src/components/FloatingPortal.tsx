import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, MeshWobbleMaterial, useScroll, Float } from "@react-three/drei";
import * as THREE from "three";

export default function FloatingPortal() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  useFrame((state) => {
    const offset = scroll.offset; // 0 to 1
    
    // 阶段划分
    const r1 = scroll.range(0, 0.4);   // 0-40%: 放大并移动
    const r2 = scroll.range(0.4, 0.3); // 40-70%: 透视揭秘 (外壳变透明)
    const r3 = scroll.range(0.7, 0.3); // 70-100%: 深度穿梭

    if (groupRef.current) {
      // 缩放：从 1 放大到 12
      const scale = 1 + r1 * 2 + r2 * 4 + r3 * 15;
      groupRef.current.scale.setScalar(scale);

      // 位置：向右移动展示文字
      groupRef.current.position.x = THREE.MathUtils.lerp(0, 3.5, r1);
      groupRef.current.position.y = THREE.MathUtils.lerp(0, -0.5, r2);
      
      // 穿梭：冲向屏幕
      groupRef.current.position.z = r3 * 10;
    }

    if (outerRef.current) {
      outerRef.current.rotation.y = state.clock.getElapsedTime() * 0.3 + offset * 4;
      outerRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
      
      // 透明度控制：在第二阶段逐渐变透明
      if (outerRef.current.material instanceof THREE.Material) {
        outerRef.current.material.opacity = 1 - r2;
        outerRef.current.material.transparent = true;
      }
    }
    
    if (innerRef.current) {
      innerRef.current.rotation.y = -state.clock.getElapsedTime() * 0.5;
      // 内部核心在揭秘阶段变得极亮
      if (innerRef.current.material instanceof THREE.MeshStandardMaterial) {
        innerRef.current.material.emissiveIntensity = 1 + r2 * 15 + r3 * 20;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* 外部机械外壳 - 工业自动化感 */}
        <mesh ref={outerRef}>
          <octahedronGeometry args={[2, 2]} />
          <meshStandardMaterial
            color="#333333"
            metalness={1}
            roughness={0.2}
            wireframe={false}
            envMapIntensity={1}
          />
        </mesh>

        {/* 内部智能核心 - AI/数字化感 */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.8, 15]} />
          <MeshWobbleMaterial
            color="#00f2ff"
            speed={3}
            factor={0.6}
            emissive="#00f2ff"
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* 核心光晕 */}
        <mesh scale={1.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial
            color="#00f2ff"
            transparent
            opacity={0.05}
            side={THREE.BackSide}
          />
        </mesh>
      </Float>
    </group>
  );
}
